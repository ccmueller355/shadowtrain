// ─── [ NEURAL DECK v5.1 $ AI::GENERATED ] ───
import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react-native';
import ExercisesScreen from '../../app/(tabs)/exercises';
import {
  buildMergedExerciseSeed,
  CORE_KIT_EXERCISES,
  DatabaseClient,
  DEFAULT_SEED_EXERCISES,
  ExerciseRow,
  initDatabase,
  normalizeSeedExercise,
  PUBLIC_DATASET_EXERCISES,
  resetDatabaseSingleton,
  seedExercisesIfEmpty,
  SqlParam,
} from '../db';
import { importExercises } from '../../scripts/import-exercises';
import { filterExercises, useExerciseStore } from '../stores/exerciseStore';
import { DEFAULT_PROFILE, useProfileStore } from '../stores/profileStore';

class SeedFakeDb implements DatabaseClient {
  public exercises = new Map<string, ExerciseRow>();

  async execAsync(): Promise<void> {}

  async withTransactionAsync(task: () => Promise<void>): Promise<void> {
    await task();
  }

  async runAsync(
    source: string,
    params: SqlParam[] = [],
  ): Promise<{ changes: number; lastInsertRowId: number }> {
    if (source.includes('INSERT INTO exercises')) {
      const [
        id,
        name,
        primary_muscles,
        secondary_muscles,
        equipment,
        category,
        tracking_type,
        tier,
        next_progression_id,
        image_start,
        image_end,
        instructions,
      ] = params;
      this.exercises.set(String(id), {
        id: String(id),
        name: String(name),
        primary_muscles: String(primary_muscles),
        secondary_muscles: secondary_muscles !== null ? String(secondary_muscles) : null,
        equipment: String(equipment),
        category: category !== null ? String(category) : null,
        tracking_type: String(tracking_type),
        tier: tier !== null ? String(tier) : null,
        next_progression_id: next_progression_id !== null ? String(next_progression_id) : null,
        image_start: image_start !== null ? String(image_start) : null,
        image_end: image_end !== null ? String(image_end) : null,
        instructions: instructions !== null ? String(instructions) : null,
      });
    }
    return { changes: 1, lastInsertRowId: this.exercises.size };
  }

  async getFirstAsync<T>(source: string): Promise<T | null> {
    if (source.includes('COUNT(*)')) {
      return { count: this.exercises.size } as unknown as T;
    }
    if (source.includes('PRAGMA user_version')) {
      return { user_version: 1 } as unknown as T;
    }
    return null;
  }

  async getAllAsync<T>(source: string): Promise<T[]> {
    if (source.includes('SELECT * FROM exercises')) {
      const rows = [...this.exercises.values()].sort((a, b) => a.name.localeCompare(b.name));
      return rows as unknown as T[];
    }
    return [];
  }
}

