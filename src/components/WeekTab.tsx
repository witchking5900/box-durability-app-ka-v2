import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeftRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Cookie,
  Droplets,
  Dumbbell,
  Flame,
  Footprints,
  HeartPulse,
  Minus,
  Moon,
  Plus,
  ShieldAlert,
  Sparkles,
  Timer,
  Utensils,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import {
  BOXING_CLASS_DRILLS,
  EXERCISES,
  getAdaptedExercisesForRole,
  getPreClassWarmupStages,
} from '../data/exercises';
import { T } from '../i18n/translations';
import {
  ActiveTimerConfig,
  AppState,
  CardioStatus,
  DayLog,
  DayRole,
  ExerciseId,
  KneeStatus,
  TimerStage,
} from '../types';
import {
  calcBoxingKcal,
  calcDayBurn,
  calcDayNutrition,
  calcExerciseKcal,
  calcHabitStats,
  calcHydrationTarget,
  calcSnackEquivalents,
  calcWalkKcal,
  calcWeekSummary,
  formatLiters,
  getExercisePlanValues,
  isProgressionNudgeEligible,
  isRecentKneeTight,
  kmToSteps,
  kmToWalkMinutes,
  stepsToKm,
  walkMinutesToKm,
} from '../utils/calculations';
import {
  formatShortDate,
  formatWeekRange,
  getDayIndexMon0,
  getMondayIso,
  getTodayIso,
  getWeekDates,
  isLateEveningNow,
} from '../utils/dates';
import { createEmptyDayLog } from '../utils/storage';

interface Props {
  state: AppState;
  onUpdateDayLog: (weekStartIso: string, dateIso: string, updater: (prev: DayLog) => DayLog) => void;
  onSwapWeekDays: (weekStartIso: string, idxA: number, idxB: number) => void;
  onLevelUp: () => void;
  onDismissProgression: (weekStartIso: string) => void;
  onLaunchTimer: (config: ActiveTimerConfig) => void;
  onOpenSos: () => void;
  onOpenFoodTab: () => void;
}

