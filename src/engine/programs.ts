// ─── [ NEURAL DECK v5.1 $ AI::GENERATED ] ───
import { DisciplineId, Entry, Exercise, Profile, SetRecord, TrainerId } from '../types';
import { evaluateMatDayGuard, isExerciseGuarded } from './disciplines';
import { PlannedWorkout } from './plan';
import { formatSuggestionChip, Suggestion } from './suggest';

export type ProgramCategory =
  'kettlebell' | 'calisthenics' | 'hybrid' | 'rings' | 'mobility' | 'martial';

export interface ProgramExerciseTarget {
  exerciseId: string;
  sets: number;
  reps?: number;
  durationSec?: number;
  targetWeight?: number;
  isWarmup?: boolean;
  notes?: string;
}

export interface ProgramWorkout {
  id: string;
  title: string;
  subtitle: string;
  recommendedTimerMode: 'rest' | 'emom' | 'tabata' | 'rounds';
  timerConfig?: {
    workSec: number;
    restSec: number;
    rounds: number;
  };
  targets: ProgramExerciseTarget[];
}

export interface CultProgram {
  id: string;
  name: string;
  cultOrigin: string;
  category: ProgramCategory;
  difficulty: 'novice' | 'intermediate' | 'advanced';
  description: string;
  badge: string;
  discipline?: DisciplineId;
  estimatedMinutes?: number;
  trainerId?: TrainerId;
  workouts: ProgramWorkout[];
}

