import { getExerciseDef } from '../data/exercises';
import {
  AppSettings,
  AppState,
  DayLog,
  DayRole,
  ExerciseDef,
  ExerciseId,
  JointSide,
  JointStatus,
  ProgressionLevel,
  WeekCycle,
  WeightEntry,
} from '../types';
import { addDaysIso, diffDaysIso, getDayIndexMon0, getTodayIso, parseIsoDate } from './dates';

export interface EffectiveWeightResult {
  weightKg: number;
  dateIso: string;
  isCarriedForward: boolean;
}

/**
 * Returns the latest logged weight on or before targetDateIso.
 * If none exists on or before targetDateIso, falls back to earliest logged weight or 97.0 kg.
 */
export function getEffectiveWeight(
  weightLog: WeightEntry[],
  targetDateIso: string,
  fallbackKg = 97.0
): EffectiveWeightResult {
  if (weightLog.length === 0) {
    return { weightKg: fallbackKg, dateIso: targetDateIso, isCarriedForward: false };
  }
  const sorted = [...weightLog].sort((a, b) => a.dateIso.localeCompare(b.dateIso));
  let chosen: WeightEntry | null = null;
  for (const entry of sorted) {
    if (entry.dateIso <= targetDateIso) {
      chosen = entry;
    }
  }
  if (!chosen) {
    chosen = sorted[0];
  }
  return {
    weightKg: chosen.weightKg,
    dateIso: chosen.dateIso,
    isCarriedForward: chosen.dateIso < targetDateIso,
  };
}

export type BmiCategoryKey = 'underweight' | 'normal' | 'overweight' | 'obese1' | 'obese2';

export interface BmiSummary {
  bmi: number;
  category: BmiCategoryKey;
  gaugePercent: number; // 0..100 for bar spanning BMI 16..38
  nextMilestoneKg: number | null;
  nextMilestoneBmi: number | null;
  kgToMilestone: number;
}

export function computeBmi(weightKg: number, heightCm: number): BmiSummary {
  const hM = Math.max(1.2, heightCm / 100);
  const bmi = weightKg / (hM * hM);

  let category: BmiCategoryKey = 'normal';
  if (bmi < 18.5) category = 'underweight';
  else if (bmi < 25) category = 'normal';
  else if (bmi < 30) category = 'overweight';
  else if (bmi < 35) category = 'obese1';
  else category = 'obese2';

  const gaugePercent = Math.min(100, Math.max(0, ((bmi - 16) / (38 - 16)) * 100));

  // Meaningful next weight milestone
  const bmi30Kg = Math.floor(29.9 * hM * hM * 10) / 10;
  const bmi25Kg = Math.floor(24.9 * hM * hM * 10) / 10;

  let nextMilestoneKg: number | null = null;
  let nextMilestoneBmi: number | null = null;

  if (bmi >= 30) {
    nextMilestoneKg = bmi30Kg;
    nextMilestoneBmi = 29.9;
  } else if (bmi >= 25) {
    // Give 5 kg stepping stones if far from normal BMI
    const nextFive = Math.floor((weightKg - 0.1) / 5) * 5;
    if (nextFive > bmi25Kg + 1) {
      nextMilestoneKg = nextFive;
      nextMilestoneBmi = Number((nextFive / (hM * hM)).toFixed(1));
    } else {
      nextMilestoneKg = bmi25Kg;
      nextMilestoneBmi = 24.9;
    }
  }

  const kgToMilestone =
    nextMilestoneKg !== null ? Math.max(0, Number((weightKg - nextMilestoneKg).toFixed(1))) : 0;

  return {
    bmi: Number(bmi.toFixed(1)),
    category,
    gaugePercent,
    nextMilestoneKg,
    nextMilestoneBmi,
    kgToMilestone,
  };
}

/** Calibrated brisk walking stride: ~0.44 * heightM (at 177 cm -> 0.779m; 30,444 steps = 23.7 km) */
export function getStrideMeters(heightCm: number): number {
  return Math.max(0.55, (heightCm / 100) * 0.44);
}

