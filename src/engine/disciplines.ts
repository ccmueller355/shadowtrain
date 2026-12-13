// ─── [ NEURAL DECK v5.1 $ AI::GENERATED ] ───
import { DisciplineId, Equipment, Exercise, Profile } from '../types';

export interface DisciplineProfile {
  id: DisciplineId;
  label: string;
  /** Hours before a scheduled dojo/mat day to suppress grip-taxing finishers. */
  preMatGuardHours: number;
  guardedEquipment: Equipment[];
  guardedMuscles: string[];
  guardSubstitutes: string[];
  featuredProgramIds: string[];
  adaptiveVariants: string[][];
}

export interface MatDayGuardStatus {
  active: boolean;
  discipline: DisciplineId;
  hoursUntilMat: number | null;
  guardedEquipment: Equipment[];
  guardedMuscles: string[];
  substitutes: string[];
  label?: string;
}

export const DISCIPLINE_PROFILES: Record<DisciplineId, DisciplineProfile> = {
  general: {
    id: 'general',
    label: 'GENERAL // OPEN DECK',
    preMatGuardHours: 0,
    guardedEquipment: [],
    guardedMuscles: [],
    guardSubstitutes: [],
    featuredProgramIds: [],
    adaptiveVariants: [],
  },
  judo: {
    id: 'judo',
    label: 'JUDO // MAT ARMOR',
    preMatGuardHours: 48,
    guardedEquipment: ['hand_gripper'],
    guardedMuscles: ['grip'],
    guardSubstitutes: [
      'kb-halo',
      'stretch-90-90-hip',
      'bw-hollow-body-hold',
      'stretch-thread-needle',
    ],
    featuredProgramIds: ['judo-mat-armor'],
    adaptiveVariants: [
      ['ring-dead-hang-scap-pull', 'ring-row', 'kb-split-squat-pass', 'grip-overcrush-hold'],
      ['kb-halo', 'kb-single-leg-rdl', 'bw-shrimping-ukemi', 'kb-plank-pull-through'],
      [
        'stretch-neck-cars-tuck',
        'stretch-shoulder-cars',
        'stretch-adductor-frog-rock',
        'stretch-90-90-hip',
      ],
    ],
  },
};

export function getDisciplineProfile(disciplineId?: DisciplineId): DisciplineProfile {
  if (!disciplineId) return DISCIPLINE_PROFILES.general;
  return DISCIPLINE_PROFILES[disciplineId] ?? DISCIPLINE_PROFILES.general;
}

/**
 * Computes hours until the next scheduled mat/dojo day (evening 19:00 local session)
 * from `profile.matDays` (0=Sun..6=Sat) and optional `profile.nextMatDayIso`.
 */
export function getHoursUntilNextMatDay(profile: Profile, nowMs = Date.now()): number | null {
  let minDiffMs: number | null = null;

  if (profile.nextMatDayIso) {
    const parsed = Date.parse(profile.nextMatDayIso);
    if (Number.isFinite(parsed) && parsed >= nowMs) {
      minDiffMs = parsed - nowMs;
    }
  }

  const matDays = profile.matDays ?? [];
  if (matDays.length > 0) {
    const nowDate = new Date(nowMs);
    for (const weekday of matDays) {
      if (weekday < 0 || weekday > 6) continue;
      for (let offset = 0; offset <= 7; offset += 1) {
        const candidate = new Date(nowDate.getTime());
        candidate.setDate(nowDate.getDate() + offset);
        if (candidate.getDay() !== weekday) continue;
        candidate.setHours(19, 0, 0, 0);
        const diff = candidate.getTime() - nowMs;
        if (diff >= 0 && (minDiffMs === null || diff < minDiffMs)) {
          minDiffMs = diff;
        }
        break;
      }
    }
  }

  return minDiffMs === null ? null : minDiffMs / (60 * 60 * 1000);
}

/**
 * Evaluates whether the 48h Mat-Day Grip-Fatigue Guard should suppress
 * heavy gripper/forearm work before dojo training.
 */
export function evaluateMatDayGuard(profile: Profile, nowMs = Date.now()): MatDayGuardStatus {
  const discipline = getDisciplineProfile(profile.activeDiscipline);
  if (discipline.preMatGuardHours <= 0) {
    return {
      active: false,
      discipline: discipline.id,
      hoursUntilMat: null,
      guardedEquipment: [],
      guardedMuscles: [],
      substitutes: [],
    };
  }

  const hoursUntilMat = getHoursUntilNextMatDay(profile, nowMs);
  if (hoursUntilMat !== null && hoursUntilMat <= discipline.preMatGuardHours) {
    return {
      active: true,
      discipline: discipline.id,
      hoursUntilMat: Math.round(hoursUntilMat),
      guardedEquipment: discipline.guardedEquipment,
      guardedMuscles: discipline.guardedMuscles,
      substitutes: discipline.guardSubstitutes,
      label: `MAT-DAY GUARD (<${discipline.preMatGuardHours}H) // GRIP PROTECTED`,
    };
  }

  return {
    active: false,
    discipline: discipline.id,
    hoursUntilMat: hoursUntilMat !== null ? Math.round(hoursUntilMat) : null,
    guardedEquipment: discipline.guardedEquipment,
    guardedMuscles: discipline.guardedMuscles,
    substitutes: discipline.guardSubstitutes,
  };
}

/** Returns true if an exercise should be suppressed/swapped under an active mat-day guard. */
export function isExerciseGuarded(
  exercise: Pick<Exercise, 'equipment' | 'primaryMuscles' | 'secondaryMuscles'>,
  guard: MatDayGuardStatus,
): boolean {
  if (!guard.active) return false;
  if (exercise.equipment === 'stretching') return false;
  if (guard.guardedEquipment.includes(exercise.equipment)) {
    return true;
  }
  const muscles = [...(exercise.primaryMuscles ?? []), ...(exercise.secondaryMuscles ?? [])].map(
    (m) => m.toLowerCase(),
  );
  return guard.guardedMuscles.some((gm) => muscles.includes(gm.toLowerCase()));
}
