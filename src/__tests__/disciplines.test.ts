// ─── [ NEURAL DECK v5.1 $ AI::GENERATED ] ───
import { DEFAULT_SEED_EXERCISES } from '../db/seed';
import {
  evaluateMatDayGuard,
  getDisciplineProfile,
  getHoursUntilNextMatDay,
  isExerciseGuarded,
} from '../engine/disciplines';
import { generateAdaptivePlan } from '../engine/plan';
import {
  buildPlannedWorkoutFromCult,
  COOLDOWN_CULT_PROGRAMS,
  getCultProgramById,
  getOrderedMobilityPrograms,
  WARMUP_CULT_PROGRAMS,
  WORKOUT_CULT_PROGRAMS,
} from '../engine/programs';
import { ALL_TRAINERS, getTrainerById, SHADOW_TRAINERS } from '../engine/trainers';
import { DEFAULT_PROFILE } from '../stores/profileStore';
import { Exercise, Profile } from '../types';

describe('Judo Discipline, Dual Human Adepts & 48h Mat-Day Guard', () => {
  const seedList = DEFAULT_SEED_EXERCISES as Exercise[];
  const seedIds = new Set(seedList.map((e) => e.id));

  it('resolves every trainer signatureExerciseId and adaptive plan movement in seed catalog', () => {
    for (const trainer of SHADOW_TRAINERS) {
      for (const exId of trainer.signatureExerciseIds) {
        expect(seedIds.has(exId)).toBe(true);
      }
    }

    for (const trainer of ALL_TRAINERS) {
      for (let refreshIndex = 0; refreshIndex < 3; refreshIndex += 1) {
        const plan = generateAdaptivePlan({
          profile: { ...DEFAULT_PROFILE, activeTrainerId: trainer.id },
          exercises: seedList,
          recentSessions: [],
          refreshIndex,
        });
        expect(plan.items.length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('evaluates 48h mat-day guard from weekly matDays and nextMatDayIso', () => {
    // 2026-12-14 is Monday (day 1) at 12:00 local
    const mondayNoon = new Date(2026, 11, 14, 12, 0, 0, 0).getTime();

    const generalGuard = evaluateMatDayGuard(
      { ...DEFAULT_PROFILE, activeDiscipline: 'general', matDays: [2] },
      mondayNoon,
    );
    expect(generalGuard.active).toBe(false);

    // Tuesday (day 2) 19:00 is 31h away -> inside 48h Judo guard
    const judoSoonProfile: Profile = {
      ...DEFAULT_PROFILE,
      activeDiscipline: 'judo',
      matDays: [2],
    };
    const activeGuard = evaluateMatDayGuard(judoSoonProfile, mondayNoon);
    expect(activeGuard.active).toBe(true);
    expect(activeGuard.hoursUntilMat).toBe(31);
    expect(activeGuard.label).toContain('MAT-DAY GUARD');

    // Friday (day 5) 19:00 is 103h away -> outside 48h guard
    const judoFarProfile: Profile = {
      ...DEFAULT_PROFILE,
      activeDiscipline: 'judo',
      matDays: [5],
    };
    const farGuard = evaluateMatDayGuard(judoFarProfile, mondayNoon);
    expect(farGuard.active).toBe(false);
    expect(farGuard.hoursUntilMat).toBe(103);

    // Explicit ISO override within 12h activates guard even without weekly matDays
    const isoOverrideMs = mondayNoon + 12 * 3600 * 1000;
    const isoGuard = evaluateMatDayGuard(
      {
        ...DEFAULT_PROFILE,
        activeDiscipline: 'judo',
        nextMatDayIso: new Date(isoOverrideMs).toISOString(),
      },
      mondayNoon,
    );
    expect(isoGuard.active).toBe(true);
    expect(getHoursUntilNextMatDay(DEFAULT_PROFILE, mondayNoon)).toBeNull();
    expect(getDisciplineProfile('judo').preMatGuardHours).toBe(48);
  });

  it('suppresses hand grippers inside 48h window in adaptive plan and cult program', () => {
    const mondayNoon = new Date(2026, 11, 14, 12, 0, 0, 0).getTime();
    const judoProgram = getCultProgramById('judo-mat-armor')!;

    expect(judoProgram).toBeDefined();
    expect(WORKOUT_CULT_PROGRAMS.some((p) => p.id === 'judo-mat-armor')).toBe(true);
    expect(COOLDOWN_CULT_PROGRAMS.some((p) => p.id === 'judo-mat-armor')).toBe(false);

    const adeptM = getTrainerById('human-adept-m');
    const adeptF = getTrainerById('human-adept-f');
    expect(adeptM.callsign).toBe('KUZUSHI');
    expect(adeptF.callsign).toBe('UKEMI');

    // Outside 48h: grip-overcrush-hold stays in Split A
    const freshPlan = generateAdaptivePlan({
      profile: {
        ...DEFAULT_PROFILE,
        activeTrainerId: 'human-adept-m',
        activeDiscipline: 'judo',
        matDays: [5],
      },
      exercises: seedList,
      recentSessions: [],
      nowMs: mondayNoon,
    });
    expect(freshPlan.matGuardActive).toBe(false);
    expect(freshPlan.items.some((i) => i.exercise.equipment === 'hand_gripper')).toBe(true);

    // Inside 48h: hand_gripper is swapped for a forearm-safe substitute
    const guardedPlan = generateAdaptivePlan({
      profile: {
        ...DEFAULT_PROFILE,
        activeTrainerId: 'human-adept-m',
        activeDiscipline: 'judo',
        matDays: [2],
      },
      exercises: seedList,
      recentSessions: [],
      nowMs: mondayNoon,
    });
    expect(guardedPlan.matGuardActive).toBe(true);
    expect(guardedPlan.reasonChip).toContain('MAT-DAY GUARD');
    expect(guardedPlan.items.some((i) => i.exercise.equipment === 'hand_gripper')).toBe(false);

    // Cult program builder also swaps grippers when mat day is within 48h
    const guardedCult = buildPlannedWorkoutFromCult(
      judoProgram,
      0,
      seedList,
      {
        ...DEFAULT_PROFILE,
        activeDiscipline: 'judo',
        matDays: [2],
        fixedKettlebellWeight: 12,
      },
      mondayNoon,
    );
    expect(guardedCult.matGuardActive).toBe(true);
    expect(guardedCult.items.some((i) => i.exercise.equipment === 'hand_gripper')).toBe(false);
    expect(
      isExerciseGuarded(
        seedList.find((e) => e.id === 'grip-overcrush-hold')!,
        evaluateMatDayGuard(
          { ...DEFAULT_PROFILE, activeDiscipline: 'judo', matDays: [2] },
          mondayNoon,
        ),
      ),
    ).toBe(true);

    // Forearm/wrist stretching release is NEVER blocked by the 48h grip guard
    expect(
      isExerciseGuarded(
        seedList.find((e) => e.id === 'stretch-forearm-wrist-release')!,
        evaluateMatDayGuard(
          { ...DEFAULT_PROFILE, activeDiscipline: 'judo', matDays: [2] },
          mondayNoon,
        ),
      ),
    ).toBe(false);

    // Judo discipline prioritizes Judo Pre-Flex and Post-Flex blocks first
    expect(getOrderedMobilityPrograms(WARMUP_CULT_PROGRAMS, 'judo')[0].id).toBe('judo-pre-flex');
    expect(getOrderedMobilityPrograms(COOLDOWN_CULT_PROGRAMS, 'judo')[0].id).toBe('judo-post-flex');
  });
});
