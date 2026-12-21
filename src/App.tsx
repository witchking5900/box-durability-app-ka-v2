import React, { useCallback, useEffect, useState } from 'react';
import { Calendar, Moon, Scale, Settings, Utensils } from 'lucide-react';
import { BodyTab } from './components/BodyTab';
import { CravingSosModal } from './components/CravingSosModal';
import { FoodTab } from './components/FoodTab';
import { SettingsTab } from './components/SettingsTab';
import { TimerSheet } from './components/TimerSheet';
import { WeekTab } from './components/WeekTab';
import { BUILTIN_FOOD_ID_SET } from './data/foods';
import { T } from './i18n/translations';
import {
  ActiveTimerConfig,
  AppSettings,
  AppState,
  CustomFoodCategory,
  DayLog,
  ExerciseDef,
  FoodCombo,
  FoodItem,
  ProgressionLevel,
} from './types';
import { getMondayIso, getTodayIso } from './utils/dates';
import {
  requestNotificationPermission,
  syncAllNotifications,
} from './utils/notifications';
import { buildWeekRoles } from './utils/schedule';
import {
  createEmptyDayLog,
  createId,
  ensureCurrentWeek,
  loadState,
  saveState,
} from './utils/storage';

type TabKey = 'week' | 'food' | 'body' | 'settings';

