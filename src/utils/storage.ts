import { AppState, CustomFoodCategory, DayLog, ExerciseDef, FoodCombo, WeekCycle } from '../types';
import { getMondayIso, getTodayIso } from './dates';
import { buildWeekRoles } from './schedule';

const STORAGE_KEY = 'box_durability_state_v1';

export function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function createEmptyDayLog(dateIso: string, defaultBoxingMinutes: number): DayLog {
  return {
    dateIso,
    boxingDone: false,
    boxingMinutes: defaultBoxingMinutes,
    preWarmupDone: false,
    completedExercises: [],
    exerciseOverrides: {},
    walk: { steps: 0, km: 0, minutes: 0 },
    waterMl: 0,
    foodEntries: [],
    isEvenDay: false,
    sleepBy2330: false,
    noLateSnacks: false,
    cravingsDefeated: 0,
  };
}

export function createWeekCycle(
  weekStartIso: string,
  state: Pick<AppState, 'settings'>
): WeekCycle {
  const { preset, boxingDays } = state.settings;
  return {
    weekStartIso,
    presetUsed: preset,
    boxingDays: [...boxingDays],
    dayRoles: buildWeekRoles(preset, boxingDays),
    days: {},
  };
}

export function ensureCurrentWeek(state: AppState): AppState {
  const monday = getMondayIso(new Date());
  if (state.weeks[monday]) return state;
  return {
    ...state,
    weeks: {
      ...state.weeks,
      [monday]: createWeekCycle(monday, state),
    },
  };
}

export function getDefaultState(): AppState {
  const today = getTodayIso();
  const monday = getMondayIso(new Date());
  const settings: AppState['settings'] = {
    lang: 'ka',
    theme: 'dark',
    heightCm: 177,
    preset: 'uni_2day',
    boxingDays: [1, 3], // Tue & Thu
    defaultBoxingMinutes: 45,
    progressionLevel: 1,
    dismissedProgressionWeek: null,
    showSnackEquivalents: true,
    timerSoundEnabled: true,
    nightReminderEnabled: true,
    nightReminderTime: '22:30',
    weighInReminderEnabled: true,
    weighInReminderTime: '08:30',
    hydrationReminderEnabled: true,
    hydrationReminderTime: '15:00',
    calorieTarget: 2100,
    proteinFloor: 160,
    baselineKcal: 2100,
    adaptBaselineToWeight: true,
    goalWeightKg: 75.0,
  };

  return {
    version: 1,
    settings,
    weightLog: [
      {
        id: createId('wt'),
        dateIso: today,
        weightKg: 97.0,
      },
    ],
    weeks: {
      [monday]: createWeekCycle(monday, { settings }),
    },
    customFoods: [],
    hiddenBuiltInFoodIds: [],
    customFoodCategories: [],
    savedCombos: [],
    customExercises: [],
  };
}

function normalizeCategories(raw: unknown): CustomFoodCategory[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: CustomFoodCategory[] = [];
  for (const item of raw) {
    if (
      item &&
      typeof item === 'object' &&
      typeof (item as CustomFoodCategory).id === 'string' &&
      typeof (item as CustomFoodCategory).name === 'string'
    ) {
      const id = (item as CustomFoodCategory).id.trim();
      const name = (item as CustomFoodCategory).name.trim();
      if (id && name && !seen.has(id)) {
        seen.add(id);
        out.push({ id, name });
      }
    }
  }
  return out;
}

function normalizeCombos(raw: unknown): FoodCombo[] {
  if (!Array.isArray(raw)) return [];
  const out: FoodCombo[] = [];
  for (const item of raw) {
    if (
      item &&
      typeof item === 'object' &&
      typeof (item as FoodCombo).id === 'string' &&
      typeof (item as FoodCombo).name === 'string' &&
      Array.isArray((item as FoodCombo).items)
    ) {
      const name = (item as FoodCombo).name.trim();
      const items = (item as FoodCombo).items.filter(
        (it) => it && typeof it.name === 'string' && typeof it.kcal === 'number'
      );
      if (name && items.length > 0) {
        out.push({ id: (item as FoodCombo).id, name, items });
      }
    }
  }
  return out;
}

function normalizeCustomExercises(raw: unknown): ExerciseDef[] {
  if (!Array.isArray(raw)) return [];
  const out: ExerciseDef[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (
      item &&
      typeof item === 'object' &&
      typeof (item as ExerciseDef).id === 'string' &&
      (item as ExerciseDef).name &&
      typeof (item as ExerciseDef).unit === 'string'
    ) {
      const ex = item as ExerciseDef;
      if (!seen.has(ex.id)) {
        seen.add(ex.id);
        out.push({
          ...ex,
          isCustom: true,
          met: typeof ex.met === 'number' && ex.met > 0 ? ex.met : 4.0,
          defaultSets: Array.isArray(ex.defaultSets) && ex.defaultSets.length === 3
            ? ex.defaultSets
            : [3, 3, 3],
          defaultAmount: Array.isArray(ex.defaultAmount) && ex.defaultAmount.length === 3
            ? ex.defaultAmount
            : [10, 10, 10],
          assignedRoles: Array.isArray(ex.assignedRoles) ? ex.assignedRoles : [],
        });
      }
    }
  }
  return out;
}