const WALK_SPEED_KMH = 5.5;

export function stepsToKm(steps: number, heightCm: number): number {
  return Number(((Math.max(0, steps) * getStrideMeters(heightCm)) / 1000).toFixed(2));
}

export function kmToSteps(km: number, heightCm: number): number {
  return Math.round((Math.max(0, km) * 1000) / getStrideMeters(heightCm));
}

export function kmToWalkMinutes(km: number): number {
  return Math.round((Math.max(0, km) / WALK_SPEED_KMH) * 60);
}

export function walkMinutesToKm(minutes: number): number {
  return Number(((Math.max(0, minutes) / 60) * WALK_SPEED_KMH).toFixed(2));
}

/** Net active kcal = (MET - 1.0) * weightKg * hours -> realistic active burn matching pedometers */
export function calcBoxingKcal(minutes: number, weightKg: number): number {
  if (minutes <= 0) return 0;
  const netMet = 6.8; // 7.8 gross MET high-output bag/pad & strength mix minus 1.0 rest
  return Math.round(netMet * weightKg * (minutes / 60));
}

export function calcWalkKcal(km: number, weightKg: number): number {
  if (km <= 0) return 0;
  const hours = km / WALK_SPEED_KMH;
  const netMet = 2.3; // 3.3 brisk walk MET minus 1.0 rest -> ~920-960 kcal for 23.78 km at 97 kg
  return Math.round(netMet * weightKg * hours);
}

export function getExercisePlanValues(
  id: ExerciseId,
  level: ProgressionLevel,
  dayLog?: DayLog,
  customExercises: ExerciseDef[] = []
): { sets: number; amount: number } {
  const def = getExerciseDef(id, customExercises);
  const idx = level - 1;
  const override = dayLog?.exerciseOverrides?.[id];
  if (!def) {
    return {
      sets: override ? override.sets : 3,
      amount: override ? override.amount : 10,
    };
  }
  return {
    sets: override ? override.sets : def.defaultSets[idx],
    amount: override ? override.amount : def.defaultAmount[idx],
  };
}

export function calcExerciseKcal(
  id: ExerciseId,
  sets: number,
  amount: number,
  weightKg: number,
  customExercises: ExerciseDef[] = []
): number {
  const def = getExerciseDef(id, customExercises);
  if (!def) return 0;
  let activeMinutes = 0;

  if (def.unit === 'seconds') {
    activeMinutes = (sets * amount) / 60;
  } else if (def.unit === 'rounds') {
    const workSec = def.roundWorkSec ?? 180;
    activeMinutes = (sets * amount * workSec) / 60;
  } else if (def.unit === 'reps_per_side') {
    activeMinutes = (sets * amount * 2 * 3.5) / 60;
  } else {
    activeMinutes = (sets * amount * 3.2) / 60;
  }

  const netMet = Math.max(0.8, def.met - 1.0);
  return Math.round(netMet * weightKg * (activeMinutes / 60));
}

export function calcDayBurn(
  dayLog: DayLog | undefined,
  weightKg: number,
  level: ProgressionLevel,
  customExercises: ExerciseDef[] = []
): { boxing: number; home: number; walk: number; total: number } {
  if (!dayLog) return { boxing: 0, home: 0, walk: 0, total: 0 };

  const boxing = dayLog.boxingDone ? calcBoxingKcal(dayLog.boxingMinutes, weightKg) : 0;
  const walk = calcWalkKcal(dayLog.walk.km, weightKg);

  let home = 0;
  for (const exId of dayLog.completedExercises) {
    if (getExerciseDef(exId, customExercises)) {
      const { sets, amount } = getExercisePlanValues(exId, level, dayLog, customExercises);
      home += calcExerciseKcal(exId, sets, amount, weightKg, customExercises);
    }
  }
  if (dayLog.preWarmupDone) {
    home += Math.round(2.5 * weightKg * (5 / 60));
  }

  return {
    boxing,
    home,
    walk,
    total: boxing + home + walk,
  };
}

