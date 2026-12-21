export type Lang = 'ka' | 'en';
export type ThemePreference = 'dark' | 'light' | 'auto';
export type SchedulePreset = 'uni_2day' | 'feb_3day' | 'custom';
export type ProgressionLevel = 1 | 2 | 3;

export type DayRole =
  | 'boxing'
  | 'home_a'
  | 'home_b'
  | 'home_c'
  | 'home_lite_a'
  | 'home_lite_b'
  | 'walk_recovery'
  | 'rest';

export type JointStatus = 'good' | 'tight' | 'painful';
export type JointSide = 'left' | 'right' | 'both';
export type KneeStatus = JointStatus;
export type CardioStatus = 'smooth' | 'rough';

export type BuiltInExerciseId =
  | 'wall_sit'
  | 'tempo_squats'
  | 'reverse_lunges'
  | 'calf_raises'
  | 'dead_bugs'
  | 'nasal_breathing'
  | 'plank_shoulder_taps'
  | 'floor_ytw'
  | 'thoracic_open_books'
  | 'shadowboxing_50'
  | 'step_back_burpees'
  | 'high_knee_marching'
  | 'rhythm_finisher';

export type ExerciseId = string;

export type ExerciseUnit = 'seconds' | 'reps' | 'reps_per_side' | 'rounds';

export interface ExerciseDef {
  id: ExerciseId;
  category: 'knee_lower' | 'core_breath' | 'upper_posture' | 'conditioning';
  unit: ExerciseUnit;
  met: number;
  kneeStress: boolean;
  kneePainStress?: boolean;
  ankleStress?: boolean;
  anklePainStress?: boolean;
  isCustom?: boolean;
  assignedRoles?: DayRole[];
  defaultSets: [number, number, number]; // Lv1, Lv2, Lv3
  defaultAmount: [number, number, number]; // seconds, reps, or rounds
  roundWorkSec?: number; // for interval exercises
  roundRestSec?: number; // for interval exercises
  alternatingCues?: {
    ka: [string, string];
    en: [string, string];
    switchEverySec: number;
  };
  name: { ka: string; en: string };
  shortTarget: { ka: string; en: string };
  breathingCue: { ka: string; en: string };
  steps: { ka: string[]; en: string[] };
}

export interface ExerciseOverride {
  sets: number;
  amount: number;
}

export interface WalkLog {
  steps: number;
  km: number;
  minutes: number;
}

export type BuiltInFoodCategory = 'staples' | 'georgian' | 'treats' | 'custom';
export type FoodCategory = string;
export type FoodUnit = 'g' | 'ml' | 'pc';

export interface CustomFoodCategory {
  id: string;
  name: string;
}

export interface FoodItem {
  id: string;
  category: FoodCategory;
  nameKa: string;
  nameEn: string;
  servingLabelKa?: string;
  servingLabelEn?: string;
  servingAmount: number;
  unit: FoodUnit;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  isCustom?: boolean;
  askPortionOnAdd?: boolean;
}

export interface FoodComboItem {
  foodId?: string;
  name: string;
  amount: number;
  unit: FoodUnit;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodCombo {
  id: string;
  name: string;
  items: FoodComboItem[];
}

export interface FoodLogEntry {
  id: string;
  foodId?: string;
  name: string;
  amount: number;
  unit: FoodUnit;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  loggedAt: number;
}

export interface DayLog {
  dateIso: string; // YYYY-MM-DD
  boxingDone: boolean;
  boxingMinutes: number;
  preWarmupDone: boolean;
  completedExercises: ExerciseId[];
  exerciseOverrides: Partial<Record<ExerciseId, ExerciseOverride>>;
  addedExercises?: ExerciseId[];
  removedExercises?: ExerciseId[];
  walk: WalkLog;
  waterMl: number;
  foodEntries: FoodLogEntry[];
  isEvenDay: boolean;
  kneeStatus?: JointStatus;
  kneeSide?: JointSide;
  ankleStatus?: JointStatus;
  ankleSide?: JointSide;
  cardioStatus?: CardioStatus;
  sleepBy2330: boolean;
  noLateSnacks: boolean;
  cravingsDefeated: number;
}

export interface WeekCycle {
  weekStartIso: string; // Monday YYYY-MM-DD
  presetUsed: SchedulePreset;
  boxingDays: number[]; // 0=Mon .. 6=Sun
  dayRoles: DayRole[]; // length 7, index 0..6 (can be swapped via Swap Days)
  days: Record<string, DayLog>; // keyed by YYYY-MM-DD
}

export interface WeightEntry {
  id: string;
  dateIso: string; // YYYY-MM-DD
  weightKg: number;
}

export interface AppSettings {
  lang: Lang;
  theme: ThemePreference;
  heightCm: number;
  preset: SchedulePreset;
  boxingDays: number[]; // 0=Mon .. 6=Sun
  defaultBoxingMinutes: number;
  progressionLevel: ProgressionLevel;
  dismissedProgressionWeek: string | null;
  showSnackEquivalents: boolean;
  timerSoundEnabled: boolean;
  nightReminderEnabled: boolean;
  nightReminderTime: string; // HH:MM default 22:30
  weighInReminderEnabled: boolean;
  weighInReminderTime: string; // HH:MM default 08:30
  hydrationReminderEnabled: boolean;
  hydrationReminderTime: string; // HH:MM default 15:00
  calorieTarget: number; // default 2100 kcal daily ceiling
  proteinFloor: number; // default 160 g daily floor
  baselineKcal: number; // default 2100 kcal resting/baseline reference at 97 kg
  adaptBaselineToWeight: boolean; // adapt baseline as weight changes
  goalWeightKg: number; // default 75 kg
}

export interface AppState {
  version: 1;
  settings: AppSettings;
  weightLog: WeightEntry[];
  weeks: Record<string, WeekCycle>; // keyed by Monday YYYY-MM-DD
  customFoods: FoodItem[];
  hiddenBuiltInFoodIds: string[];
  customFoodCategories: CustomFoodCategory[];
  savedCombos: FoodCombo[];
  customExercises: ExerciseDef[];
}

export interface TimerStage {
  label: string;
  cue: string;
  durationSec: number;
  phase: 'work' | 'rest' | 'stage';
}

export interface ActiveTimerConfig {
  title: string;
  subtitle?: string;
  stages: TimerStage[];
  onCompleteAction?: 'preWarmup' | 'cravingWait' | 'exercise';
  exerciseId?: ExerciseId;
  targetWeekStartIso?: string;
  targetDateIso?: string;
}
