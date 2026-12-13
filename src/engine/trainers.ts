// ─── [ NEURAL DECK v5.1 $ AI::GENERATED ] ───
import { ImageSourcePropType } from 'react-native';
import { Profile, TrainerId } from '../types';

export interface TrainerSkills {
  strength: number;
  conditioning: number;
  mobility: number;
  calisthenics: number;
  tech: number;
}

export interface TrainerDossier {
  id: TrainerId;
  name: string;
  callsign: string;
  raceClass: string;
  unlockCost: number;
  specialty: string;
  lore: string;
  programId: string;
  programName: string;
  programFocus: string;
  signatureExerciseIds: string[];
  skills: TrainerSkills;
  portrait: ImageSourcePropType;
}

export const SHADOW_TRAINERS: TrainerDossier[] = [
  {
    id: 'orc-merc',
    name: 'Kaelen "Tusk" Vorga',
    callsign: 'TUSK',
    raceClass: 'Orc Male // Bodybuilder & Heavy Weapons Merc',
    unlockCost: 150,
    specialty: 'Heavy Iron & Raw Mass (Kettlebell Power, Barbell/Dumbbell, Grip)',
    lore: 'Former corporate heavy-weapons specialist turned underground pit boss. Chrome-plated left arm, orange ballistic visor, zero tolerance for half-reps.',
    programId: 'heavy-iron-pit',
    programName: 'PIT BOSS // HEAVY IRON & GRIP',
    programFocus: 'Ballistic KB swings, heavy overhead grinds, goblet squats & crush grip',
    signatureExerciseIds: [
      'kb-swing-two-hand',
      'kb-clean-and-press',
      'kb-goblet-squat',
      'grip-crush-rep',
    ],
    skills: { strength: 10, conditioning: 7, mobility: 4, calisthenics: 5, tech: 6 },
    portrait: require('../../assets/trainers/orc-merc.webp') as ImageSourcePropType,
  },
  {
    id: 'human-decker',
    name: 'Valerie "Glitch" Vance',
    callsign: 'GLITCH',
    raceClass: 'Human Female // Elite Shadow-Decker',
    unlockCost: 250,
    specialty: 'High-Density Kit & Neural Conditioning (KB + Jump Rope + Core Intervals)',
    lore: '28-year-old rogue matrix architect who treats physical conditioning like overclocking a cyberdeck: high-output intervals, razor-sharp form, and zero wasted cycles.',
    programId: 'neural-overclock-hiit',
    programName: 'OVERCLOCK // KB & ROPE DENSITY',
    programFocus: 'One-arm KB swings, double-under rope intervals & hollow-body core links',
    signatureExerciseIds: [
      'kb-swing-one-arm',
      'rope-boxer-step',
      'bw-hollow-body-hold',
      'bw-diamond-push-up',
    ],
    skills: { strength: 6, conditioning: 10, mobility: 8, calisthenics: 8, tech: 10 },
    portrait: require('../../assets/trainers/human-decker.webp') as ImageSourcePropType,
  },
  {
    id: 'human-soldier',
    name: 'Marcus "Vanguard" Kade',
    callsign: 'VANGUARD',
    raceClass: 'Human Male // Cyber-Modded Universal Soldier',
    unlockCost: 500,
    specialty: 'Tactical Hybrid Split (Workout A / B — Kettlebell + Bodyweight + Barbell)',
    lore: 'Augmented black-ops operative with subdermal armor and myomer muscle lacing. Runs relentless, balanced push/pull/hinge/squat tactical splits built for field survival.',
    programId: 'tactical-vanguard-ab',
    programName: 'VANGUARD // TACTICAL SPLIT A/B',
    programFocus: 'Full-spectrum push, pull, hinge, and squat field-readiness rotation',
    signatureExerciseIds: ['kb-front-rack-squat', 'kb-row-one-arm', 'bw-push-up', 'ring-row'],
    skills: { strength: 9, conditioning: 9, mobility: 7, calisthenics: 8, tech: 8 },
    portrait: require('../../assets/trainers/human-soldier.webp') as ImageSourcePropType,
  },
  {
    id: 'elf-wraith',
    name: 'Soren "Wraith" Kael',
    callsign: 'WRAITH',
    raceClass: 'Elf Male // Wraith Assassin & Calisthenics Acrobat',
    unlockCost: 750,
    specialty: 'Convict Calisthenics & Gymnastic Rings Mastery (Rings + Bodyweight Lv1–3)',
    lore: 'High-altitude corporate infiltrator and silent assassin. Zero clanking iron — masters pure leverage (Ring L-Sits, Ring Dips, Pistol Squats) in dead silence.',
    programId: 'wraith-zero-iron-rings',
    programName: 'SILENT LEVERAGE // RINGS & CALISTHENICS',
    programFocus: 'Ring dips, ring pull-ups, ring L-sit holds & single-leg pistol squats',
    signatureExerciseIds: ['ring-dip', 'ring-pull-up', 'ring-l-sit-hold', 'bw-pistol-squat'],
    skills: { strength: 8, conditioning: 9, mobility: 9, calisthenics: 10, tech: 7 },
    portrait: require('../../assets/trainers/elf-wraith.webp') as ImageSourcePropType,
  },
  {
    id: 'elf-mage',
    name: 'Lyra "Aether" Vael',
    callsign: 'AETHER',
    raceClass: 'Elf Female // Hermetic Mage & Astral Adept',
    unlockCost: 1000,
    specialty: 'Mobility Flow, Turkish Get-Ups & Isometric Control (Stretching + KB TGU)',
    lore: 'Neon-lit astral adept who channels mana through structural alignment, deep joint decompression, slow-eccentric control, and active recovery shields.',
    programId: 'aether-mobility-tgu',
    programName: 'AETHER FLOW // TGU & DECOMPRESSION',
    programFocus: 'Turkish Get-Ups, kettlebell halos, 90/90 hip flows & thoracic decompression',
    signatureExerciseIds: [
      'kb-turkish-get-up',
      'kb-halo',
      'stretch-90-90-hip',
      'stretch-cossack-hold',
    ],
    skills: { strength: 6, conditioning: 8, mobility: 10, calisthenics: 8, tech: 9 },
    portrait: require('../../assets/trainers/elf-mage.webp') as ImageSourcePropType,
  },
  {
    id: 'human-adept-m',
    name: 'Kenji "Kuzushi" Sato',
    callsign: 'KUZUSHI',
    raceClass: 'Human Male // Physical Adept & Judo Conditioning Sensei',
    unlockCost: 350,
    specialty: 'Judo Prehab, Gi-Grip Armor & Rotational Core (Rings + 12kg KB + Grippers)',
    lore: 'Late-30s Neo-Tokyo Physical Adept who treats randori longevity as an exact science: tendon armor, ring/gi-grip endurance, and 48h pre-mat forearm protection.',
    programId: 'judo-mat-armor',
    programName: 'MAT ARMOR // JUDO 20M PREHAB',
    programFocus: 'Scapular rings, 12kg KB rotational stability, shrimping/ukemi & grip armor',
    signatureExerciseIds: [
      'ring-dead-hang-scap-pull',
      'kb-split-squat-pass',
      'grip-overcrush-hold',
      'kb-plank-pull-through',
    ],
    skills: { strength: 8, conditioning: 8, mobility: 9, calisthenics: 8, tech: 9 },
    portrait: require('../../assets/trainers/human-adept-m.webp') as ImageSourcePropType,
  },
  {
    id: 'human-adept-f',
    name: 'Hana "Ukemi" Takahashi',
    callsign: 'UKEMI',
    raceClass: 'Human Female // Physical Adept & Mat-Flow Specialist',
    unlockCost: 350,
    specialty: 'Ukemi Reflexes, Single-Leg Balance & Joint Durability (Rings + 12kg KB + Floor)',
    lore: 'Early-30s underground tatami tactician focused on breakfall neck tension, ankle/hamstring sweep resilience, and zero-fatigue mat readiness.',
    programId: 'judo-mat-armor',
    programName: 'MAT ARMOR // UKEMI & BALANCE',
    programFocus: 'Ebi shrimping, ukemi rolls, single-leg KB RDLs & ankle-sweep resilience',
    signatureExerciseIds: [
      'bw-shrimping-ukemi',
      'kb-single-leg-rdl',
      'bw-technical-stand-up',
      'bw-single-leg-calf-raise',
    ],
    skills: { strength: 7, conditioning: 8, mobility: 10, calisthenics: 9, tech: 9 },
    portrait: require('../../assets/trainers/human-adept-f.webp') as ImageSourcePropType,
  },
];