export const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<TabKey>('week');
  const [scheduledCount, setScheduledCount] = useState<number>(0);
  const [activeTimer, setActiveTimer] = useState<ActiveTimerConfig | null>(null);
  const [sosOpen, setSosOpen] = useState(false);

  const lang = state.settings.lang;
  const t = T[lang];

  // Persist to localStorage
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply OLED Dark / Light / Auto theme & document lang/title
  useEffect(() => {
    const root = document.documentElement;
    root.lang = state.settings.lang;
    document.title = T[state.settings.lang].appTitle;
    if (state.settings.theme === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', state.settings.theme);
    }
  }, [state.settings.theme, state.settings.lang]);

  // Weekly Monday rollover check whenever app gains focus
  useEffect(() => {
    const checkRollover = () => {
      setState((prev) => ensureCurrentWeek(prev));
    };
    window.addEventListener('focus', checkRollover);
    document.addEventListener('visibilitychange', checkRollover);
    return () => {
      window.removeEventListener('focus', checkRollover);
      document.removeEventListener('visibilitychange', checkRollover);
    };
  }, []);

  // Notifications setup
  useEffect(() => {
    requestNotificationPermission(state.settings.lang).then(() => {
      syncAllNotifications(state).then(setScheduledCount);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resyncNotifications = useCallback(() => {
    syncAllNotifications(state).then(setScheduledCount);
  }, [state]);

  useEffect(() => {
    resyncNotifications();
  }, [resyncNotifications]);

  const handleUpdateDayLog = (
    weekStartIso: string,
    dateIso: string,
    updater: (prev: DayLog) => DayLog
  ) => {
    setState((prev) => {
      const wk = prev.weeks[weekStartIso];
      if (!wk) return prev;
      const existing =
        wk.days[dateIso] ?? createEmptyDayLog(dateIso, prev.settings.defaultBoxingMinutes);
      return {
        ...prev,
        weeks: {
          ...prev.weeks,
          [weekStartIso]: {
            ...wk,
            days: {
              ...wk.days,
              [dateIso]: updater(existing),
            },
          },
        },
      };
    });
  };

  const handleSwapWeekDays = (weekStartIso: string, idxA: number, idxB: number) => {
    setState((prev) => {
      const wk = prev.weeks[weekStartIso];
      if (!wk) return prev;
      const nextRoles = [...wk.dayRoles];
      const temp = nextRoles[idxA];
      nextRoles[idxA] = nextRoles[idxB];
      nextRoles[idxB] = temp;
      return {
        ...prev,
        weeks: {
          ...prev.weeks,
          [weekStartIso]: {
            ...wk,
            dayRoles: nextRoles,
          },
        },
      };
    });
  };

  const handleUpdateSettings = (patch: Partial<AppSettings>, rebuildCurrentWeek = false) => {
    setState((prev) => {
      const nextSettings: AppSettings = { ...prev.settings, ...patch };
      if (!rebuildCurrentWeek) {
        return { ...prev, settings: nextSettings };
      }
      const monday = getMondayIso(new Date());
      const existingWeek = prev.weeks[monday];
      if (!existingWeek) {
        return ensureCurrentWeek({ ...prev, settings: nextSettings });
      }
      return {
        ...prev,
        settings: nextSettings,
        weeks: {
          ...prev.weeks,
          [monday]: {
            ...existingWeek,
            presetUsed: nextSettings.preset,
            boxingDays: [...nextSettings.boxingDays],
            dayRoles: buildWeekRoles(nextSettings.preset, nextSettings.boxingDays),
          },
        },
      };
    });
  };

  const handleLogWeight = (weightKg: number, dateIso: string) => {
    setState((prev) => {
      const filtered = prev.weightLog.filter((w) => w.dateIso !== dateIso);
      return {
        ...prev,
        weightLog: [
          ...filtered,
          { id: createId('wt'), dateIso, weightKg },
        ].sort((a, b) => a.dateIso.localeCompare(b.dateIso)),
      };
    });
  };

  const handleDeleteWeight = (id: string) => {
    setState((prev) => {
      if (prev.weightLog.length <= 1) return prev;
      return {
        ...prev,
        weightLog: prev.weightLog.filter((w) => w.id !== id),
      };
    });
  };

  const handleLevelUp = () => {
    setState((prev) => {
      const nextLv = Math.min(3, prev.settings.progressionLevel + 1) as ProgressionLevel;
      return {
        ...prev,
        settings: {
          ...prev.settings,
          progressionLevel: nextLv,
          dismissedProgressionWeek: getMondayIso(new Date()),
        },
      };
    });
  };

  const handleDismissProgression = (weekStartIso: string) => {
    handleUpdateSettings({ dismissedProgressionWeek: weekStartIso });
  };

  const handleSaveCustomFood = (food: FoodItem) => {
    setState((prev) => {
      const rest = prev.customFoods.filter((f) => f.id !== food.id);
      return {
        ...prev,
        customFoods: [food, ...rest],
        hiddenBuiltInFoodIds: prev.hiddenBuiltInFoodIds.filter((id) => id !== food.id),
      };
    });
  };

  const handleDeleteFood = (foodId: string) => {
    setState((prev) => {
      const nextCustom = prev.customFoods.filter((f) => f.id !== foodId);
      const nextHidden = BUILTIN_FOOD_ID_SET.has(foodId)
        ? Array.from(new Set([...prev.hiddenBuiltInFoodIds, foodId]))
        : prev.hiddenBuiltInFoodIds;
      return {
        ...prev,
        customFoods: nextCustom,
        hiddenBuiltInFoodIds: nextHidden,
      };
    });
  };

  const handleResetBuiltInFood = (foodId: string) => {
    setState((prev) => ({
      ...prev,
      customFoods: prev.customFoods.filter((f) => f.id !== foodId),
      hiddenBuiltInFoodIds: prev.hiddenBuiltInFoodIds.filter((id) => id !== foodId),
    }));
  };

  const handleAddFoodCategory = (cat: CustomFoodCategory) => {
    setState((prev) => ({
      ...prev,
      customFoodCategories: [...prev.customFoodCategories, cat],
    }));
  };

  const handleRenameFoodCategory = (catId: string, name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      customFoodCategories: prev.customFoodCategories.map((c) =>
        c.id === catId ? { ...c, name: clean } : c
      ),
    }));
  };

  const handleDeleteFoodCategory = (catId: string) => {
    setState((prev) => ({
      ...prev,
      customFoodCategories: prev.customFoodCategories.filter((c) => c.id !== catId),
      customFoods: prev.customFoods.map((f) =>
        f.category === catId ? { ...f, category: 'custom' } : f
      ),
    }));
  };

  const handleSaveCombo = (combo: FoodCombo) => {
    setState((prev) => ({
      ...prev,
      savedCombos: [combo, ...prev.savedCombos.filter((c) => c.id !== combo.id)],
    }));
  };

  const handleDeleteCombo = (comboId: string) => {
    setState((prev) => ({
      ...prev,
      savedCombos: prev.savedCombos.filter((c) => c.id !== comboId),
    }));
  };

  const handleSaveCustomExercise = (ex: ExerciseDef) => {
    setState((prev) => ({
      ...prev,
      customExercises: [ex, ...prev.customExercises.filter((c) => c.id !== ex.id)],
    }));
  };

  const handleDeleteCustomExercise = (exId: string) => {
    setState((prev) => ({
      ...prev,
      customExercises: prev.customExercises.filter((c) => c.id !== exId),
    }));
  };

  const handleQuickLogSosWater = () => {
    const monday = getMondayIso(new Date());
    const today = getTodayIso();
    handleUpdateDayLog(monday, today, (prev) => ({
      ...prev,
      waterMl: Math.min(10000, (prev.waterMl ?? 0) + 250),
    }));
  };

  const handleCravingDefeated = () => {
    const monday = getMondayIso(new Date());
    const today = getTodayIso();
    handleUpdateDayLog(monday, today, (prev) => ({
      ...prev,
      noLateSnacks: true,
      cravingsDefeated: (prev.cravingsDefeated || 0) + 1,
    }));
  };

  const handleStartCravingWaitTimer = () => {
    setSosOpen(false);
    setActiveTimer({
      title: lang === 'ka' ? '15-წუთიანი პაუზა (SOS)' : '15-Min Craving Wait',
      subtitle: lang === 'ka' ? 'გაიხეხე კბილები ან დალიე ჩაი და დაელოდე' : 'Brush teeth or sip tea and let the urge fade',
      stages: [
        {
          label: lang === 'ka' ? 'იმპულსის გავლა' : 'Ride Out the Urge',
          cue:
            lang === 'ka'
              ? 'ტვინს სჭირდება 15 წუთი დოფამინის იმპულსის ჩასაცხრობად. თუ ჯერ კიდევ გშია — უბრალო ცილა შეჭამე.'
              : 'Most boredom urges dissolve within 15 minutes. If still truly hungry after, eat plain protein.',
          durationSec: 15 * 60,
          phase: 'rest',
        },
      ],
      onCompleteAction: 'cravingWait',
    });
  };

  const handleTimerComplete = useCallback(() => {
    if (!activeTimer) return;
    const weekKey = activeTimer.targetWeekStartIso ?? getMondayIso(new Date());
    const dayIso = activeTimer.targetDateIso ?? getTodayIso();
    if (activeTimer.onCompleteAction === 'preWarmup') {
      handleUpdateDayLog(weekKey, dayIso, (p) => ({ ...p, preWarmupDone: true }));
    } else if (activeTimer.onCompleteAction === 'exercise' && activeTimer.exerciseId) {
      const exId = activeTimer.exerciseId;
      handleUpdateDayLog(weekKey, dayIso, (p) => ({
        ...p,
        completedExercises: p.completedExercises.includes(exId)
          ? p.completedExercises
          : [...p.completedExercises, exId],
      }));
    } else if (activeTimer.onCompleteAction === 'cravingWait') {
      handleCravingDefeated();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTimer]);

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar-inner">
          <div className="row-gap-sm">
            <h1 className="app-title">{t.appTitle}</h1>
            <span className="offline-badge">{t.offline}</span>
          </div>
          <div className="row-gap-sm">
            <button
              type="button"
              className="header-pill-btn amber-pill"
              onClick={() => setSosOpen(true)}
              aria-label="SOS"
            >
              <Moon size={14} /> SOS
            </button>
            <button
              type="button"
              className="header-pill-btn"
              onClick={() => handleUpdateSettings({ lang: lang === 'ka' ? 'en' : 'ka' })}
            >
              {lang === 'ka' ? 'EN' : 'ქარ'}
            </button>
          </div>
        </div>
      </header>

      <main className="main-scroll">
        {activeTab === 'week' && (
          <WeekTab
            state={state}
            onUpdateDayLog={handleUpdateDayLog}
            onSwapWeekDays={handleSwapWeekDays}
            onLevelUp={handleLevelUp}
            onDismissProgression={handleDismissProgression}
            onLaunchTimer={setActiveTimer}
            onOpenSos={() => setSosOpen(true)}
            onOpenFoodTab={() => setActiveTab('food')}
            onSaveCustomExercise={handleSaveCustomExercise}
            onDeleteCustomExercise={handleDeleteCustomExercise}
          />
        )}

        {activeTab === 'food' && (
          <FoodTab
            state={state}
            onUpdateDayLog={handleUpdateDayLog}
            onSaveCustomFood={handleSaveCustomFood}
            onDeleteFood={handleDeleteFood}
            onResetBuiltInFood={handleResetBuiltInFood}
            onAddFoodCategory={handleAddFoodCategory}
            onRenameFoodCategory={handleRenameFoodCategory}
            onDeleteFoodCategory={handleDeleteFoodCategory}
            onSaveCombo={handleSaveCombo}
            onDeleteCombo={handleDeleteCombo}
          />
        )}

        {activeTab === 'body' && (
          <BodyTab
            state={state}
            onLogWeight={handleLogWeight}
            onDeleteWeight={handleDeleteWeight}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsTab
            state={state}
            scheduledCount={scheduledCount}
            onUpdateSettings={handleUpdateSettings}
            onImportState={(next) => setState(next)}
            onForceResyncNotifications={resyncNotifications}
          />
        )}
      </main>

      <nav className="bottom-nav">
        <button
          type="button"
          className={`nav-btn ${activeTab === 'week' ? 'active' : ''}`}
          onClick={() => setActiveTab('week')}
        >
          <Calendar size={20} />
          <span>{t.tabs.week}</span>
        </button>

        <button
          type="button"
          className={`nav-btn ${activeTab === 'food' ? 'active' : ''}`}
          onClick={() => setActiveTab('food')}
        >
          <Utensils size={20} />
          <span>{t.tabs.food}</span>
        </button>

        <button
          type="button"
          className={`nav-btn ${activeTab === 'body' ? 'active' : ''}`}
          onClick={() => setActiveTab('body')}
        >
          <Scale size={20} />
          <span>{t.tabs.body}</span>
        </button>

        <button
          type="button"
          className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <Settings size={20} />
          <span>{t.tabs.settings}</span>
        </button>
      </nav>

      {activeTimer && (
        <TimerSheet
          config={activeTimer}
          lang={lang}
          soundEnabled={state.settings.timerSoundEnabled}
          onToggleSound={() =>
            handleUpdateSettings({ timerSoundEnabled: !state.settings.timerSoundEnabled })
          }
          onClose={() => setActiveTimer(null)}
          onComplete={handleTimerComplete}
        />
      )}

      {sosOpen && (
        <CravingSosModal
          lang={lang}
          onClose={() => setSosOpen(false)}
          onStartWaitTimer={handleStartCravingWaitTimer}
          onQuickLogWater={handleQuickLogSosWater}
          onCravingDefeated={handleCravingDefeated}
        />
      )}
    </div>
  );
};

export default App;