export const CULT_PROGRAMS: CultProgram[] = [
  {
    id: 'simple-and-sinister',
    name: 'SIMPLE & SINISTER',
    cultOrigin: 'Pavel Tsatsouline // StrongFirst',
    category: 'kettlebell',
    difficulty: 'novice',
    badge: 'CULT PROTOCOL // DAILY ARMOR',
    description:
      'The foundational kettlebell minimalist regime. 100 Swings + 10 Turkish Get-Ups building bulletproof hips, spine, and grit.',
    workouts: [
      {
        id: 'ss-standard',
        title: 'S&S · DAILY BLUEPRINT',
        subtitle: '10×10 Swings (EMOM) + 10 TGUs (1/min)',
        recommendedTimerMode: 'emom',
        timerConfig: {
          workSec: 60,
          restSec: 0,
          rounds: 10,
        },
        targets: [
          {
            exerciseId: 'kb-halo',
            sets: 3,
            reps: 5,
            isWarmup: true,
            notes: 'Halo warmup: 5 clockwise, 5 counter-clockwise',
          },
          {
            exerciseId: 'kb-goblet-squat',
            sets: 3,
            reps: 5,
            isWarmup: true,
            notes: 'Prying goblet squats at bottom',
          },
          {
            exerciseId: 'kb-swing-one-arm',
            sets: 10,
            reps: 10,
            notes: '10 sets of 10 reps (5 left, 5 right)',
          },
          {
            exerciseId: 'kb-turkish-get-up',
            sets: 10,
            reps: 1,
            notes: '10 singles total (alternating sides each rep)',
          },
        ],
      },
      {
        id: 'ss-timed-test',
        title: 'S&S · TIME TRIAL TEST',
        subtitle: 'Timeless to Sinister: 100 Swings in 5m + 10 TGUs in 10m',
        recommendedTimerMode: 'emom',
        timerConfig: {
          workSec: 60,
          restSec: 0,
          rounds: 15,
        },
        targets: [
          {
            exerciseId: 'kb-swing-one-arm',
            sets: 10,
            reps: 10,
            notes: '100 swings inside 5 minutes (EMOM 10x10)',
          },
          {
            exerciseId: 'kb-turkish-get-up',
            sets: 10,
            reps: 1,
            notes: '10 TGUs in 10 minutes (1 per min)',
          },
        ],
      },
    ],
  },
  {
    id: 'rite-of-passage',
    name: 'RITE OF PASSAGE (ROP)',
    cultOrigin: 'Pavel Tsatsouline // Enter the Kettlebell',
    category: 'kettlebell',
    difficulty: 'intermediate',
    badge: 'MILITARY PRESS MATRIX',
    description:
      'The definitive overhead pressing masterclass. Ascending ladders of Clean & Press paired with pull-ups and snatch cadence finish.',
    workouts: [
      {
        id: 'rop-light',
        title: 'ROP · LIGHT DAY',
        subtitle: '3 Ladders to (1, 2, 3) + Snatch cadence',
        recommendedTimerMode: 'rest',
        timerConfig: {
          workSec: 0,
          restSec: 90,
          rounds: 9,
        },
        targets: [
          {
            exerciseId: 'kb-clean-and-press',
            sets: 9,
            reps: 2,
            notes: 'Ladders: 3 × (1, 2, 3 reps per rung)',
          },
          {
            exerciseId: 'ring-pull-up',
            sets: 9,
            reps: 2,
            notes: 'Match C&P rungs: 3 × (1, 2, 3 reps)',
          },
          {
            exerciseId: 'kb-snatch',
            sets: 5,
            reps: 10,
            notes: 'Hardstyle snatch cadence finish',
          },
        ],
      },
      {
        id: 'rop-heavy',
        title: 'ROP · HEAVY PEAK',
        subtitle: '5 Ladders to (1, 2, 3, 4, 5) + Maximum Density',
        recommendedTimerMode: 'rest',
        timerConfig: {
          workSec: 0,
          restSec: 120,
          rounds: 15,
        },
        targets: [
          {
            exerciseId: 'kb-clean-and-press',
            sets: 15,
            reps: 3,
            notes: 'Ladders: 5 × (1, 2, 3, 4, 5 rungs)',
          },
          {
            exerciseId: 'ring-pull-up',
            sets: 15,
            reps: 3,
            notes: 'Match C&P rungs: 5 × (1, 2, 3, 4, 5 rungs)',
          },
          {
            exerciseId: 'kb-snatch',
            sets: 8,
            reps: 10,
            notes: 'Cadence finish',
          },
        ],
      },
    ],
  },
  {
    id: 'convict-calisthenics',
    name: 'CONVICT CALISTHENICS',
    cultOrigin: 'Paul Wade // The Big Six',
    category: 'calisthenics',
    difficulty: 'intermediate',
    badge: 'PRISON CELL BODYWEIGHT',
    description:
      'Pure raw calisthenics progression trees from beginner leverage to elite mastery (One-Arm Push-ups, Pistols, Hanging Leg Raises).',
    workouts: [
      {
        id: 'convict-upper',
        title: 'THE BIG SIX · UPPER ARMOR',
        subtitle: 'Push & Pull progression mastery',
        recommendedTimerMode: 'rest',
        timerConfig: {
          workSec: 0,
          restSec: 90,
          rounds: 8,
        },
        targets: [
          {
            exerciseId: 'bw-push-up',
            sets: 3,
            reps: 15,
            notes: 'Step progression: Strict 2-second eccentric cadence',
          },
          {
            exerciseId: 'bw-diamond-push-up',
            sets: 3,
            reps: 12,
            notes: 'Tricep close-grip leverage step',
          },
          {
            exerciseId: 'ring-pull-up',
            sets: 4,
            reps: 8,
            notes: 'Dead-hang full range of motion',
          },
          {
            exerciseId: 'ring-dip',
            sets: 3,
            reps: 10,
            notes: 'Deep chest & tricep lockouts',
          },
        ],
      },
      {
        id: 'convict-lower-core',
        title: 'THE BIG SIX · LOWER & MIDSECTION',
        subtitle: 'Pistol squat chain + Hanging leg raise',
        recommendedTimerMode: 'rest',
        timerConfig: {
          workSec: 0,
          restSec: 90,
          rounds: 8,
        },
        targets: [
          {
            exerciseId: 'bw-squat',
            sets: 3,
            reps: 20,
            notes: 'Full depth ass-to-grass bodyweight squats',
          },
          {
            exerciseId: 'bw-pistol-squat',
            sets: 4,
            reps: 5,
            notes: 'Unilateral single-leg strength balance',
          },
          {
            exerciseId: 'bw-leg-raise',
            sets: 4,
            reps: 10,
            notes: 'Strict toes to bar / straight-leg raises',
          },
          {
            exerciseId: 'bw-hollow-body-hold',
            sets: 3,
            durationSec: 45,
            notes: 'Gymnastic midline hollow position',
          },
        ],
      },
    ],
  },
  {
    id: 'armor-building-complex',
    name: 'ARMOR BUILDING COMPLEX',
    cultOrigin: 'Dan John // Tactical Strength',
    category: 'hybrid',
    difficulty: 'advanced',
    badge: 'DENSITY & GRIT',
    description:
      'The gold-standard complex: 2 Cleans, 1 Military Press, 3 Front Squats without putting the bell down. Tested in EMOM density waves.',
    workouts: [
      {
        id: 'abc-emom',
        title: 'ABC · EMOM DENSITY WAVE',
        subtitle: '15-20 rounds EMOM (2 Cleans + 1 Press + 3 Squats)',
        recommendedTimerMode: 'emom',
        timerConfig: {
          workSec: 60,
          restSec: 0,
          rounds: 15,
        },
        targets: [
          {
            exerciseId: 'kb-clean-and-press',
            sets: 15,
            reps: 3,
            notes: '2 Cleans + 1 Strict Press',
          },
          {
            exerciseId: 'kb-front-rack-squat',
            sets: 15,
            reps: 3,
            notes: '3 Deep Front Rack Squats to complete the complex',
          },
        ],
      },
    ],
  },
  {
    id: 'tabata-conditioning',
    name: 'TABATA PROTOCOL',
    cultOrigin: 'Prof. Izumi Tabata // High-Velocity Conditioning',
    category: 'hybrid',
    difficulty: 'intermediate',
    badge: '20s WORK // 10s REST',
    description:
      'Maximum anaerobic capacity overhaul. 8 rounds of 20 seconds maximum effort / 10 seconds rest across hardstyle ballistic patterns.',
    workouts: [
      {
        id: 'tabata-blaster',
        title: 'TABATA · BALLISTIC FUSION',
        subtitle: '8 Rounds 20s/10s (Swings, Rope, Push-ups, Squats)',
        recommendedTimerMode: 'tabata',
        timerConfig: {
          workSec: 20,
          restSec: 10,
          rounds: 8,
        },
        targets: [
          {
            exerciseId: 'kb-swing-two-hand',
            sets: 4,
            durationSec: 20,
            notes: 'Maximum cadence 2-hand swings for 20s',
          },
          {
            exerciseId: 'rope-double-unders',
            sets: 4,
            durationSec: 20,
            notes: 'High-speed jump rope sprints for 20s',
          },
        ],
      },
    ],
  },
  {
    id: 'bio-hacker-desk-reset',
    name: 'BIO-HACKER // DESK DECOMPRESSION',
    cultOrigin: 'Sprawl Posture Protocol // Anti-Tech-Neck',
    category: 'mobility',
    difficulty: 'novice',
    badge: 'POSTURE & UPPER BODY RESET',
    description:
      'Designed for bent-over desk workers and cyberdeck operators: opens tight pecs, unlocks thoracic rotation, decompresses the spine, and releases seated hip flexors.',
    workouts: [
      {
        id: 'desk-posture-reset',
        title: 'DESK WORKER · POSTURE RESET',
        subtitle: '5 movements (~8 min): Pec opener, T-spine twist, Cat-Cow, Hang & Couch',
        recommendedTimerMode: 'rounds',
        timerConfig: {
          workSec: 45,
          restSec: 15,
          rounds: 5,
        },
        targets: [
          {
            exerciseId: 'stretch-doorway-pec',
            sets: 2,
            durationSec: 45,
            notes: 'Open anterior shoulders and chest after keyboard slump',
          },
          {
            exerciseId: 'stretch-thread-needle',
            sets: 2,
            durationSec: 40,
            notes: '40s per side — unlock thoracic rotation',
          },
          {
            exerciseId: 'stretch-cat-cow',
            sets: 2,
            reps: 10,
            notes: 'Slow segmental spinal flexion/extension with breath',
          },
          {
            exerciseId: 'stretch-thoracic-hang',
            sets: 2,
            durationSec: 30,
            notes: 'Passive spinal & lat decompression',
          },
          {
            exerciseId: 'stretch-couch',
            sets: 2,
            durationSec: 45,
            notes: '45s per side — reverse prolonged chair hip-flexion',
          },
        ],
      },
    ],
  },
  {
    id: 'full-body-cooldown',
    name: 'NEURAL COOLDOWN // FULL-BODY FLUSH',
    cultOrigin: 'Post-Session Recovery // Parasympathetic Downshift',
    category: 'mobility',
    difficulty: 'novice',
    badge: 'OPTIONAL COOLDOWN // 5–10 MIN',
    description:
      'Easy, accessible full-body cooldown hitting every major chain after iron or calisthenics work: spine, calves, hamstrings, glutes, hips, and chest.',
    workouts: [
      {
        id: 'cooldown-express',
        title: 'EXPRESS COOLDOWN · 5 MIN FLUSH',
        subtitle: '4 easy full-body stretches (Cat-Cow, Down-Dog Calf, Figure-4, Pec Opener)',
        recommendedTimerMode: 'rounds',
        timerConfig: {
          workSec: 45,
          restSec: 15,
          rounds: 4,
        },
        targets: [
          {
            exerciseId: 'stretch-cat-cow',
            sets: 1,
            reps: 10,
            notes: 'Gentle spine downshift',
          },
          {
            exerciseId: 'stretch-downward-dog-calf',
            sets: 2,
            durationSec: 45,
            notes: 'Pedal heels for calves, hamstrings & overhead shoulders',
          },
          {
            exerciseId: 'stretch-figure-four',
            sets: 2,
            durationSec: 45,
            notes: '45s per side — glutes & piriformis release',
          },
          {
            exerciseId: 'stretch-doorway-pec',
            sets: 2,
            durationSec: 45,
            notes: 'Open chest & reset upright posture',
          },
        ],
      },
      {
        id: 'cooldown-deep',
        title: 'DEEP FULL-BODY RESET · 10 MIN',
        subtitle: 'Head-to-toe decompression: T-spine, hips, hamstrings, glutes & calves',
        recommendedTimerMode: 'rounds',
        timerConfig: {
          workSec: 45,
          restSec: 15,
          rounds: 6,
        },
        targets: [
          {
            exerciseId: 'stretch-thread-needle',
            sets: 2,
            durationSec: 45,
            notes: 'Upper back & shoulder capsule',
          },
          {
            exerciseId: 'stretch-couch',
            sets: 2,
            durationSec: 45,
            notes: 'Hip flexors & quads',
          },
          {
            exerciseId: 'stretch-90-90-hip',
            sets: 2,
            durationSec: 45,
            notes: 'Internal & external hip rotation',
          },
          {
            exerciseId: 'stretch-pike-hamstring',
            sets: 2,
            durationSec: 45,
            notes: 'Relaxed posterior chain fold',
          },
          {
            exerciseId: 'stretch-figure-four',
            sets: 2,
            durationSec: 45,
            notes: 'Deep glute release',
          },
          {
            exerciseId: 'stretch-downward-dog-calf',
            sets: 2,
            durationSec: 45,
            notes: 'Calves, Achilles & lat length',
          },
        ],
      },
    ],
  },
  {
    id: 'judo-mat-armor',
    name: 'JUDO // MAT ARMOR 20',
    cultOrigin: 'Kuzushi & Ukemi // Tatami Prehab Protocol',
    category: 'martial',
    difficulty: 'novice',
    badge: 'MARTIAL PREHAB // 48H GRIP GUARD',
    discipline: 'judo',
    estimatedMinutes: 20,
    trainerId: 'human-adept-m',
    description:
      'Compact 20-minute home hardware maintenance for 1x/week mat practitioners: ring scapular armor, 12kg kettlebell rotational stability, ukemi breakfall priming, and conditional Gi-grip loading.',
    workouts: [
      {
        id: 'judo-20m-full',
        title: 'JUDO · 20M RINGS + 12KG KB + GRIP',
        subtitle: '6m Rings + 8m 12kg KB + 6m Floor & Grippers (use >=48h before dojo)',
        recommendedTimerMode: 'rounds',
        timerConfig: {
          workSec: 45,
          restSec: 30,
          rounds: 8,
        },
        targets: [
          {
            exerciseId: 'ring-dead-hang-scap-pull',
            sets: 2,
            reps: 10,
            isWarmup: true,
            notes: 'Hold 2s scapular depression; finish with 15s passive hang',
          },
          {
            exerciseId: 'ring-row',
            sets: 3,
            reps: 10,
            notes: 'Gi-grip focus: bias ring & little finger, 1s squeeze at chest',
          },
          {
            exerciseId: 'ring-support-hold',
            sets: 2,
            durationSec: 20,
            notes: 'Turn rings slightly out, shoulders packed down',
          },
          {
            exerciseId: 'kb-halo',
            sets: 2,
            reps: 10,
            isWarmup: true,
            notes: '5 clockwise + 5 counter-clockwise with braced ribs',
          },
          {
            exerciseId: 'kb-split-squat-pass',
            sets: 2,
            reps: 10,
            notes: '12kg figure-8 pass under front thigh; 10 passes per lead leg',
          },
          {
            exerciseId: 'kb-single-leg-rdl',
            sets: 2,
            reps: 8,
            notes: '6-8 per leg; protects hamstrings & ankles against Ashi-waza',
          },
          {
            exerciseId: 'bw-shrimping-ukemi',
            sets: 2,
            durationSec: 45,
            notes: '10 Ebi hip-escapes + 5 slow tucked-chin backward rolls',
          },
          {
            exerciseId: 'kb-plank-pull-through',
            sets: 2,
            reps: 10,
            notes: 'Slow anti-rotation drag across under torso',
          },
          {
            exerciseId: 'grip-overcrush-hold',
            sets: 3,
            durationSec: 15,
            notes: 'Gi simulation: seat deep in palm, squeeze with ring & pinky',
          },
          {
            exerciseId: 'grip-eccentric-negative',
            sets: 2,
            reps: 6,
            notes: 'Two-hand close, 3-4s slow single-hand eccentric release',
          },
        ],
      },
      {
        id: 'judo-20m-mat-eve',
        title: 'JUDO · MAT-EVE PREHAB (GRIP-SAFE)',
        subtitle: 'Safe inside 48h of dojo night — zero forearm burnout',
        recommendedTimerMode: 'rounds',
        timerConfig: {
          workSec: 40,
          restSec: 25,
          rounds: 6,
        },
        targets: [
          {
            exerciseId: 'kb-halo',
            sets: 2,
            reps: 10,
            isWarmup: true,
            notes: 'Warm neck and rotator cuff without gripping hard',
          },
          {
            exerciseId: 'ring-support-hold',
            sets: 2,
            durationSec: 20,
            notes: 'Straight-arm joint alignment',
          },
          {
            exerciseId: 'kb-split-squat-pass',
            sets: 2,
            reps: 8,
            notes: 'Light rotational stance stability',
          },
          {
            exerciseId: 'kb-single-leg-rdl',
            sets: 2,
            reps: 6,
            notes: 'Smooth eccentric hinge control',
          },
          {
            exerciseId: 'bw-shrimping-ukemi',
            sets: 2,
            durationSec: 45,
            notes: 'Keep breakfall & hip-escape reflexes sharp',
          },
          {
            exerciseId: 'stretch-90-90-hip',
            sets: 2,
            durationSec: 45,
            notes: 'Hip capsule decompression before mat day',
          },
        ],
      },
      {
        id: 'judo-15m-living-room',
        title: 'JUDO · 15M MINIMAL FLOOR & TOWEL',
        subtitle: 'Bodyweight + optional ring/towel row when short on time',
        recommendedTimerMode: 'rest',
        timerConfig: {
          workSec: 0,
          restSec: 45,
          rounds: 5,
        },
        targets: [
          {
            exerciseId: 'bw-single-leg-calf-raise',
            sets: 2,
            reps: 12,
            notes: 'Slow tempo per side to fortify ankle stability',
          },
          {
            exerciseId: 'bw-shrimping-ukemi',
            sets: 2,
            durationSec: 45,
            notes: '10 Ebi + 5 tucked-chin back rolls on carpet',
          },
          {
            exerciseId: 'bw-technical-stand-up',
            sets: 2,
            reps: 10,
            notes: '5 per side into balanced fighting stance',
          },
          {
            exerciseId: 'bw-hollow-body-hold',
            sets: 3,
            durationSec: 35,
            notes: 'Core bracing for impact protection on falls',
          },
          {
            exerciseId: 'ring-towel-row',
            sets: 3,
            reps: 10,
            notes: 'Towel or ring row biasing ring & pinky fingers',
          },
        ],
      },
    ],
  },
];

