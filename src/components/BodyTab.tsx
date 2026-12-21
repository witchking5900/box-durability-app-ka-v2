import React, { useMemo, useState } from 'react';
import { Cookie, Flame, Minus, Plus, Scale, Trash2, TrendingDown, Trophy } from 'lucide-react';
import { T } from '../i18n/translations';
import { AppState } from '../types';
import {
  calcBoxingKcal,
  calcHabitStats,
  calcSnackEquivalents,
  calcWeekHydrationStats,
  calcWeekSummary,
  computeBmi,
  formatLiters,
  getEffectiveWeight,
} from '../utils/calculations';
import { formatShortDate, getMondayIso, getTodayIso } from '../utils/dates';

interface Props {
  state: AppState;
  onLogWeight: (weightKg: number, dateIso: string) => void;
  onDeleteWeight: (id: string) => void;
}

export const BodyTab: React.FC<Props> = ({ state, onLogWeight, onDeleteWeight }) => {
  const lang = state.settings.lang;
  const t = T[lang].body;
  const todayIso = getTodayIso();
  const currentMonday = getMondayIso(new Date());

  const effective = useMemo(
    () => getEffectiveWeight(state.weightLog, todayIso),
    [state.weightLog, todayIso]
  );

  const [draftWeight, setDraftWeight] = useState<string>(effective.weightKg.toFixed(1));
  const [savedToast, setSavedToast] = useState(false);

  const parsedDraft = parseFloat(draftWeight.replace(',', '.'));
  const validDraft = Number.isFinite(parsedDraft) && parsedDraft >= 40 && parsedDraft <= 220;

  const bmi = useMemo(
    () => computeBmi(effective.weightKg, state.settings.heightCm),
    [effective.weightKg, state.settings.heightCm]
  );

  const currentWeek = state.weeks[currentMonday];
  const weekSummary = useMemo(
    () =>
      currentWeek
        ? calcWeekSummary(
            currentWeek,
            state.weightLog,
            state.settings.progressionLevel,
            state.customExercises
          )
        : null,
    [currentWeek, state.weightLog, state.settings.progressionLevel, state.customExercises]
  );

  const snacks = calcSnackEquivalents(weekSummary?.totalKcal ?? 0);
  const habits = useMemo(() => calcHabitStats(state), [state]);
  const weekHydration = useMemo(
    () =>
      currentWeek
        ? calcWeekHydrationStats(
            currentWeek,
            state.weightLog,
            state.settings.defaultBoxingMinutes
          )
        : { avgLoggedMl: 0, daysTargetHit: 0, daysLogged: 0 },
    [currentWeek, state.weightLog, state.settings.defaultBoxingMinutes]
  );

  const sortedWeights = useMemo(
    () => [...state.weightLog].sort((a, b) => a.dateIso.localeCompare(b.dateIso)),
    [state.weightLog]
  );

  const recentWeeksBurn = useMemo(() => {
    const keys = Object.keys(state.weeks).sort().slice(-6);
    return keys.map((k) => {
      const s = calcWeekSummary(
        state.weeks[k],
        state.weightLog,
        state.settings.progressionLevel,
        state.customExercises
      );
      return {
        weekStartIso: k,
        label: formatShortDate(k, lang),
        totalKcal: s.totalKcal,
      };
    });
  }, [state.weeks, state.weightLog, state.settings.progressionLevel, state.customExercises, lang]);

  const handleSaveWeight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validDraft) return;
    onLogWeight(Number(parsedDraft.toFixed(1)), todayIso);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2600);
  };

  const bumpDraft = (delta: number) => {
    const base = validDraft ? parsedDraft : effective.weightKg;
    const next = Math.min(220, Math.max(40, Number((base + delta).toFixed(1))));
    setDraftWeight(next.toFixed(1));
  };

  // Pure-SVG Weight Sparkline geometry
  const renderWeightChart = () => {
    const pts = sortedWeights.slice(-10);
    if (pts.length < 2) {
      return <p className="small muted">{t.needMoreWeighIns}</p>;
    }
    const w = 320;
    const h = 118;
    const padX = 28;
    const padY = 18;
    const weights = pts.map((p) => p.weightKg);
    const targetLine = bmi.nextMilestoneKg;
    const minVal = Math.min(...weights, targetLine ?? weights[0]) - 1;
    const maxVal = Math.max(...weights) + 1;
    const span = Math.max(1, maxVal - minVal);

    const toX = (idx: number) => padX + (idx / (pts.length - 1)) * (w - padX * 2);
    const toY = (val: number) => h - padY - ((val - minVal) / span) * (h - padY * 2);

    const polyPoints = pts.map((p, idx) => `${toX(idx).toFixed(1)},${toY(p.weightKg).toFixed(1)}`).join(' ');

    return (
      <svg className="sparkline-svg" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        {targetLine !== null && (
          <>
            <line
              x1={padX}
              y1={toY(targetLine)}
              x2={w - padX}
              y2={toY(targetLine)}
              stroke="var(--success)"
              strokeDasharray="4 4"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <text
              x={w - padX}
              y={toY(targetLine) - 4}
              textAnchor="end"
              fill="var(--success)"
              fontSize="9"
            >
              {targetLine.toFixed(1)} kg
            </text>
          </>
        )}
        <polyline
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyPoints}
        />
        {pts.map((p, idx) => (
          <g key={p.id}>
            <circle cx={toX(idx)} cy={toY(p.weightKg)} r="3.6" fill="var(--primary)" />
            {(idx === 0 || idx === pts.length - 1) && (
              <text
                x={toX(idx)}
                y={toY(p.weightKg) - 7}
                textAnchor={idx === 0 ? 'start' : 'end'}
                fill="var(--text)"
                fontSize="10"
                fontWeight="600"
              >
                {p.weightKg.toFixed(1)}
              </text>
            )}
          </g>
        ))}
      </svg>
    );
  };

  // Pure-SVG Weekly Active Burn Bar Chart
  const renderBurnChart = () => {
    const maxBurn = Math.max(500, ...recentWeeksBurn.map((b) => b.totalKcal));
    const w = 320;
    const h = 110;
    const barSlot = (w - 24) / Math.max(1, recentWeeksBurn.length);

    return (
      <svg className="sparkline-svg" viewBox={`0 0 ${w} ${h}`}>
        {recentWeeksBurn.map((item, idx) => {
          const barW = Math.min(34, barSlot * 0.56);
          const barH = Math.max(4, (item.totalKcal / maxBurn) * 66);
          const x = 12 + idx * barSlot + (barSlot - barW) / 2;
          const y = 84 - barH;
          const isLatest = idx === recentWeeksBurn.length - 1;
          return (
            <g key={item.weekStartIso}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx="5"
                fill={isLatest ? 'var(--primary)' : 'var(--surface-alt)'}
                stroke={isLatest ? 'none' : 'var(--border)'}
              />
              <text
                x={x + barW / 2}
                y={y - 5}
                textAnchor="middle"
                fill="var(--text)"
                fontSize="9"
                fontWeight="600"
              >
                {item.totalKcal}
              </text>
              <text
                x={x + barW / 2}
                y={100}
                textAnchor="middle"
                fill="var(--muted)"
                fontSize="8.5"
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  const bmiPillClass =
    bmi.category === 'normal'
      ? 'pill-success'
      : bmi.category === 'overweight'
      ? 'pill-amber'
      : 'pill-danger';

  return (
    <div className="tab-content">
      {/* Weekly Weigh-In Card */}
      <div className="card body-card">
        <div className="card-header-row">
          <div className="row-gap-sm">
            <Scale size={18} className="accent-primary" />
            <h3 className="card-title">{t.weighInTitle}</h3>
          </div>
          <span className="pill pill-info">
            {effective.isCarriedForward
              ? `${t.usingLastWeight}: ${formatShortDate(effective.dateIso, lang)}`
              : `${t.loggedOn}: ${formatShortDate(effective.dateIso, lang)}`}
          </span>
        </div>

        <form className="weigh-in-form" onSubmit={handleSaveWeight}>
          <div className="weigh-stepper-row">
            <button type="button" className="step-btn big-step" onClick={() => bumpDraft(-0.5)}>
              <Minus size={16} />
            </button>
            <div className="weight-input-wrap">
              <input
                type="number"
                inputMode="decimal"
                step="0.1"
                className="weight-input"
                value={draftWeight}
                onChange={(e) => setDraftWeight(e.target.value)}
              />
              <span className="weight-unit">kg</span>
            </div>
            <button type="button" className="step-btn big-step" onClick={() => bumpDraft(0.5)}>
              <Plus size={16} />
            </button>
          </div>
          <button type="submit" className="btn primary full-width" disabled={!validDraft}>
            {t.saveWeight}
          </button>
        </form>

        {savedToast && <div className="small success-text" style={{ marginTop: 8 }}>{t.savedMsg}</div>}
      </div>

      {/* Live BMI Calculator Card */}
      <div className="card body-card">
        <div className="card-header-row">
          <h3 className="card-title">{t.bmiTitle}</h3>
          <span className={`pill ${bmiPillClass}`}>{t.bmiCategories[bmi.category]}</span>
        </div>

        <div className="bmi-hero-row">
          <div className="bmi-big-num">{bmi.bmi.toFixed(1)}</div>
          <div className="small muted">
            {effective.weightKg.toFixed(1)} kg • {state.settings.heightCm} cm
          </div>
        </div>

        <div className="bmi-bar-wrap">
          <div className="bmi-bar-track">
            <div className="bmi-zone z-under" />
            <div className="bmi-zone z-norm" />
            <div className="bmi-zone z-over" />
            <div className="bmi-zone z-obese" />
            <div className="bmi-marker" style={{ left: `${bmi.gaugePercent}%` }} />
          </div>
          <div className="bmi-scale-labels small muted">
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
            <span>35+</span>
          </div>
        </div>

        <div className="milestone-box">
          <TrendingDown size={16} className="accent-success" />
          <div className="small">
            {bmi.nextMilestoneKg !== null ? (
              <div>
                <strong>{t.nextMilestone}:</strong> {bmi.nextMilestoneKg.toFixed(1)} kg (BMI{' '}
                {bmi.nextMilestoneBmi}) —{' '}
                <strong className="accent-success">
                  {bmi.kgToMilestone.toFixed(1)} {t.kgToGo}
                </strong>
              </div>
            ) : (
              <div className="success-text">{t.atTarget}</div>
            )}
            {effective.weightKg > state.settings.goalWeightKg && (
              <div className="muted" style={{ marginTop: 2 }}>
                {t.goalWeightLabel}: {state.settings.goalWeightKg.toFixed(1)} kg (
                {(effective.weightKg - state.settings.goalWeightKg).toFixed(1)} {t.kgToGo})
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Adaptive Calorie Expenditure & Honest Snack Equivalents */}
      {weekSummary && (
        <div className="card body-card">
          <div className="card-header-row">
            <div className="row-gap-sm">
              <Flame size={18} className="accent-primary" />
              <h3 className="card-title">{t.adaptiveBurnTitle}</h3>
            </div>
            <span className="strong-text accent-primary">{weekSummary.totalKcal} kcal</span>
          </div>
          <p className="small muted" style={{ margin: '4px 0 10px' }}>
            {t.adaptiveBurnNote}
          </p>

          <div className="burn-breakdown-grid">
            <div className="burn-item">
              <span className="small muted">{t.boxingBurn}</span>
              <strong>{weekSummary.boxingKcal} kcal</strong>
            </div>
            <div className="burn-item">
              <span className="small muted">{t.homeBurn}</span>
              <strong>{weekSummary.homeKcal} kcal</strong>
            </div>
            <div className="burn-item">
              <span className="small muted">{t.walkBurn}</span>
              <strong>{weekSummary.walkKcal} kcal</strong>
            </div>
          </div>

          <div className="small muted" style={{ marginTop: 10 }}>
            {t.burnAtWeight}:{' '}
            <strong style={{ color: 'var(--text)' }}>
              ~{calcBoxingKcal(45, effective.weightKg)} kcal
            </strong>
          </div>

          {state.settings.showSnackEquivalents && (
            <div className="snack-equiv-box">
              <div className="row-gap-sm" style={{ marginBottom: 6 }}>
                <Cookie size={16} className="accent-amber" />
                <strong className="small">{t.snackEquivTitle}</strong>
              </div>
              <div className="snack-grid">
                <div>
                  <div className="snack-num">{snacks.cookiePacks}</div>
                  <div className="small muted">{t.cookiePacks}</div>
                </div>
                <div>
                  <div className="snack-num">{snacks.chocolateBars}</div>
                  <div className="small muted">{t.chocolateBars}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Pure-SVG Weight Sparkline */}
      <div className="card body-card">
        <h3 className="card-title" style={{ marginBottom: 8 }}>
          {t.weightChartTitle}
        </h3>
        {renderWeightChart()}
      </div>

      {/* Pure-SVG Weekly Active Burn Chart */}
      <div className="card body-card">
        <h3 className="card-title" style={{ marginBottom: 8 }}>
          {t.burnChartTitle}
        </h3>
        {renderBurnChart()}
      </div>

      {/* Streaks & Progression */}
      <div className="card body-card">
        <div className="row-gap-sm" style={{ marginBottom: 10 }}>
          <Trophy size={18} className="accent-amber" />
          <h3 className="card-title">{t.streaksTitle}</h3>
        </div>
        <div className="streaks-grid">
          <div className="streak-tile">
            <div className="streak-val">{habits.sleepStreak}</div>
            <div className="small muted">{t.sleepStreak}</div>
          </div>
          <div className="streak-tile">
            <div className="streak-val">{habits.noSnackStreak}</div>
            <div className="small muted">{t.noSnackStreak}</div>
          </div>
          <div className="streak-tile">
            <div className="streak-val accent-success">{habits.proteinStreak}</div>
            <div className="small muted">{t.proteinStreak}</div>
          </div>
          <div className="streak-tile">
            <div className="streak-val accent-water">{habits.hydrationStreak}</div>
            <div className="small muted">{t.hydrationStreak}</div>
          </div>
          <div className="streak-tile">
            <div className="streak-val accent-water">
              {weekHydration.avgLoggedMl > 0 ? `${formatLiters(weekHydration.avgLoggedMl)} L` : '—'}
            </div>
            <div className="small muted">{t.weekAvgWater}</div>
          </div>
          <div className="streak-tile">
            <div className="streak-val">{habits.totalCravingsDefeated}</div>
            <div className="small muted">{t.cravingsWon}</div>
          </div>
          <div className="streak-tile">
            <div className="streak-val">Lv {state.settings.progressionLevel}</div>
            <div className="small muted">{t.currentLevel}</div>
          </div>
        </div>
      </div>

      {/* Weight History */}
      <div className="card body-card">
        <h3 className="card-title" style={{ marginBottom: 8 }}>
          {t.weightHistory}
        </h3>
        <div className="weight-history-list">
          {[...sortedWeights].reverse().map((entry) => (
            <div key={entry.id} className="weight-history-row">
              <div>
                <span className="strong-text">{entry.weightKg.toFixed(1)} kg</span>
                <span className="small muted" style={{ marginLeft: 8 }}>
                  {formatShortDate(entry.dateIso, lang)}
                </span>
              </div>
              {state.weightLog.length > 1 && (
                <button
                  type="button"
                  className="icon-btn danger"
                  onClick={() => onDeleteWeight(entry.id)}
                  aria-label={t.deleteEntry}
                >
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