describe('M2 Exercise Seed, Import Script, Store & Equipment Picker', () => {
  beforeEach(() => {
    resetDatabaseSingleton();
    useProfileStore.setState({
      profile: DEFAULT_PROFILE,
      theme: 'fixer',
    });
    useExerciseStore.getState().resetFilters();
    useExerciseStore.setState({
      exercises: [...DEFAULT_SEED_EXERCISES].sort((a, b) => a.name.localeCompare(b.name)),
      hydrated: false,
    });
  });

  describe('Seed Dataset & import-exercises.ts', () => {
    it('contains all 55 core-kit movements across all 6 personal kit categories plus public gym dataset', () => {
      expect(CORE_KIT_EXERCISES.length).toBe(55);
      expect(PUBLIC_DATASET_EXERCISES.length).toBe(8);
      expect(DEFAULT_SEED_EXERCISES.length).toBe(63);

      const coreEquipment = new Set(CORE_KIT_EXERCISES.map((e) => e.equipment));
      expect([...coreEquipment].sort()).toEqual([
        'bodyweight',
        'hand_gripper',
        'jump_rope',
        'kettlebell',
        'rings',
        'stretching',
      ]);

      const coreById = new Map(CORE_KIT_EXERCISES.map((e) => [e.id, e]));
      for (const exercise of CORE_KIT_EXERCISES) {
        expect(['beginner', 'mid', 'advanced']).toContain(exercise.tier);
        if (exercise.nextProgressionId) {
          expect(coreById.has(exercise.nextProgressionId)).toBe(true);
        }
      }
    });

    it('normalizes raw seed entries and gives core-kit priority on ID collision', () => {
      const minimal = normalizeSeedExercise({
        id: 'minimal-test',
        name: 'Minimal Exercise',
        primaryMuscles: ['core'],
        equipment: 'bodyweight',
      });
      expect(minimal.trackingType).toBe('reps');
      expect(minimal.secondaryMuscles).toBeUndefined();

      const merged = buildMergedExerciseSeed(
        [
          {
            id: 'shared-id',
            name: 'Curated Core Swing',
            primaryMuscles: ['glutes'],
            equipment: 'kettlebell',
          },
        ],
        [
          {
            id: 'shared-id',
            name: 'Public Generic Swing',
            primaryMuscles: ['hamstrings'],
            equipment: 'kettlebell',
          },
        ],
      );
      expect(merged).toHaveLength(1);
      expect(merged[0].name).toBe('Curated Core Swing');
    });

    it('seeds SQLite idempotently on first run, additively upserts missing entries, and supports force re-import', async () => {
      const fakeDb = new SeedFakeDb();
      await initDatabase('test.db', fakeDb);

      const firstSeed = await importExercises();
      expect(firstSeed).toEqual({ seeded: true, totalCount: 63 });

      const secondSeed = await seedExercisesIfEmpty(fakeDb);
      expect(secondSeed).toEqual({ seeded: false, totalCount: 63 });

      // Simulate upgrading an existing DB that is missing a newly added exercise
      fakeDb.exercises.delete('bw-shrimping-ukemi');
      const upgradeSeed = await seedExercisesIfEmpty(fakeDb);
      expect(upgradeSeed).toEqual({ seeded: true, totalCount: 63 });

      const forcedSeed = await importExercises(fakeDb, { force: true });
      expect(forcedSeed).toEqual({ seeded: true, totalCount: 63 });
    });
  });

  describe('useExerciseStore & filterExercises', () => {
    it('hydrates exercises from SQLite and filters by equipment, muscle, and search query', async () => {
      const fakeDb = new SeedFakeDb();
      const loaded = await useExerciseStore.getState().hydrateFromDb(fakeDb);
      expect(loaded).toHaveLength(63);
      expect(useExerciseStore.getState().hydrated).toBe(true);

      // Filter by default personal kit (excludes barbell/dumbbell/cable/machine/bands)
      const kitOnly = filterExercises(loaded, {
        availableEquipment: DEFAULT_PROFILE.availableEquipment,
      });
      expect(kitOnly).toHaveLength(55);

      // Show all equipment
      const allGear = filterExercises(loaded, {
        availableEquipment: DEFAULT_PROFILE.availableEquipment,
        showAllEquipment: true,
      });
      expect(allGear).toHaveLength(63);

      // Filter by secondary muscle match and equipment search
      const obliquesMatches = filterExercises(loaded, {
        availableEquipment: DEFAULT_PROFILE.availableEquipment,
        selectedMuscle: 'obliques',
      });
      expect(obliquesMatches.map((e) => e.id)).toContain('kb-swing-one-arm');

      const equipQueryMatches = filterExercises(loaded, {
        availableEquipment: DEFAULT_PROFILE.availableEquipment,
        searchQuery: 'jump_rope',
      });
      expect(equipQueryMatches).toHaveLength(3);
    });
  });

  describe('ExercisesScreen Picker UI', () => {
    it('filters by active kit, toggles Show All, filters by gear/muscle chips, searches, and selects exercise', () => {
      const onSelectExercise = jest.fn();
      render(<ExercisesScreen onSelectExercise={onSelectExercise} />);

      // Default personal kit = 55 exercises
      expect(screen.getByText('SHOWING 55 MOVEMENTS')).toBeTruthy();
      expect(screen.getByText('Two-Hand Kettlebell Swing')).toBeTruthy();
      expect(screen.queryByText('Barbell Back Squat')).toBeNull();

      // Toggle Show All Equipment -> 63 exercises
      fireEvent.press(screen.getByTestId('toggle-show-all-equipment'));
      expect(screen.getByText('SHOWING 63 MOVEMENTS')).toBeTruthy();
      expect(screen.getByText('Barbell Back Squat')).toBeTruthy();

      // Filter to Kettlebell only -> 12 KB exercises
      fireEvent.press(screen.getByTestId('equip-filter-kettlebell'));
      expect(screen.getByText('SHOWING 12 MOVEMENTS')).toBeTruthy();

      // Tap ALL GEAR chip -> back to 63
      fireEvent.press(screen.getByTestId('equip-filter-all'));
      expect(screen.getByText('SHOWING 63 MOVEMENTS')).toBeTruthy();

      // Filter by muscle chip (forearms)
      fireEvent.press(screen.getByTestId('muscle-filter-forearms'));
      expect(screen.getByText('Hand Gripper Crush Rep')).toBeTruthy();

      // Reset muscle chip to all
      fireEvent.press(screen.getByTestId('muscle-filter-all'));

      // Search by text
      fireEvent.changeText(screen.getByTestId('exercise-search-input'), 'Turkish Get-Up');
      expect(screen.getByText('SHOWING 1 MOVEMENTS')).toBeTruthy();

      // Tap exercise card -> invokes callback
      fireEvent.press(screen.getByTestId('exercise-item-kb-turkish-get-up'));
      expect(onSelectExercise).toHaveBeenCalledTimes(1);
      expect(onSelectExercise.mock.calls[0][0].id).toBe('kb-turkish-get-up');

      // Search with no match -> shows empty state card
      fireEvent.changeText(
        screen.getByTestId('exercise-search-input'),
        'nonexistent-cyber-lift-999',
      );
      expect(screen.getByText('SHOWING 0 MOVEMENTS')).toBeTruthy();
      expect(screen.getByText('No exercises match current filters.')).toBeTruthy();

      // Reset filters via store action
      act(() => {
        useExerciseStore.getState().resetFilters();
      });
      expect(screen.getByText('SHOWING 55 MOVEMENTS')).toBeTruthy();
    });

    it('renders Exercise Detail view with specialist coach card and bundled start/end poses when unlocked', () => {
      useProfileStore.setState({
        profile: {
          ...DEFAULT_PROFILE,
          activeTrainerId: 'orc-merc',
          unlockedTrainerIds: ['drone-unit-0', 'orc-merc'],
        },
      });
      render(<ExercisesScreen />);

      fireEvent.press(screen.getByTestId('exercise-item-kb-swing-two-hand'));
      expect(screen.getByTestId('exercise-detail-view')).toBeTruthy();
      expect(screen.getByTestId('exercise-specialist-card')).toBeTruthy();
      expect(screen.getByText('SPECIALIST COACH // TUSK')).toBeTruthy();
      expect(screen.getByTestId('coach-cue-text')).toBeTruthy();
      expect(screen.getByTestId('exercise-pose-start')).toBeTruthy();
      expect(screen.getByTestId('exercise-pose-end')).toBeTruthy();
      expect(screen.queryByTestId('exercise-pose-fallback-card')).toBeNull();
      // Unlocked specialist Tusk -> no encryption overlay
      expect(screen.queryByTestId('coach-encrypted-overlay')).toBeNull();
    });

    it('renders training drone UNIT-0 with upgrade banner when specialist coach is locked', () => {
      render(<ExercisesScreen />);

      // Ring Dip specialist is Soren Wraith (locked by default, requires 750 ¥)
      fireEvent.press(screen.getByTestId('exercise-item-ring-dip'));
      expect(screen.getByTestId('exercise-specialist-card')).toBeTruthy();
      expect(screen.getByText('TRAINING DRONE // UNIT-0')).toBeTruthy();
      expect(screen.getByText('UNIT-0 // SPAR-0')).toBeTruthy();
      expect(screen.getByTestId('coach-locked-badge')).toBeTruthy();
      expect(screen.getByText('LOCKED SPECIALIST // 750 ¥')).toBeTruthy();
      expect(screen.getByTestId('coach-encrypted-overlay')).toBeTruthy();
      expect(screen.getByText('[DEFAULT SYNTH DRONE // UPGRADE AVAILABLE]')).toBeTruthy();
    });

    it('falls back to the themed pose card when no showcase images are bundled', () => {
      render(<ExercisesScreen />);

      fireEvent.press(screen.getByTestId('exercise-item-kb-snatch'));
      expect(screen.getByTestId('exercise-pose-fallback-card')).toBeTruthy();
      expect(screen.queryByTestId('exercise-pose-images')).toBeNull();
    });

    it('bundles every showcase image referenced for core-kit exercises (specialist & UNIT-0)', () => {
      const {
        DRONE_SHOWCASES,
        EXERCISE_SHOWCASES,
        getExerciseShowcase,
      } = require('../engine/exerciseShowcases');
      const ids = Object.keys(EXERCISE_SHOWCASES);
      expect(ids.length).toBe(14);
      ids.forEach((id) => {
        expect(EXERCISE_SHOWCASES[id].start).toBeTruthy();
        expect(EXERCISE_SHOWCASES[id].end).toBeTruthy();
        expect(DRONE_SHOWCASES[id].start).toBeTruthy();
        expect(DRONE_SHOWCASES[id].end).toBeTruthy();
        expect(getExerciseShowcase(id, true)).toBe(DRONE_SHOWCASES[id]);
        expect(getExerciseShowcase(id, false)).toBe(EXERCISE_SHOWCASES[id]);
      });
    });

    it('closes Exercise Detail view on smartphone hardware back press and navigates progression ladder', () => {
      const { BackHandler } = require('react-native');
      let backCallback: (() => boolean) | undefined;
      const removeSpy = jest.fn();
      const addSpy = jest
        .spyOn(BackHandler, 'addEventListener')
        .mockImplementation((_event, cb) => {
          backCallback = cb as () => boolean;
          return { remove: removeSpy } as { remove: () => void };
        });

      render(<ExercisesScreen />);

      // On list view, hardware back does not consume event
      expect(backCallback?.()).toBe(false);

      // Open Two-Hand Kettlebell Swing -> has nextProgressionId
      fireEvent.press(screen.getByTestId('exercise-item-kb-swing-two-hand'));
      expect(screen.getByTestId('exercise-detail-view')).toBeTruthy();
      expect(screen.getByTestId('exercise-detail-next-tier')).toBeTruthy();

      // Tapping next progression advances to next tier
      fireEvent.press(screen.getByTestId('exercise-detail-next-tier'));
      expect(screen.getByTestId('exercise-detail-title')).toHaveTextContent(
        'One-Arm Kettlebell Swing',
      );

      // Hardware back closes detail view and consumes event
      let handled = false;
      act(() => {
        handled = backCallback?.() ?? false;
      });
      expect(handled).toBe(true);
      expect(screen.queryByTestId('exercise-detail-view')).toBeNull();

      addSpy.mockRestore();
    });
  });
});