export const TRAINING_DRONE: TrainerDossier = {
  id: 'drone-unit-0',
  name: 'UNIT-0 // SPAR-0',
  callsign: 'UNIT-0',
  raceClass: 'Synthetic Automaton // Biomechanical Sparring Dummy',
  unlockCost: 0,
  specialty: 'Stock Factory Calibration & Neutral Form Metrics',
  lore: 'Standard-issue corporate sparring dummy from Æ CYBERNETICS. Delivers objective biomechanical execution with zero personality or attitude.',
  programId: 'stock-calibration',
  programName: 'UNIT-0 // FACTORY CALIBRATION',
  programFocus: 'Baseline biomechanics, tempo compliance, and neutral spine execution',
  signatureExerciseIds: [],
  skills: { strength: 5, conditioning: 5, mobility: 5, calisthenics: 5, tech: 10 },
  portrait: require('../../assets/trainers/spar-drone.webp') as ImageSourcePropType,
};

export const ALL_TRAINERS: TrainerDossier[] = [TRAINING_DRONE, ...SHADOW_TRAINERS];

export function getTrainerById(trainerId?: TrainerId): TrainerDossier {
  if (!trainerId || trainerId === 'drone-unit-0') return TRAINING_DRONE;
  return SHADOW_TRAINERS.find((t) => t.id === trainerId) ?? TRAINING_DRONE;
}