function normalizeWeeks(weeks: Record<string, WeekCycle>): Record<string, WeekCycle> {
  const out: Record<string, WeekCycle> = {};
  for (const [k, wk] of Object.entries(weeks)) {
    const normalizedDays: Record<string, DayLog> = {};
    for (const [dKey, dLog] of Object.entries(wk.days || {})) {
      normalizedDays[dKey] = {
        ...dLog,
        waterMl: typeof dLog.waterMl === 'number' && dLog.waterMl >= 0 ? dLog.waterMl : 0,
        foodEntries: Array.isArray(dLog.foodEntries) ? dLog.foodEntries : [],
        isEvenDay: Boolean(dLog.isEvenDay),
        addedExercises: Array.isArray(dLog.addedExercises) ? dLog.addedExercises : [],
        removedExercises: Array.isArray(dLog.removedExercises) ? dLog.removedExercises : [],
      };
    }
    out[k] = { ...wk, days: normalizedDays };
  }
  return out;
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const defaults = getDefaultState();

    const merged: AppState = {
      version: 1,
      settings: {
        ...defaults.settings,
        ...(parsed.settings || {}),
        lang: parsed.settings?.lang === 'en' ? 'en' : 'ka',
        theme:
          parsed.settings?.theme === 'light' || parsed.settings?.theme === 'auto'
            ? parsed.settings.theme
            : 'dark',
        heightCm:
          typeof parsed.settings?.heightCm === 'number' && parsed.settings.heightCm >= 120
            ? parsed.settings.heightCm
            : 177,
        defaultBoxingMinutes:
          typeof parsed.settings?.defaultBoxingMinutes === 'number' &&
          parsed.settings.defaultBoxingMinutes >= 15
            ? parsed.settings.defaultBoxingMinutes
            : 45,
        progressionLevel:
          parsed.settings?.progressionLevel === 2 || parsed.settings?.progressionLevel === 3
            ? parsed.settings.progressionLevel
            : 1,
        boxingDays: Array.isArray(parsed.settings?.boxingDays)
          ? parsed.settings.boxingDays
          : defaults.settings.boxingDays,
      },
      weightLog:
        Array.isArray(parsed.weightLog) && parsed.weightLog.length > 0
          ? parsed.weightLog
          : defaults.weightLog,
      weeks:
        parsed.weeks && typeof parsed.weeks === 'object'
          ? normalizeWeeks(parsed.weeks)
          : defaults.weeks,
      customFoods: Array.isArray(parsed.customFoods) ? parsed.customFoods : [],
      hiddenBuiltInFoodIds: Array.isArray(parsed.hiddenBuiltInFoodIds)
        ? parsed.hiddenBuiltInFoodIds
        : [],
      customFoodCategories: normalizeCategories(parsed.customFoodCategories),
      savedCombos: normalizeCombos(parsed.savedCombos),
      customExercises: normalizeCustomExercises(parsed.customExercises),
    };

    return ensureCurrentWeek(merged);
  } catch {
    return getDefaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save state:', err);
  }
}

export function validateImportedState(rawJson: string): AppState | null {
  try {
    const parsed = JSON.parse(rawJson) as Partial<AppState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.settings || !parsed.weeks) {
      return null;
    }
    const defaults = getDefaultState();
    const merged: AppState = {
      version: 1,
      settings: {
        ...defaults.settings,
        ...parsed.settings,
      },
      weightLog: Array.isArray(parsed.weightLog) ? parsed.weightLog : defaults.weightLog,
      weeks:
        typeof parsed.weeks === 'object'
          ? normalizeWeeks(parsed.weeks)
          : defaults.weeks,
      customFoods: Array.isArray(parsed.customFoods) ? parsed.customFoods : [],
      hiddenBuiltInFoodIds: Array.isArray(parsed.hiddenBuiltInFoodIds)
        ? parsed.hiddenBuiltInFoodIds
        : [],
      customFoodCategories: normalizeCategories(parsed.customFoodCategories),
      savedCombos: normalizeCombos(parsed.savedCombos),
      customExercises: normalizeCustomExercises(parsed.customExercises),
    };
    return ensureCurrentWeek(merged);
  } catch {
    return null;
  }
}