export const WORKOUT_CULT_PROGRAMS: CultProgram[] = CULT_PROGRAMS.filter(
  (p) => p.category !== 'mobility',
);

export const COOLDOWN_CULT_PROGRAMS: CultProgram[] = CULT_PROGRAMS.filter(
  (p) => p.category === 'mobility',
);

export function getCultProgramById(id: string): CultProgram | undefined {
  return CULT_PROGRAMS.find((p) => p.id === id);
}

export function buildPlannedWorkoutFromCult(
  program: CultProgram,
  workoutIndex = 0,
  exercises: Exercise[],
  profile: Profile,
  nowMs = Date.now(),
): PlannedWorkout {
  const workout = program.workouts[workoutIndex] ?? program.workouts[0];
  const exerciseMap = new Map(exercises.map((e) => [e.id, e]));
  const matGuard = evaluateMatDayGuard(profile, nowMs);

  const resolvedTargets = workout.targets.map((target) => {
    const rawEx = exerciseMap.get(target.exerciseId) ?? {
      id: target.exerciseId,
      name: target.exerciseId,
      primaryMuscles: [],
      equipment: target.exerciseId.startsWith('kb-')
        ? ('kettlebell' as const)
        : target.exerciseId.startsWith('grip-')
          ? ('hand_gripper' as const)
          : target.exerciseId.startsWith('ring-')
            ? ('rings' as const)
            : ('bodyweight' as const),
      trackingType: target.durationSec !== undefined ? ('duration' as const) : ('reps' as const),
    };
    if (isExerciseGuarded(rawEx, matGuard)) {
      const subId = matGuard.substitutes.find((id) => exerciseMap.has(id));
      const subEx = subId ? exerciseMap.get(subId) : undefined;
      if (subEx) {
        return {
          target: {
            ...target,
            exerciseId: subEx.id,
            durationSec: subEx.trackingType === 'duration' ? 40 : undefined,
            reps: subEx.trackingType === 'reps' ? 10 : undefined,
            notes: `${matGuard.label ?? 'MAT-DAY GUARD'} (swapped ${rawEx.name})`,
          },
          ex: subEx,
        };
      }
    }
    return { target, ex: rawEx };
  });

  const items = resolvedTargets.map(({ target, ex }) => {
    const isDuration = ex.trackingType === 'duration' || target.durationSec !== undefined;
    const defaultWeight =
      ex.equipment === 'kettlebell'
        ? (target.targetWeight ?? profile.fixedKettlebellWeight ?? 16)
        : 0;

    const suggestion: Suggestion = isDuration
      ? {
          action: 'first_time',
          sets: target.sets,
          durationSec: target.durationSec ?? 45,
          reason: target.notes ?? `${program.name} protocol`,
        }
      : {
          action: 'first_time',
          sets: target.sets,
          reps: target.reps ?? profile.repRange.min,
          weight: defaultWeight,
          reason: target.notes ?? `${program.name} protocol`,
        };

    return {
      exercise: ex,
      suggestion,
      targetSummary: formatSuggestionChip(suggestion, profile.units),
    };
  });

  return {
    title: `${program.name} · ${workout.title}`,
    variantLabel: workout.title,
    adaptationMode: 'standard',
    reasonChip: `${program.cultOrigin.toUpperCase()} // ${workout.subtitle}${matGuard.active && matGuard.label ? ` // ${matGuard.label}` : ''}`,
    matGuardActive: matGuard.active,
    matGuardLabel: matGuard.label,
    items,
  };
}

export function buildEntriesFromCultWorkout(
  workout: ProgramWorkout,
  profile: Profile,
  makeUid: (prefix: string) => string,
): Entry[] {
  return workout.targets.map((target, idx) => {
    const isDuration = target.durationSec !== undefined;
    const defaultWeight =
      target.targetWeight ??
      (target.exerciseId.startsWith('kb-') ? (profile.fixedKettlebellWeight ?? 16) : 0);

    const sets: SetRecord[] = Array.from({ length: target.sets }, (_, sIdx) => ({
      id: makeUid(`set-${idx}-${sIdx}`),
      ...(isDuration ? { durationSec: target.durationSec } : {}),
      ...(!isDuration ? { reps: target.reps ?? profile.repRange.min, weight: defaultWeight } : {}),
      completed: false,
      isWarmup: target.isWarmup ?? false,
    }));

    return {
      id: makeUid(`entry-${idx}`),
      exerciseId: target.exerciseId,
      position: idx,
      notes: target.notes,
      sets,
    };
  });
}