export function isTrainerUnlocked(profile: Profile, trainerId: TrainerId): boolean {
  if (trainerId === 'drone-unit-0') return true;
  const unlocked = profile.unlockedTrainerIds ?? ['drone-unit-0'];
  return unlocked.includes(trainerId);
}

export function canUnlockTrainer(profile: Profile, trainerId: TrainerId): boolean {
  if (isTrainerUnlocked(profile, trainerId)) return true;
  const trainer = getTrainerById(trainerId);
  return (profile.creds ?? 0) >= trainer.unlockCost;
}

export interface CoachSkinDisplay {
  coach: TrainerDossier;
  isUnlocked: boolean;
  isSpecialist: boolean;
  specialist: TrainerDossier;
  coachingCue: string;
}

export function getCoachDisplayForExercise(
  exercise: { id: string; equipment: string; category?: string },
  profile: Profile,
): CoachSkinDisplay {
  const specialist = getSpecialistTrainerForExercise(exercise);
  const isSpecialistUnlocked = isTrainerUnlocked(profile, specialist.id);

  if (isSpecialistUnlocked) {
    return {
      coach: specialist,
      isUnlocked: true,
      isSpecialist: true,
      specialist,
      coachingCue: getTrainerCoachingCue(specialist.id),
    };
  }

  // Fallback to stock training drone when specialist is locked
  return {
    coach: TRAINING_DRONE,
    isUnlocked: false,
    isSpecialist: false,
    specialist,
    coachingCue: 'SYNTH CUE // EXECUTE WITH NEUTRAL SPINE & CONTROLLED TEMPO',
  };
}

export function getSpecialistTrainerForExercise(exercise: {
  id: string;
  equipment: string;
  category?: string;
}): TrainerDossier {
  // 1. Signature exercise match
  const signatureMatch = SHADOW_TRAINERS.find((t) => t.signatureExerciseIds.includes(exercise.id));
  if (signatureMatch) return signatureMatch;

  // 2. Equipment / movement domain specialty per spec §5.5
  if (exercise.equipment === 'rings') {
    return getTrainerById('elf-wraith');
  }
  if (exercise.equipment === 'jump_rope') {
    return getTrainerById('human-decker');
  }
  if (exercise.equipment === 'stretching') {
    return getTrainerById('elf-mage');
  }
  if (exercise.equipment === 'hand_gripper' || exercise.equipment === 'barbell') {
    return getTrainerById('orc-merc');
  }
  if (exercise.equipment === 'kettlebell') {
    if (exercise.id.includes('turkish') || exercise.id.includes('halo')) {
      return getTrainerById('elf-mage');
    }
    if (exercise.id.includes('one-arm')) {
      return getTrainerById('human-decker');
    }
    return getTrainerById('orc-merc');
  }
  if (exercise.equipment === 'bodyweight') {
    if (
      exercise.id.includes('hollow') ||
      exercise.id.includes('plank') ||
      exercise.id.includes('diamond')
    ) {
      return getTrainerById('human-decker');
    }
    if (exercise.id.includes('pistol') || exercise.id.includes('pike')) {
      return getTrainerById('elf-wraith');
    }
    return getTrainerById('human-soldier');
  }

  // Default fallback to Vanguard
  return getTrainerById('human-soldier');
}

export function getTrainerCoachingCue(trainerId: TrainerId): string {
  switch (trainerId) {
    case 'orc-merc':
      return 'TUSK // LOCK LATS, CRUSH THE HANDLE, ZERO HALF-REPS';
    case 'human-decker':
      return 'VALERIE // OVERCLOCK THE CADENCE, MAINTAIN RHYTHM';
    case 'human-soldier':
      return 'VANGUARD // BRACE CORE, TACTICAL LOCKOUT ON EVERY REP';
    case 'elf-mage':
      return 'LYRA // ALIGN THE ENERGY CONDUITS, CONTROL THE ECCENTRIC';
    case 'elf-wraith':
      return 'WRAITH // DEAD SILENCE, LEVERAGE OVER RAW MASS';
    case 'human-adept-m':
      return 'KUZUSHI // PACK SHOULDERS, GRIP RING & PINKY, PROTECT THE MAT';
    case 'human-adept-f':
      return 'UKEMI // CHIN TUCKED, HIPS FLUID, STAY LIGHT ON THE TATAMI';
    case 'drone-unit-0':
    default:
      return 'UNIT-0 // EXECUTE WITH NEUTRAL SPINE & CONTROLLED TEMPO';
  }
}