export function calcWeekSummary(
  week: WeekCycle,
  weightLog: WeightEntry[],
  level: ProgressionLevel,
  customExercises: ExerciseDef[] = []
): {
  boxingKcal: number;
  homeKcal: number;
  walkKcal: number;
  totalKcal: number;
  sessionsDone: number;
  effectiveWeight: EffectiveWeightResult;
  hasKneeTight: boolean;
  hasJointIssue: boolean;
} {
  const weekEndIso = addDaysIso(week.weekStartIso, 6);
  const effectiveWeight = getEffectiveWeight(weightLog, weekEndIso);

  let boxingKcal = 0;
  let homeKcal = 0;
  let walkKcal = 0;
  let sessionsDone = 0;
  let hasKneeTight = false;
  let hasJointIssue = false;

  for (const dayLog of Object.values(week.days)) {
    const b = calcDayBurn(dayLog, effectiveWeight.weightKg, level, customExercises);
    boxingKcal += b.boxing;
    homeKcal += b.home;
    walkKcal += b.walk;

    if (dayLog.boxingDone || dayLog.completedExercises.length >= 2) {
      sessionsDone += 1;
    }
    if (dayLog.kneeStatus === 'tight' || dayLog.kneeStatus === 'painful') {
      hasKneeTight = true;
      hasJointIssue = true;
    }
    if (dayLog.ankleStatus === 'tight' || dayLog.ankleStatus === 'painful') {
      hasJointIssue = true;
    }
  }

  return {
    boxingKcal,
    homeKcal,
    walkKcal,
    totalKcal: boxingKcal + homeKcal + walkKcal,
    sessionsDone,
    effectiveWeight,
    hasKneeTight,
    hasJointIssue,
  };
}

export function calcSnackEquivalents(kcal: number): {
  cookiePacks: number;
  chocolateBars: number;
} {
  return {
    cookiePacks: Number((kcal / 700).toFixed(1)),
    chocolateBars: Number((kcal / 570).toFixed(1)),
  };
}


export interface HydrationTarget {
  baseMl: number;
  workoutMl: number;
  walkMl: number;
  totalMl: number;
  workoutSource: 'boxing' | 'home' | 'none';
}

function roundTo50(n: number): number {
  return Math.round(n / 50) * 50;
}

/**
 * Adaptive daily hydration target (mL):
 * - Base: 33 mL / kg effective weight (adapts down as user loses weight)
 * - Boxing day (or logged boxing): +15 mL / min of boxing (e.g. 45 min -> +700 mL)
 * - Home durability day: +350 mL (full) or +250 mL (lite)
 * - Walking: +55 mL per km walked (capped at +2000 mL)
 */
export function calcHydrationTarget(
  weightKg: number,
  role: DayRole,
  dayLog: DayLog | undefined,
  defaultBoxingMinutes = 45
): HydrationTarget {
  const baseMl = Math.max(1800, roundTo50(weightKg * 33));

  let workoutMl = 0;
  let workoutSource: 'boxing' | 'home' | 'none' = 'none';

  if (role === 'boxing' || dayLog?.boxingDone) {
    const mins = dayLog?.boxingMinutes ?? defaultBoxingMinutes;
    workoutMl = roundTo50(mins * 15);
    workoutSource = 'boxing';
  } else if (role === 'home_a' || role === 'home_b' || role === 'home_c') {
    workoutMl = 350;
    workoutSource = 'home';
  } else if (role === 'home_lite_a' || role === 'home_lite_b') {
    workoutMl = 250;
    workoutSource = 'home';
  } else if ((dayLog?.completedExercises?.length ?? 0) >= 2) {
    workoutMl = 200;
    workoutSource = 'home';
  }

  const km = dayLog?.walk?.km ?? 0;
  const walkMl = km > 0 ? Math.min(2000, roundTo50(km * 55)) : 0;

  return {
    baseMl,
    workoutMl,
    walkMl,
    totalMl: baseMl + workoutMl + walkMl,
    workoutSource,
  };
}

export function formatLiters(ml: number): string {
  return (Math.max(0, ml) / 1000).toFixed(2).replace(/0$/, '');
}