export const WeekTab: React.FC<Props> = ({
  state,
  onUpdateDayLog,
  onSwapWeekDays,
  onLevelUp,
  onDismissProgression,
  onLaunchTimer,
  onOpenSos,
  onOpenFoodTab,
}) => {
  const lang = state.settings.lang;
  const t = T[lang];
  const currentMonday = getMondayIso(new Date());
  const todayIso = getTodayIso();

  const sortedWeekKeys = useMemo(
    () => Object.keys(state.weeks).sort(),
    [state.weeks]
  );
  const [selectedWeekKey, setSelectedWeekKey] = useState<string>(currentMonday);
  const activeWeekKey = state.weeks[selectedWeekKey] ? selectedWeekKey : currentMonday;
  const week = state.weeks[activeWeekKey];
  const weekDates = useMemo(() => getWeekDates(activeWeekKey), [activeWeekKey]);

  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(() =>
    activeWeekKey === currentMonday ? getDayIndexMon0(new Date()) : 0
  );
  const [expandedEx, setExpandedEx] = useState<Record<string, boolean>>({});
  const [showClassDrills, setShowClassDrills] = useState(false);
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [swapSelection, setSwapSelection] = useState<number[]>([]);

  const selectedDateIso = weekDates[selectedDayIdx] ?? weekDates[0];
  const selectedRole: DayRole = week.dayRoles[selectedDayIdx] ?? 'rest';
  const dayLog: DayLog =
    week.days[selectedDateIso] ??
    createEmptyDayLog(selectedDateIso, state.settings.defaultBoxingMinutes);

  const weekSummary = useMemo(
    () => calcWeekSummary(week, state.weightLog, state.settings.progressionLevel),
    [week, state.weightLog, state.settings.progressionLevel]
  );

  const effectiveWeightKg = weekSummary.effectiveWeight.weightKg;
  const dayBurn = useMemo(
    () => calcDayBurn(dayLog, effectiveWeightKg, state.settings.progressionLevel),
    [dayLog, effectiveWeightKg, state.settings.progressionLevel]
  );

  const dayNutrition = useMemo(
    () =>
      calcDayNutrition(
        dayLog,
        effectiveWeightKg,
        state.settings.progressionLevel,
        state.settings
      ),
    [dayLog, effectiveWeightKg, state.settings]
  );

  const hydrationTarget = useMemo(
    () =>
      calcHydrationTarget(
        effectiveWeightKg,
        selectedRole,
        dayLog,
        state.settings.defaultBoxingMinutes
      ),
    [effectiveWeightKg, selectedRole, dayLog, state.settings.defaultBoxingMinutes]
  );

  const waterMl = dayLog.waterMl ?? 0;
  const waterPct = Math.min(100, Math.round((waterMl / Math.max(1, hydrationTarget.totalMl)) * 100));
  const waterRemainingMl = Math.max(0, hydrationTarget.totalMl - waterMl);

  const adjustWater = (deltaMl: number) => {
    mutateDay((prev) => ({
      ...prev,
      waterMl: Math.min(10000, Math.max(0, (prev.waterMl ?? 0) + deltaMl)),
    }));
  };

  const kneeTightRecent = useMemo(
    () => isRecentKneeTight(state, selectedDateIso),
    [state, selectedDateIso]
  );

  const { exerciseIds, kneeAdapted } = useMemo(
    () => getAdaptedExercisesForRole(selectedRole, kneeTightRecent),
    [selectedRole, kneeTightRecent]
  );

  const habitStats = useMemo(() => calcHabitStats(state), [state]);
  const showProgressionNudge =
    activeWeekKey === currentMonday && isProgressionNudgeEligible(state, currentMonday);
  const showEveningSosBanner = isLateEveningNow() && selectedDateIso === todayIso;
  const snacks = calcSnackEquivalents(weekSummary.totalKcal);

  const weekIdx = sortedWeekKeys.indexOf(activeWeekKey);

  const mutateDay = (updater: (prev: DayLog) => DayLog) => {
    onUpdateDayLog(activeWeekKey, selectedDateIso, updater);
  };

  const handleToggleExercise = (exId: ExerciseId) => {
    mutateDay((prev) => {
      const exists = prev.completedExercises.includes(exId);
      return {
        ...prev,
        completedExercises: exists
          ? prev.completedExercises.filter((id) => id !== exId)
          : [...prev.completedExercises, exId],
      };
    });
  };

  const handleAdjustExercise = (exId: ExerciseId, deltaAmount: number, deltaSets = 0) => {
    const def = EXERCISES[exId];
    const current = getExercisePlanValues(exId, state.settings.progressionLevel, dayLog);
    const minAmount = def.unit === 'seconds' ? 15 : def.unit === 'rounds' ? 1 : 4;
    const maxAmount = def.unit === 'seconds' ? 180 : def.unit === 'rounds' ? 8 : 40;
    const nextSets = Math.min(6, Math.max(1, current.sets + deltaSets));
    const nextAmount = Math.min(maxAmount, Math.max(minAmount, current.amount + deltaAmount));

    mutateDay((prev) => ({
      ...prev,
      exerciseOverrides: {
        ...prev.exerciseOverrides,
        [exId]: { sets: nextSets, amount: nextAmount },
      },
    }));
  };

  const handleLaunchExerciseTimer = (exId: ExerciseId) => {
    const def = EXERCISES[exId];
    const { sets, amount } = getExercisePlanValues(exId, state.settings.progressionLevel, dayLog);
    const stages: TimerStage[] = [];

    if (def.unit === 'rounds') {
      const workSec = def.roundWorkSec ?? 180;
      const restSec = def.roundRestSec ?? 60;
      for (let r = 1; r <= amount; r++) {
        if (def.alternatingCues) {
          const sliceSec = def.alternatingCues.switchEverySec;
          const slices = Math.max(1, Math.round(workSec / sliceSec));
          for (let s = 0; s < slices; s++) {
            const cuePair = def.alternatingCues[lang];
            stages.push({
              label: `${lang === 'ka' ? 'რაუნდი' : 'Round'} ${r} • ${s + 1}/${slices}`,
              cue: cuePair[s % 2],
              durationSec: sliceSec,
              phase: 'work',
            });
          }
        } else {
          stages.push({
            label: `${lang === 'ka' ? 'რაუნდი' : 'Round'} ${r} / ${amount}`,
            cue: def.breathingCue[lang],
            durationSec: workSec,
            phase: 'work',
          });
        }
        if (r < amount) {
          stages.push({
            label: lang === 'ka' ? 'აღდგენა ცხვირით' : 'Upright Nasal Rest',
            cue:
              lang === 'ka'
                ? 'დადექი სწორად (არ მოიხარო): 4 წმ ცხვირით ჩასუნთქვა → 6-8 წმ მშვიდი ამოსუნთქვა.'
                : 'Stand tall (never hunch): 4s nasal inhale → 6–8s slow exhale.',
            durationSec: restSec,
            phase: 'rest',
          });
        }
      }
    } else if (def.unit === 'seconds') {
      for (let s = 1; s <= sets; s++) {
        stages.push({
          label: `${lang === 'ka' ? 'მისვლა' : 'Set'} ${s} / ${sets}`,
          cue: def.breathingCue[lang],
          durationSec: amount,
          phase: def.id === 'nasal_breathing' ? 'rest' : 'work',
        });
        if (s < sets) {
          stages.push({
            label: lang === 'ka' ? 'დასვენება' : 'Rest',
            cue:
              lang === 'ka'
                ? 'მოადუნე ფეხები და ისუნთქე ცხვირით.'
                : 'Shake out limbs and breathe calmly through your nose.',
            durationSec: 45,
            phase: 'rest',
          });
        }
      }
    } else {
      return;
    }

    onLaunchTimer({
      title: def.name[lang],
      subtitle: def.shortTarget[lang],
      stages,
      onCompleteAction: 'exercise',
      exerciseId: exId,
      targetWeekStartIso: activeWeekKey,
      targetDateIso: selectedDateIso,
    });
  };

  const handleLaunchPreWarmup = () => {
    onLaunchTimer({
      title: t.week.preWarmupTitle,
      subtitle: t.week.preWarmupSub,
      stages: getPreClassWarmupStages(lang),
      onCompleteAction: 'preWarmup',
      targetWeekStartIso: activeWeekKey,
      targetDateIso: selectedDateIso,
    });
  };

  // Synced 2-second Walk Logger handlers
  const setWalkFromSteps = (steps: number) => {
    const clean = Math.max(0, Math.round(steps));
    const km = stepsToKm(clean, state.settings.heightCm);
    const minutes = kmToWalkMinutes(km);
    mutateDay((prev) => ({ ...prev, walk: { steps: clean, km, minutes } }));
  };

  const setWalkFromKm = (km: number) => {
    const cleanKm = Math.max(0, Number(km.toFixed(2)));
    const steps = kmToSteps(cleanKm, state.settings.heightCm);
    const minutes = kmToWalkMinutes(cleanKm);
    mutateDay((prev) => ({ ...prev, walk: { steps, km: cleanKm, minutes } }));
  };

  const setWalkFromMinutes = (minutes: number) => {
    const cleanMin = Math.max(0, Math.round(minutes));
    const km = walkMinutesToKm(cleanMin);
    const steps = kmToSteps(km, state.settings.heightCm);
    mutateDay((prev) => ({ ...prev, walk: { steps, km, minutes: cleanMin } }));
  };

  const renderRoleIcon = (role: DayRole, size = 15) => {
    if (role === 'boxing') return <Flame size={size} />;
    if (role === 'rest') return <Moon size={size} />;
    if (role === 'walk_recovery') return <Footprints size={size} />;
    return <Dumbbell size={size} />;
  };

  const unitLabel = (unit: 'seconds' | 'reps' | 'reps_per_side' | 'rounds') => {
    if (unit === 'seconds') return t.week.unitSec;
    if (unit === 'reps_per_side') return t.week.unitPerSide;
    if (unit === 'rounds') return t.week.unitRounds;
    return t.week.unitReps;
  };

  const handleToggleSwapPick = (idx: number) => {
    setSwapSelection((prev) => {
      if (prev.includes(idx)) return prev.filter((i) => i !== idx);
      if (prev.length >= 2) return [prev[1], idx];
      return [...prev, idx];
    });
  };

  const confirmSwap = () => {
    if (swapSelection.length === 2) {
      onSwapWeekDays(activeWeekKey, swapSelection[0], swapSelection[1]);
      setSwapSelection([]);
      setSwapModalOpen(false);
    }
  };

  const setReadiness = (field: 'kneeStatus' | 'cardioStatus', val: KneeStatus | CardioStatus) => {
    mutateDay((prev) => ({
      ...prev,
      [field]: prev[field] === val ? undefined : val,
    }));
  };

  return (
    <div className="tab-content">
      {/* Week Header & Archive Switcher */}
      <div className="card week-summary-card">
        <div className="week-nav-row">
          <button
            type="button"
            className="icon-btn"
            disabled={weekIdx <= 0}
            onClick={() => {
              if (weekIdx > 0) {
                setSelectedWeekKey(sortedWeekKeys[weekIdx - 1]);
                setSelectedDayIdx(0);
              }
            }}
            aria-label="Previous week"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="week-title-center">
            <div className="week-range-label">{formatWeekRange(activeWeekKey, lang)}</div>
            <div className="small muted">
              {activeWeekKey === currentMonday ? t.week.thisWeek : t.week.pastWeek} •{' '}
              {t.week.levelBadge} {state.settings.progressionLevel}
            </div>
          </div>

          <button
            type="button"
            className="icon-btn"
            disabled={weekIdx >= sortedWeekKeys.length - 1}
            onClick={() => {
              if (weekIdx < sortedWeekKeys.length - 1) {
                const nextKey = sortedWeekKeys[weekIdx + 1];
                setSelectedWeekKey(nextKey);
                setSelectedDayIdx(nextKey === currentMonday ? getDayIndexMon0(new Date()) : 0);
              }
            }}
            aria-label="Next week"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="week-stats-grid">
          <div className="stat-box">
            <div className="stat-value">{weekSummary.sessionsDone}</div>
            <div className="small muted">{t.week.sessions}</div>
          </div>
          <div className="stat-box">
            <div className="stat-value accent-primary">{weekSummary.totalKcal}</div>
            <div className="small muted">{t.week.activeBurn} (kcal)</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{effectiveWeightKg.toFixed(1)} kg</div>
            <div className="small muted">
              {weekSummary.effectiveWeight.isCarriedForward ? t.week.carriedForward : t.week.basedOnKg}
            </div>
          </div>
        </div>

        <div className="week-footer-row">
          {state.settings.showSnackEquivalents ? (
            <div className="snack-mini-pill">
              <Cookie size={14} />
              <span>
                ≈ {snacks.cookiePacks} {lang === 'ka' ? 'პეჩენია' : 'cookies'} / {snacks.chocolateBars}{' '}
                {lang === 'ka' ? 'შოკოლადი' : 'choc'}
              </span>
            </div>
          ) : (
            <span />
          )}

          <button
            type="button"
            className="compact-btn"
            onClick={() => {
              setSwapSelection([]);
              setSwapModalOpen(true);
            }}
          >
            <ArrowLeftRight size={14} /> {t.week.swapDays}
          </button>
        </div>
      </div>

      {/* Compact Fuel & Protein Bar (jumps to Food tab) */}
      <button type="button" className="card fuel-mini-bar" onClick={onOpenFoodTab}>
        <div className="row-gap-sm">
          <Utensils size={16} className="accent-primary" />
          <span className="small strong-text">{t.week.fuelBarLabel}:</span>
          {dayNutrition.isTracked ? (
            <span className="small">
              <strong>{dayNutrition.intakeKcal}</strong>/{state.settings.calorieTarget} kcal •{' '}
              <strong className={dayNutrition.proteinHit ? 'accent-success' : 'accent-amber'}>
                {dayNutrition.protein}g
              </strong>
              /{state.settings.proteinFloor}g P
            </span>
          ) : (
            <span className="small muted">{t.week.fuelBarEven}</span>
          )}
        </div>
        <span className="small strong-text accent-primary">{t.week.fuelBarOpen}</span>
      </button>

      {/* Gentle Auto-Progression Nudge */}
      {showProgressionNudge && (
        <div className="card nudge-banner">
          <div className="nudge-top">
            <Sparkles size={18} className="accent-success" />
            <div>
              <div className="strong-text">{t.week.progressionReady}</div>
              <div className="small muted">{t.week.progressionSub}</div>
            </div>
          </div>
          <div className="row-gap">
            <button type="button" className="btn success-btn small-btn" onClick={onLevelUp}>
              {t.week.levelUpBtn} ({t.week.levelBadge} {state.settings.progressionLevel + 1})
            </button>
            <button
              type="button"
              className="btn secondary small-btn"
              onClick={() => onDismissProgression(currentMonday)}
            >
              {t.week.laterBtn}
            </button>
          </div>
        </div>
      )}

      {/* Late-Night Craving SOS Banner (Auto after 21:00) */}
      {showEveningSosBanner && (
        <div className="card sos-banner">
          <div className="row-gap">
            <Moon size={20} className="accent-amber" />
            <div style={{ flex: 1 }}>
              <div className="strong-text">{t.week.cravingSosBanner}</div>
              <div className="small muted">{t.week.cravingSosSub}</div>
            </div>
            <button type="button" className="btn amber-btn small-btn" onClick={onOpenSos}>
              {t.week.openSos}
            </button>
          </div>
        </div>
      )}

      {/* 7-Day Rotating Strip */}
      <div className="day-strip">
        {weekDates.map((iso, idx) => {
          const role = week.dayRoles[idx] ?? 'rest';
          const log = week.days[iso];
          const isToday = iso === todayIso;
          const isSelected = idx === selectedDayIdx;
          const isCompleted = Boolean(
            log && (log.boxingDone || log.completedExercises.length >= 2)
          );
          const hasWalk = Boolean(log && log.walk.steps > 0);
          const dayWaterGoal = calcHydrationTarget(
            effectiveWeightKg,
            role,
            log,
            state.settings.defaultBoxingMinutes
          ).totalMl;
          const waterHit = Boolean(log && (log.waterMl ?? 0) >= dayWaterGoal);

          return (
            <button
              key={iso}
              type="button"
              className={`day-pill ${isSelected ? 'selected' : ''} ${
                isToday ? 'today' : ''
              } role-${role === 'boxing' ? 'boxing' : role === 'rest' ? 'rest' : 'home'}`}
              onClick={() => setSelectedDayIdx(idx)}
            >
              <span className="day-pill-name">{t.weekdaysShort[idx]}</span>
              <span className="day-pill-icon">{renderRoleIcon(role, 14)}</span>
              <span className="day-pill-dots">
                {isCompleted && <span className="dot dot-done" />}
                {hasWalk && <span className="dot dot-walk" />}
                {waterHit && <span className="dot dot-water" />}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Day Header & Main Plan Card */}
      <div className="card day-plan-card">
        <div className="day-header-row">
          <div>
            <div className="row-gap-sm">
              <span className="eyebrow">
                {t.weekdaysFull[selectedDayIdx]} • {formatShortDate(selectedDateIso, lang)}
              </span>
              {selectedDateIso === todayIso && (
                <span className="pill pill-primary">{t.week.today}</span>
              )}
            </div>
            <h2 className="section-title" style={{ marginTop: 4 }}>
              {t.roles[selectedRole].title}
            </h2>
            <p className="small muted" style={{ margin: '4px 0 0' }}>
              {t.roles[selectedRole].desc}
            </p>
          </div>
          {dayBurn.total > 0 && (
            <div className="day-kcal-badge">
              <Flame size={14} /> {dayBurn.total}
            </div>
          )}
        </div>

        {/* BOXING DAY VIEW */}
        {selectedRole === 'boxing' && (
          <div className="day-body-stack">
            {/* 1-Tap Pre-Class Warmup */}
            <div className={`warmup-box ${dayLog.preWarmupDone ? 'done' : ''}`}>
              <div className="warmup-info">
                <div className="row-gap-sm">
                  <Zap size={16} className="accent-amber" />
                  <span className="strong-text">{t.week.preWarmupTitle}</span>
                </div>
                <div className="small muted">{t.week.preWarmupSub}</div>
              </div>
              <button
                type="button"
                className={`btn small-btn ${dayLog.preWarmupDone ? 'success-btn' : 'amber-btn'}`}
                onClick={handleLaunchPreWarmup}
              >
                <Timer size={15} />
                <span>{dayLog.preWarmupDone ? t.week.warmupDone : t.week.startWarmup}</span>
              </button>
            </div>

            {/* Boxing Session Logger */}
            <div className="boxing-logger-box">
              <div className="boxing-dur-row">
                <div>
                  <div className="strong-text">{t.week.boxingSession}</div>
                  <div className="small muted">
                    ≈ {calcBoxingKcal(dayLog.boxingMinutes, effectiveWeightKg)} kcal ({effectiveWeightKg.toFixed(1)} kg)
                  </div>
                </div>
                <div className="stepper">
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() =>
                      mutateDay((p) => ({
                        ...p,
                        boxingMinutes: Math.max(15, p.boxingMinutes - 5),
                      }))
                    }
                    aria-label="-5 min"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="step-val">{dayLog.boxingMinutes} {t.week.minutes}</span>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() =>
                      mutateDay((p) => ({
                        ...p,
                        boxingMinutes: Math.min(120, p.boxingMinutes + 5),
                      }))
                    }
                    aria-label="+5 min"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                className={`btn full-width ${dayLog.boxingDone ? 'success-btn' : 'primary'}`}
                onClick={() => mutateDay((p) => ({ ...p, boxingDone: !p.boxingDone }))}
              >
                <CheckCircle2 size={18} />
                <span>{dayLog.boxingDone ? t.week.boxingCompleted : t.week.markBoxingDone}</span>
              </button>
            </div>

            {/* Collapsible Gym/Boxing Drills Reference */}
            <button
              type="button"
              className="collapse-toggle"
              onClick={() => setShowClassDrills((v) => !v)}
            >
              <span>{t.week.classDrillsToggle}</span>
              {showClassDrills ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {showClassDrills && (
              <div className="drills-ref-list">
                {BOXING_CLASS_DRILLS.map((drill) => (
                  <div key={drill.name.en} className="drill-ref-item">
                    <div className="strong-text small">{drill.name[lang]}</div>
                    <div className="small muted">{drill.role[lang]}</div>
                    <div className="small cue-text">{drill.cue[lang]}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* HOME WORKOUT / WALK RECOVERY VIEW */}
        {selectedRole !== 'boxing' && selectedRole !== 'rest' && (
          <div className="day-body-stack">
            {kneeAdapted && (
              <div className="alert-banner">
                <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div className="strong-text small">{t.week.kneeAdaptedBanner}</div>
                  <div className="small">{t.week.kneeAdaptedSub}</div>
                </div>
              </div>
            )}

            <div className="exercise-list">
              {exerciseIds.map((exId) => {
                const def = EXERCISES[exId];
                const { sets, amount } = getExercisePlanValues(
                  exId,
                  state.settings.progressionLevel,
                  dayLog
                );
                const isDone = dayLog.completedExercises.includes(exId);
                const isExpanded = Boolean(expandedEx[exId]);
                const kcal = calcExerciseKcal(exId, sets, amount, effectiveWeightKg);
                const hasTimer = def.unit === 'seconds' || def.unit === 'rounds';
                const stepDelta = def.unit === 'seconds' ? 5 : def.unit === 'rounds' ? 1 : 2;

                return (
                  <div key={exId} className={`exercise-card ${isDone ? 'ex-done' : ''}`}>
                    <div className="ex-top">
                      <button
                        type="button"
                        className={`check-circle big-check ${isDone ? 'checked' : ''}`}
                        onClick={() => handleToggleExercise(exId)}
                        aria-label={t.week.markDone}
                      >
                        {isDone && <Check size={16} />}
                      </button>

                      <div className="ex-main">
                        <div className="ex-name">{def.name[lang]}</div>
                        <div className="small muted">{def.shortTarget[lang]}</div>
                        <div className="ex-breathing-pill">
                          <Wind size={12} /> {def.breathingCue[lang]}
                        </div>
                      </div>
                    </div>

                    <div className="ex-controls-row">
                      <div className="ex-target-controls">
                        {def.unit !== 'rounds' && (
                          <span className="sets-chip">
                            {sets} ×
                          </span>
                        )}
                        <div className="stepper compact-stepper">
                          <button
                            type="button"
                            className="step-btn"
                            onClick={() => handleAdjustExercise(exId, -stepDelta)}
                            aria-label="Decrease"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="step-val">
                            {amount} {unitLabel(def.unit)}
                          </span>
                          <button
                            type="button"
                            className="step-btn"
                            onClick={() => handleAdjustExercise(exId, stepDelta)}
                            aria-label="Increase"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <span className="small muted">~{kcal} kcal</span>
                      </div>

                      <div className="row-gap-sm">
                        {hasTimer && (
                          <button
                            type="button"
                            className="btn primary small-btn"
                            onClick={() => handleLaunchExerciseTimer(exId)}
                          >
                            <Timer size={14} /> {t.week.startTimer}
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn secondary small-btn"
                          onClick={() =>
                            setExpandedEx((prev) => ({ ...prev, [exId]: !prev[exId] }))
                          }
                        >
                          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <ol className="ex-steps">
                        {def.steps[lang].map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* REST DAY VIEW */}
        {selectedRole === 'rest' && (
          <div className="rest-box">
            <Moon size={28} className="accent-info" />
            <div className="strong-text">{t.week.restDayTitle}</div>
            <p className="small muted" style={{ margin: 0 }}>
              {t.week.restDayDesc}
            </p>
          </div>
        )}

        {/* POST-SESSION READINESS (Shown on active days) */}
        {selectedRole !== 'rest' && (
          <div className="readiness-section">
            <div className="small strong-text muted" style={{ marginBottom: 8 }}>
              <HeartPulse size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              {t.week.readinessTitle}
            </div>
            <div className="readiness-grid">
              <div className="readiness-group">
                <span className="small muted">{t.week.leftKnee}</span>
                <div className="pill-toggle-row">
                  <button
                    type="button"
                    className={`toggle-chip ${dayLog.kneeStatus === 'good' ? 'active-good' : ''}`}
                    onClick={() => setReadiness('kneeStatus', 'good')}
                  >
                    {t.week.kneeGood}
                  </button>
                  <button
                    type="button"
                    className={`toggle-chip ${dayLog.kneeStatus === 'tight' ? 'active-warn' : ''}`}
                    onClick={() => setReadiness('kneeStatus', 'tight')}
                  >
                    {t.week.kneeTight}
                  </button>
                </div>
              </div>

              <div className="readiness-group">
                <span className="small muted">{t.week.first10Min}</span>
                <div className="pill-toggle-row">
                  <button
                    type="button"
                    className={`toggle-chip ${dayLog.cardioStatus === 'smooth' ? 'active-good' : ''}`}
                    onClick={() => setReadiness('cardioStatus', 'smooth')}
                  >
                    {t.week.cardioSmooth}
                  </button>
                  <button
                    type="button"
                    className={`toggle-chip ${dayLog.cardioStatus === 'rough' ? 'active-warn' : ''}`}
                    onClick={() => setReadiness('cardioStatus', 'rough')}
                  >
                    {t.week.cardioRough}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2-SECOND WALK LOGGER CARD */}
      <div className="card walk-card">
        <div className="card-header-row">
          <div className="row-gap-sm">
            <Footprints size={18} className="accent-info" />
            <h3 className="card-title">{t.week.walkTitle}</h3>
          </div>
          <span className="pill pill-info">
            {calcWalkKcal(dayLog.walk.km, effectiveWeightKg)} kcal
          </span>
        </div>

        <div className="walk-inputs-grid">
          <label className="mini-field">
            <span className="small muted">{t.week.steps}</span>
            <input
              type="number"
              inputMode="numeric"
              className="text-input"
              value={dayLog.walk.steps || ''}
              placeholder="0"
              onChange={(e) => setWalkFromSteps(Number(e.target.value) || 0)}
            />
          </label>
          <label className="mini-field">
            <span className="small muted">{t.week.km}</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              className="text-input"
              value={dayLog.walk.km || ''}
              placeholder="0.0"
              onChange={(e) => setWalkFromKm(Number(e.target.value) || 0)}
            />
          </label>
          <label className="mini-field">
            <span className="small muted">{t.week.minutes}</span>
            <input
              type="number"
              inputMode="numeric"
              className="text-input"
              value={dayLog.walk.minutes || ''}
              placeholder="0"
              onChange={(e) => setWalkFromMinutes(Number(e.target.value) || 0)}
            />
          </label>
        </div>

        <div className="quick-chips-row">
          {[5000, 10000, 15000, 20000].map((addSteps) => (
            <button
              key={addSteps}
              type="button"
              className="quick-chip"
              onClick={() => setWalkFromSteps(dayLog.walk.steps + addSteps)}
            >
              +{addSteps / 1000}k
            </button>
          ))}
          {dayLog.walk.steps > 0 && (
            <button
              type="button"
              className="quick-chip clear-chip"
              onClick={() => setWalkFromSteps(0)}
            >
              {t.week.clear}
            </button>
          )}
        </div>
      </div>


      {/* WORKOUT-ADAPTIVE HYDRATION TRACKER */}
      <div className="card hydration-card">
        <div className="card-header-row">
          <div className="row-gap-sm">
            <Droplets size={18} className="accent-water" />
            <h3 className="card-title">{t.week.hydrationTitle}</h3>
          </div>
          <span className={`pill ${waterRemainingMl === 0 ? 'pill-success' : 'pill-water'}`}>
            {waterPct}%
          </span>
        </div>

        <div className="water-hero-row">
          <div>
            <span className="water-current-num">{formatLiters(waterMl)}</span>
            <span className="water-target-num">
              {' '}/ {formatLiters(hydrationTarget.totalMl)} L
            </span>
          </div>
          <div className="small muted">
            {waterRemainingMl === 0 ? (
              <span className="success-text">{t.week.waterTargetHit}</span>
            ) : (
              <span>
                {formatLiters(waterRemainingMl)} L {t.week.waterLeft}
              </span>
            )}
          </div>
        </div>

        <div className="water-progress-track">
          <div
            className={`water-progress-fill ${waterRemainingMl === 0 ? 'hit' : ''}`}
            style={{ width: `${waterPct}%` }}
          />
        </div>

        <div className="water-breakdown-row">
          <span className="water-formula-chip">
            {t.week.waterBase} ({effectiveWeightKg.toFixed(0)} kg): {formatLiters(hydrationTarget.baseMl)}L
          </span>
          {hydrationTarget.workoutMl > 0 && (
            <span className="water-formula-chip bonus">
              {hydrationTarget.workoutSource === 'boxing' ? t.week.waterBoxing : t.week.waterHome}: +
              {hydrationTarget.workoutMl} ml
            </span>
          )}
          {hydrationTarget.walkMl > 0 && (
            <span className="water-formula-chip bonus">
              {t.week.waterWalk}: +{hydrationTarget.walkMl} ml
            </span>
          )}
        </div>

        <div className="quick-chips-row">
          <button type="button" className="quick-chip water-btn" onClick={() => adjustWater(250)}>
            {t.week.waterGlass}
          </button>
          <button type="button" className="quick-chip water-btn" onClick={() => adjustWater(500)}>
            {t.week.waterBottle}
          </button>
          <button type="button" className="quick-chip water-btn" onClick={() => adjustWater(750)}>
            {t.week.waterShaker}
          </button>
          {waterMl > 0 && (
            <>
              <button
                type="button"
                className="quick-chip"
                onClick={() => adjustWater(-250)}
              >
                {t.week.waterUndo}
              </button>
              <button
                type="button"
                className="quick-chip clear-chip"
                onClick={() => mutateDay((prev) => ({ ...prev, waterMl: 0 }))}
              >
                {t.week.clear}
              </button>
            </>
          )}
        </div>
      </div>

      {/* LATE-NIGHT HABIT CHECK-IN CARD */}
      <div className="card habits-card">
        <div className="card-header-row">
          <div className="row-gap-sm">
            <Moon size={18} className="accent-amber" />
            <h3 className="card-title">{t.week.nightHabitsTitle}</h3>
          </div>
          <button type="button" className="compact-btn" onClick={onOpenSos}>
            SOS
          </button>
        </div>

        <div className="habit-toggles-grid">
          <button
            type="button"
            className={`habit-btn ${dayLog.sleepBy2330 ? 'active' : ''}`}
            onClick={() => mutateDay((p) => ({ ...p, sleepBy2330: !p.sleepBy2330 }))}
          >
            <span className={`check-circle ${dayLog.sleepBy2330 ? 'checked' : ''}`}>
              {dayLog.sleepBy2330 && <Check size={14} />}
            </span>
            <div className="habit-btn-text">
              <div className="strong-text small">{t.week.bedBy2330}</div>
              <div className="small muted">
                {habitStats.sleepStreak} {t.week.streakDays}
              </div>
            </div>
          </button>

          <button
            type="button"
            className={`habit-btn ${dayLog.noLateSnacks ? 'active' : ''}`}
            onClick={() => mutateDay((p) => ({ ...p, noLateSnacks: !p.noLateSnacks }))}
          >
            <span className={`check-circle ${dayLog.noLateSnacks ? 'checked' : ''}`}>
              {dayLog.noLateSnacks && <Check size={14} />}
            </span>
            <div className="habit-btn-text">
              <div className="strong-text small">{t.week.noLateSnacks}</div>
              <div className="small muted">
                {habitStats.noSnackStreak} {t.week.streakDays}
              </div>
            </div>
          </button>
        </div>

        {habitStats.totalCravingsDefeated > 0 && (
          <div className="small muted" style={{ marginTop: 8 }}>
            <Activity size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            {t.week.cravingsBeaten}: <strong>{habitStats.totalCravingsDefeated}</strong>
          </div>
        )}
      </div>

      {/* SWAP DAYS MODAL */}
      {swapModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3 className="modal-title">{t.week.swapTitle}</h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSwapModalOpen(false)}
                aria-label={t.week.cancel}
              >
                <X size={18} />
              </button>
            </div>
            <p className="small muted" style={{ marginTop: 4 }}>
              {t.week.swapHint}
            </p>
            <div className="swap-list">
              {weekDates.map((iso, idx) => {
                const role = week.dayRoles[idx];
                const picked = swapSelection.includes(idx);
                return (
                  <button
                    key={iso}
                    type="button"
                    className={`swap-row ${picked ? 'picked' : ''}`}
                    onClick={() => handleToggleSwapPick(idx)}
                  >
                    <span className="strong-text">
                      {t.weekdaysShort[idx]} ({formatShortDate(iso, lang)})
                    </span>
                    <span className="pill pill-info">{t.roles[role].badge}</span>
                  </button>
                );
              })}
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn secondary"
                onClick={() => setSwapModalOpen(false)}
              >
                {t.week.cancel}
              </button>
              <button
                type="button"
                className="btn primary"
                disabled={swapSelection.length !== 2}
                onClick={confirmSwap}
              >
                <ArrowLeftRight size={16} /> {t.week.swapConfirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