export function calcWeekHydrationStats(
  week: WeekCycle,
  weightLog: WeightEntry[],
  defaultBoxingMinutes: number
): { avgLoggedMl: number; daysTargetHit: number; daysLogged: number } {
  const weekEndIso = addDaysIso(week.weekStartIso, 6);
  const effKg = getEffectiveWeight(weightLog, weekEndIso).weightKg;

  let totalLogged = 0;
  let daysLogged = 0;
  let daysTargetHit = 0;

  for (let i = 0; i < 7; i++) {
    const dateIso = addDaysIso(week.weekStartIso, i);
    const log = week.days[dateIso];
    const waterMl = log?.waterMl ?? 0;
    if (waterMl > 0) {
      totalLogged += waterMl;
      daysLogged += 1;
    }
    const role = week.dayRoles[i] ?? 'rest';
    const target = calcHydrationTarget(effKg, role, log, defaultBoxingMinutes);
    if (waterMl >= target.totalMl) {
      daysTargetHit += 1;
    }
  }

  return {
    avgLoggedMl: daysLogged > 0 ? Math.round(totalLogged / daysLogged) : 0,
    daysTargetHit,
    daysLogged,
  };
}


export function calcEffectiveBaselineKcal(
  weightKg: number,
  settings: Pick<AppSettings, 'baselineKcal' | 'adaptBaselineToWeight'>
): number {
  if (!settings.adaptBaselineToWeight) return settings.baselineKcal;
  // Anchored at 97 kg = settings.baselineKcal (default 2100 kcal); scales ~12 kcal per kg change
  return Math.max(1450, Math.round(settings.baselineKcal + (weightKg - 97) * 12));
}

export interface DayNutritionSummary {
  intakeKcal: number;
  protein: number;
  carbs: number;
  fat: number;
  baselineKcal: number;
  activeKcal: number;
  estimatedTdee: number;
  isTracked: boolean;
  isEven: boolean;
  deficitKcal: number;
  proteinRemaining: number;
  kcalRemaining: number;
  proteinHit: boolean;
  underFuelRisk: boolean;
}

export function calcDayNutrition(
  dayLog: DayLog | undefined,
  weightKg: number,
  level: ProgressionLevel,
  settings: Pick<
    AppSettings,
    'calorieTarget' | 'proteinFloor' | 'baselineKcal' | 'adaptBaselineToWeight'
  >,
  customExercises: ExerciseDef[] = []
): DayNutritionSummary {
  const entries = dayLog?.foodEntries ?? [];
  let intakeKcal = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;

  for (const e of entries) {
    intakeKcal += e.kcal;
    protein += e.protein;
    carbs += e.carbs;
    fat += e.fat;
  }

  intakeKcal = Math.round(intakeKcal);
  protein = Number(protein.toFixed(1));
  carbs = Number(carbs.toFixed(1));
  fat = Number(fat.toFixed(1));

  const baselineKcal = calcEffectiveBaselineKcal(weightKg, settings);
  const activeKcal = calcDayBurn(dayLog, weightKg, level, customExercises).total;
  const estimatedTdee = baselineKcal + activeKcal;

  const isEven = Boolean(dayLog?.isEvenDay) || entries.length === 0;
  const isTracked = !isEven && entries.length > 0;
  const deficitKcal = isTracked ? estimatedTdee - intakeKcal : 0;

  const highOutputDay = Boolean(
    dayLog && (dayLog.boxingDone || dayLog.walk.steps >= 18000 || activeKcal >= 650)
  );
  const underFuelRisk = isTracked && highOutputDay && deficitKcal >= 1150;

  return {
    intakeKcal,
    protein,
    carbs,
    fat,
    baselineKcal,
    activeKcal,
    estimatedTdee,
    isTracked,
    isEven,
    deficitKcal,
    proteinRemaining: Math.max(0, Number((settings.proteinFloor - protein).toFixed(1))),
    kcalRemaining: settings.calorieTarget - intakeKcal,
    proteinHit: isTracked && protein >= settings.proteinFloor,
    underFuelRisk,
  };
}

export interface WeekNutritionSummary {
  loggedDays: number;
  evenDays: number;
  proteinFloorHits: number;
  avgIntakeKcal: number;
  avgProtein: number;
  rollingDeficitKcal: number;
  estimatedFatDeltaKg: number;
}

export function calcWeekNutritionSummary(
  week: WeekCycle,
  weightLog: WeightEntry[],
  level: ProgressionLevel,
  settings: Pick<
    AppSettings,
    'calorieTarget' | 'proteinFloor' | 'baselineKcal' | 'adaptBaselineToWeight'
  >,
  customExercises: ExerciseDef[] = []
): WeekNutritionSummary {
  const weekEndIso = addDaysIso(week.weekStartIso, 6);
  const effKg = getEffectiveWeight(weightLog, weekEndIso).weightKg;

  let loggedDays = 0;
  let evenDays = 0;
  let proteinFloorHits = 0;
  let sumIntake = 0;
  let sumProtein = 0;
  let rollingDeficitKcal = 0;

  for (let i = 0; i < 7; i++) {
    const dateIso = addDaysIso(week.weekStartIso, i);
    const log = week.days[dateIso];
    const n = calcDayNutrition(log, effKg, level, settings, customExercises);
    if (n.isTracked) {
      loggedDays += 1;
      sumIntake += n.intakeKcal;
      sumProtein += n.protein;
      rollingDeficitKcal += n.deficitKcal;
      if (n.proteinHit) proteinFloorHits += 1;
    } else if (log?.isEvenDay) {
      evenDays += 1;
    }
  }

  return {
    loggedDays,
    evenDays,
    proteinFloorHits,
    avgIntakeKcal: loggedDays > 0 ? Math.round(sumIntake / loggedDays) : 0,
    avgProtein: loggedDays > 0 ? Math.round(sumProtein / loggedDays) : 0,
    rollingDeficitKcal,
    estimatedFatDeltaKg: Number((rollingDeficitKcal / 7700).toFixed(2)),
  };
}

export function calcHabitStats(state: AppState): {
  sleepStreak: number;
  noSnackStreak: number;
  hydrationStreak: number;
  proteinStreak: number;
  totalCravingsDefeated: number;
} {
  const allDays: Record<string, { log: DayLog; role: DayRole }> = {};
  let totalCravingsDefeated = 0;

  for (const wk of Object.values(state.weeks)) {
    for (const [iso, log] of Object.entries(wk.days)) {
      const idx = getDayIndexMon0(parseIsoDate(iso));
      allDays[iso] = { log, role: wk.dayRoles[idx] ?? 'rest' };
      totalCravingsDefeated += log.cravingsDefeated || 0;
    }
  }

  const today = getTodayIso();
  const countStreak = (field: 'sleepBy2330' | 'noLateSnacks'): number => {
    let streak = 0;
    let cursor = allDays[today]?.log?.[field] ? today : addDaysIso(today, -1);
    while (allDays[cursor]?.log?.[field]) {
      streak += 1;
      cursor = addDaysIso(cursor, -1);
      if (streak > 365) break;
    }
    return streak;
  };

  const isHydrationHit = (iso: string): boolean => {
    const entry = allDays[iso];
    if (!entry || (entry.log.waterMl ?? 0) <= 0) return false;
    const effKg = getEffectiveWeight(state.weightLog, iso).weightKg;
    const target = calcHydrationTarget(
      effKg,
      entry.role,
      entry.log,
      state.settings.defaultBoxingMinutes
    );
    return (entry.log.waterMl ?? 0) >= target.totalMl;
  };

  let hydrationStreak = 0;
  let hCursor = isHydrationHit(today) ? today : addDaysIso(today, -1);
  while (isHydrationHit(hCursor)) {
    hydrationStreak += 1;
    hCursor = addDaysIso(hCursor, -1);
    if (hydrationStreak > 365) break;
  }

  const isProteinHit = (iso: string): boolean => {
    const entry = allDays[iso];
    if (!entry || entry.log.isEvenDay || !entry.log.foodEntries?.length) return false;
    const protein = entry.log.foodEntries.reduce((sum, e) => sum + e.protein, 0);
    return protein >= state.settings.proteinFloor;
  };

  let proteinStreak = 0;
  let pCursor = isProteinHit(today) ? today : addDaysIso(today, -1);
  while (isProteinHit(pCursor)) {
    proteinStreak += 1;
    pCursor = addDaysIso(pCursor, -1);
    if (proteinStreak > 365) break;
  }

  return {
    sleepStreak: countStreak('sleepBy2330'),
    noSnackStreak: countStreak('noLateSnacks'),
    hydrationStreak,
    proteinStreak,
    totalCravingsDefeated,
  };
}

export interface ActiveJointReadiness {
  knee: JointStatus;
  ankle: JointStatus;
  kneeSide?: JointSide;
  ankleSide?: JointSide;
}

/**
 * Determines active knee & ankle status on referenceIso by checking the most recent
 * logged joint status within the lookback window (5 days for tight, 7 days for painful).
 * Logging 'good' on a newer day immediately clears any earlier tight/painful flag.
 */
export function getActiveJointReadiness(
  state: AppState,
  referenceIso: string
): ActiveJointReadiness {
  const recentLogs: { iso: string; diff: number; log: DayLog }[] = [];

  for (const wk of Object.values(state.weeks)) {
    for (const [iso, log] of Object.entries(wk.days)) {
      const diff = diffDaysIso(iso, referenceIso);
      if (diff >= 0 && diff <= 7) {
        recentLogs.push({ iso, diff, log });
      }
    }
  }

  recentLogs.sort((a, b) => b.iso.localeCompare(a.iso));

  let knee: JointStatus = 'good';
  let kneeSide: JointSide | undefined;
  for (const item of recentLogs) {
    if (item.log.kneeStatus) {
      if (item.log.kneeStatus === 'good') {
        knee = 'good';
      } else if (item.log.kneeStatus === 'painful' && item.diff <= 7) {
        knee = 'painful';
        kneeSide = item.log.kneeSide;
      } else if (item.log.kneeStatus === 'tight' && item.diff <= 5) {
        knee = 'tight';
        kneeSide = item.log.kneeSide;
      }
      break;
    }
  }

  let ankle: JointStatus = 'good';
  let ankleSide: JointSide | undefined;
  for (const item of recentLogs) {
    if (item.log.ankleStatus) {
      if (item.log.ankleStatus === 'good') {
        ankle = 'good';
      } else if (item.log.ankleStatus === 'painful' && item.diff <= 7) {
        ankle = 'painful';
        ankleSide = item.log.ankleSide;
      } else if (item.log.ankleStatus === 'tight' && item.diff <= 5) {
        ankle = 'tight';
        ankleSide = item.log.ankleSide;
      }
      break;
    }
  }

  return { knee, ankle, kneeSide, ankleSide };
}

/**
 * Offers a gentle 1-tap auto-progression nudge when the user has 2 consecutive
 * completed green weeks (>= 3 sessions, zero knee/ankle issues) and level < 3.
 */
export function isProgressionNudgeEligible(
  state: AppState,
  currentWeekStartIso: string
): boolean {
  if (state.settings.progressionLevel >= 3) return false;
  if (state.settings.dismissedProgressionWeek === currentWeekStartIso) return false;

  const prev1 = addDaysIso(currentWeekStartIso, -7);
  const prev2 = addDaysIso(currentWeekStartIso, -14);
  const w1 = state.weeks[prev1];
  const w2 = state.weeks[prev2];
  if (!w1 || !w2) return false;

  const s1 = calcWeekSummary(
    w1,
    state.weightLog,
    state.settings.progressionLevel,
    state.customExercises
  );
  const s2 = calcWeekSummary(
    w2,
    state.weightLog,
    state.settings.progressionLevel,
    state.customExercises
  );

  return s1.sessionsDone >= 3 && !s1.hasJointIssue && s2.sessionsDone >= 3 && !s2.hasJointIssue;
}
