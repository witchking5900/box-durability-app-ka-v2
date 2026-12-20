import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Flame,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Trash2,
  Utensils,
  X,
  Zap,
} from 'lucide-react';
import {
  BUILTIN_FOOD_ID_SET,
  BUILTIN_FOODS,
  getFoodDisplayName,
  getFoodServingLabel,
  getMergedFoodLibrary,
  scaleFoodMacros,
} from '../data/foods';
import { T } from '../i18n/translations';
import {
  AppState,
  CustomFoodCategory,
  DayLog,
  FoodCategory,
  FoodItem,
  FoodLogEntry,
  FoodUnit,
} from '../types';
import {
  calcDayNutrition,
  calcWeekNutritionSummary,
  getEffectiveWeight,
} from '../utils/calculations';
import {
  addDaysIso,
  formatShortDate,
  formatWeekRange,
  getDayIndexMon0,
  getMondayIso,
  getTodayIso,
  getWeekDates,
} from '../utils/dates';
import { createEmptyDayLog, createId } from '../utils/storage';

interface Props {
  state: AppState;
  onUpdateDayLog: (
    weekStartIso: string,
    dateIso: string,
    updater: (prev: DayLog) => DayLog
  ) => void;
  onSaveCustomFood: (food: FoodItem) => void;
  onDeleteFood: (foodId: string) => void;
  onResetBuiltInFood: (foodId: string) => void;
  onAddFoodCategory: (cat: CustomFoodCategory) => void;
  onRenameFoodCategory: (catId: string, name: string) => void;
  onDeleteFoodCategory: (catId: string) => void;
}

type CategoryFilter = 'all' | FoodCategory;

export const FoodTab: React.FC<Props> = ({
  state,
  onUpdateDayLog,
  onSaveCustomFood,
  onDeleteFood,
  onResetBuiltInFood,
  onAddFoodCategory,
  onRenameFoodCategory,
  onDeleteFoodCategory,
}) => {
  const lang = state.settings.lang;
  const t = T[lang];
  const tf = t.food;
  const currentMonday = getMondayIso(new Date());
  const todayIso = getTodayIso();

  const sortedWeekKeys = useMemo(() => Object.keys(state.weeks).sort(), [state.weeks]);
  const [selectedWeekKey, setSelectedWeekKey] = useState<string>(currentMonday);
  const activeWeekKey = state.weeks[selectedWeekKey] ? selectedWeekKey : currentMonday;
  const week = state.weeks[activeWeekKey];
  const weekDates = useMemo(() => getWeekDates(activeWeekKey), [activeWeekKey]);
  const weekIdx = sortedWeekKeys.indexOf(activeWeekKey);

  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(() =>
    activeWeekKey === currentMonday ? getDayIndexMon0(new Date()) : 0
  );

  const selectedDateIso = weekDates[selectedDayIdx] ?? weekDates[0];
  const dayLog: DayLog =
    week.days[selectedDateIso] ??
    createEmptyDayLog(selectedDateIso, state.settings.defaultBoxingMinutes);

  const weekEndIso = addDaysIso(activeWeekKey, 6);
  const effectiveWeightKg = useMemo(
    () => getEffectiveWeight(state.weightLog, weekEndIso).weightKg,
    [state.weightLog, weekEndIso]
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

  const weekNutrition = useMemo(
    () =>
      calcWeekNutritionSummary(
        week,
        state.weightLog,
        state.settings.progressionLevel,
        state.settings
      ),
    [week, state.weightLog, state.settings]
  );

  const foodLibrary = useMemo(
    () => getMergedFoodLibrary(state.customFoods, state.hiddenBuiltInFoodIds),
    [state.customFoods, state.hiddenBuiltInFoodIds]
  );

  // Library Modal State
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [catFilter, setCatFilter] = useState<CategoryFilter>('all');
  const [expandedFoodId, setExpandedFoodId] = useState<string | null>(null);
  const [scaleAmountDraft, setScaleAmountDraft] = useState<string>('');

  // Custom Category inline creator / renamer state
  const [addingCatInLib, setAddingCatInLib] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [renamingCatId, setRenamingCatId] = useState<string | null>(null);
  const [renameCatDraft, setRenameCatDraft] = useState('');
  const [addingCatInForm, setAddingCatInForm] = useState(false);
  const [formNewCatName, setFormNewCatName] = useState('');

  // Create / Edit Food Form State
  const [editorMode, setEditorMode] = useState<'none' | 'create' | 'edit'>('none');
  const [editingFoodId, setEditingFoodId] = useState<string | null>(null);
  const [fName, setFName] = useState('');
  const [fCategory, setFCategory] = useState<FoodCategory>('custom');
  const [fServingAmt, setFServingAmt] = useState('100');
  const [fUnit, setFUnit] = useState<FoodUnit>('g');
  const [fPer100, setFPer100] = useState(false);
  const [fKcal, setFKcal] = useState('');
  const [fProtein, setFProtein] = useState('');
  const [fCarbs, setFCarbs] = useState('');
  const [fFat, setFFat] = useState('');

  // Quick Estimate Modal State
  const [quickEstOpen, setQuickEstOpen] = useState(false);
  const [qName, setQName] = useState('');
  const [qKcal, setQKcal] = useState('');
  const [qProtein, setQProtein] = useState('');
  const [qCarbs, setQCarbs] = useState('');
  const [qFat, setQFat] = useState('');
  const [qSaveToLib, setQSaveToLib] = useState(false);
  const [qCategory, setQCategory] = useState<FoodCategory>('custom');

  const mutateDay = (updater: (prev: DayLog) => DayLog) => {
    onUpdateDayLog(activeWeekKey, selectedDateIso, updater);
  };

  const addFoodEntries = (entries: FoodLogEntry[]) => {
    if (entries.length === 0) return;
    mutateDay((prev) => ({
      ...prev,
      isEvenDay: false,
      foodEntries: [...prev.foodEntries, ...entries],
    }));
  };

  const handleLogFoodItem = (food: FoodItem, customAmount?: number) => {
    const amount = customAmount ?? food.servingAmount;
    const scaled = scaleFoodMacros(food, amount);
    const entry: FoodLogEntry = {
      id: createId('meal'),
      foodId: food.id,
      name: getFoodDisplayName(food, lang),
      amount: Number(amount.toFixed(1)),
      unit: food.unit,
      kcal: scaled.kcal,
      protein: scaled.protein,
      carbs: scaled.carbs,
      fat: scaled.fat,
      loggedAt: Date.now(),
    };
    addFoodEntries([entry]);
  };

  const handleLogMorningAnchor = () => {
    const ids = ['dry_oats', 'matsoni_32', 'black_coffee'];
    const entries: FoodLogEntry[] = [];
    const now = Date.now();
    ids.forEach((id, idx) => {
      const item =
        foodLibrary.find((f) => f.id === id) ?? BUILTIN_FOODS.find((f) => f.id === id);
      if (!item) return;
      entries.push({
        id: createId(`anchor${idx}`),
        foodId: item.id,
        name: getFoodDisplayName(item, lang),
        amount: item.servingAmount,
        unit: item.unit,
        kcal: item.kcal,
        protein: item.protein,
        carbs: item.carbs,
        fat: item.fat,
        loggedAt: now + idx,
      });
    });
    addFoodEntries(entries);
  };

  const handleLogProteinPatch = (foodId: 'bio_skyr' | 'cottage_cheese') => {
    const item =
      foodLibrary.find((f) => f.id === foodId) ?? BUILTIN_FOODS.find((f) => f.id === foodId);
    if (item) handleLogFoodItem(item);
  };

  const handleDeleteEntry = (entryId: string) => {
    mutateDay((prev) => ({
      ...prev,
      foodEntries: prev.foodEntries.filter((e) => e.id !== entryId),
    }));
  };

  const openCreateEditor = () => {
    setEditorMode('create');
    setEditingFoodId(null);
    setFName('');
    setFCategory(catFilter !== 'all' ? catFilter : 'custom');
    setAddingCatInForm(false);
    setFormNewCatName('');
    setFServingAmt('100');
    setFUnit('g');
    setFPer100(false);
    setFKcal('');
    setFProtein('');
    setFCarbs('0');
    setFFat('0');
  };

  const openEditEditor = (food: FoodItem) => {
    setEditorMode('edit');
    setEditingFoodId(food.id);
    setFName(getFoodDisplayName(food, lang));
    setFCategory(food.category);
    setAddingCatInForm(false);
    setFormNewCatName('');
    setFServingAmt(String(food.servingAmount));
    setFUnit(food.unit);
    setFPer100(false);
    setFKcal(String(food.kcal));
    setFProtein(String(food.protein));
    setFCarbs(String(food.carbs));
    setFFat(String(food.fat));
  };

  const handleSaveFoodForm = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fName.trim();
    const servingAmt = parseFloat(fServingAmt.replace(',', '.'));
    const rawKcal = parseFloat(fKcal.replace(',', '.'));
    const rawProt = parseFloat(fProtein.replace(',', '.')) || 0;
    const rawCarbs = parseFloat(fCarbs.replace(',', '.')) || 0;
    const rawFat = parseFloat(fFat.replace(',', '.')) || 0;

    if (!cleanName || !Number.isFinite(servingAmt) || servingAmt <= 0 || !Number.isFinite(rawKcal) || rawKcal < 0) {
      return;
    }

    const factor = fPer100 && fUnit !== 'pc' ? servingAmt / 100 : 1;
    const existingBuiltIn = editingFoodId
      ? BUILTIN_FOODS.find((b) => b.id === editingFoodId)
      : undefined;

    const item: FoodItem = {
      id: editingFoodId ?? createId('food'),
      category: fCategory,
      nameKa: lang === 'ka' ? cleanName : existingBuiltIn?.nameKa ?? cleanName,
      nameEn: lang === 'en' ? cleanName : existingBuiltIn?.nameEn ?? cleanName,
      servingAmount: Number(servingAmt.toFixed(1)),
      unit: fUnit,
      kcal: Math.round(rawKcal * factor),
      protein: Number((rawProt * factor).toFixed(1)),
      carbs: Number((rawCarbs * factor).toFixed(1)),
      fat: Number((rawFat * factor).toFixed(1)),
      isCustom: !existingBuiltIn,
    };

    onSaveCustomFood(item);
    setEditorMode('none');
    setExpandedFoodId(item.id);
    setScaleAmountDraft(String(item.servingAmount));
  };

  const handleQuickEstimateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = qName.trim();
    const kcal = parseFloat(qKcal.replace(',', '.'));
    const protein = parseFloat(qProtein.replace(',', '.')) || 0;
    const carbs = parseFloat(qCarbs.replace(',', '.')) || 0;
    const fat = parseFloat(qFat.replace(',', '.')) || 0;

    if (!cleanName || !Number.isFinite(kcal) || kcal < 0) return;

    let savedFoodId: string | undefined;
    if (qSaveToLib) {
      const newFood: FoodItem = {
        id: createId('food'),
        category: qCategory || 'custom',
        nameKa: cleanName,
        nameEn: cleanName,
        servingAmount: 1,
        unit: 'pc',
        kcal: Math.round(kcal),
        protein: Number(protein.toFixed(1)),
        carbs: Number(carbs.toFixed(1)),
        fat: Number(fat.toFixed(1)),
        isCustom: true,
      };
      onSaveCustomFood(newFood);
      savedFoodId = newFood.id;
    }

    addFoodEntries([
      {
        id: createId('meal'),
        foodId: savedFoodId,
        name: cleanName,
        amount: 1,
        unit: 'pc',
        kcal: Math.round(kcal),
        protein: Number(protein.toFixed(1)),
        carbs: Number(carbs.toFixed(1)),
        fat: Number(fat.toFixed(1)),
        loggedAt: Date.now(),
      },
    ]);

    setQName('');
    setQKcal('');
    setQProtein('');
    setQCarbs('');
    setQFat('');
    setQSaveToLib(false);
    setQCategory('custom');
    setQuickEstOpen(false);
  };

  const handleCreateCategoryInLib = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCatName.trim();
    if (!clean) return;
    const cat: CustomFoodCategory = { id: createId('cat'), name: clean };
    onAddFoodCategory(cat);
    setCatFilter(cat.id);
    setNewCatName('');
    setAddingCatInLib(false);
  };

  const handleCreateCategoryInForm = () => {
    const clean = formNewCatName.trim();
    if (!clean) return;
    const cat: CustomFoodCategory = { id: createId('cat'), name: clean };
    onAddFoodCategory(cat);
    setFCategory(cat.id);
    setFormNewCatName('');
    setAddingCatInForm(false);
  };

  const activeCustomCategory = useMemo(
    () => state.customFoodCategories.find((c) => c.id === catFilter) ?? null,
    [state.customFoodCategories, catFilter]
  );

  const filteredLibrary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return foodLibrary.filter((item) => {
      if (catFilter !== 'all' && item.category !== catFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.nameKa.toLowerCase().includes(q) || item.nameEn.toLowerCase().includes(q)
      );
    });
  }, [foodLibrary, searchQuery, catFilter]);

  const unitText = (u: FoodUnit) =>
    u === 'ml'
      ? lang === 'ka'
        ? 'მლ'
        : 'ml'
      : u === 'pc'
      ? lang === 'ka'
        ? 'ც.'
        : 'pc'
      : lang === 'ka'
      ? 'გ'
      : 'g';

  const kcalPct = Math.min(
    100,
    Math.round((dayNutrition.intakeKcal / Math.max(1, state.settings.calorieTarget)) * 100)
  );
  const kcalOver = dayNutrition.intakeKcal > state.settings.calorieTarget;

  const protPct = Math.min(
    100,
    Math.round((dayNutrition.protein / Math.max(1, state.settings.proteinFloor)) * 100)
  );

  return (
    <div className="tab-content">
      {/* Week Nav + 7-Day Selector */}
      <div className="card food-week-card">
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
              {t.weekdaysFull[selectedDayIdx]} • {formatShortDate(selectedDateIso, lang)}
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

        <div className="day-strip" style={{ marginTop: 10 }}>
          {weekDates.map((iso, idx) => {
            const log = week.days[iso];
            const n = calcDayNutrition(
              log,
              effectiveWeightKg,
              state.settings.progressionLevel,
              state.settings
            );
            const isToday = iso === todayIso;
            const isSelected = idx === selectedDayIdx;

            return (
              <button
                key={iso}
                type="button"
                className={`day-pill ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                onClick={() => setSelectedDayIdx(idx)}
              >
                <span className="day-pill-name">{t.weekdaysShort[idx]}</span>
                <span className="day-pill-kcal">
                  {n.isTracked ? n.intakeKcal : log?.isEvenDay ? '≈' : '–'}
                </span>
                <span className="day-pill-dots">
                  {n.proteinHit && <span className="dot dot-done" />}
                  {n.isTracked && !n.proteinHit && <span className="dot dot-amber" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Daily Calorie Ceiling & Protein Floor Dashboard */}
      <div className="card food-hero-card">
        <div className="card-header-row">
          <div className="row-gap-sm">
            <Utensils size={18} className="accent-primary" />
            <h3 className="card-title">{tf.title}</h3>
          </div>
          {dayNutrition.isEven && <span className="pill pill-info">{tf.evenModeBadge}</span>}
        </div>

        {/* Calorie Progress */}
        <div className="macro-bar-block">
          <div className="card-header-row">
            <span className="small strong-text">{tf.intakeLabel}</span>
            <span className={`small strong-text ${kcalOver ? 'accent-primary' : ''}`}>
              {dayNutrition.intakeKcal} / {state.settings.calorieTarget} kcal
            </span>
          </div>
          <div className="macro-track">
            <div
              className={`macro-fill ${kcalOver ? 'fill-danger' : 'fill-info'}`}
              style={{ width: `${kcalPct}%` }}
            />
          </div>
          <div className="card-header-row small muted" style={{ marginTop: 3 }}>
            <span>
              {tf.carbsShort}: {dayNutrition.carbs}g • {tf.fatShort}: {dayNutrition.fat}g
            </span>
            <span>
              {kcalOver
                ? `${tf.overBy} ${Math.abs(dayNutrition.kcalRemaining)} kcal`
                : `${dayNutrition.kcalRemaining} kcal ${t.week.waterLeft}`}
            </span>
          </div>
        </div>

        {/* Protein Progress */}
        <div className="macro-bar-block">
          <div className="card-header-row">
            <span className="small strong-text">{tf.proteinLabel}</span>
            <span
              className={`small strong-text ${
                dayNutrition.proteinHit ? 'accent-success' : 'accent-amber'
              }`}
            >
              {dayNutrition.protein} / {state.settings.proteinFloor} g
            </span>
          </div>
          <div className="macro-track">
            <div
              className={`macro-fill ${dayNutrition.proteinHit ? 'fill-success' : 'fill-amber'}`}
              style={{ width: `${protPct}%` }}
            />
          </div>
          <div className="card-header-row small muted" style={{ marginTop: 3 }}>
            <span>
              {dayNutrition.proteinHit
                ? tf.floorHit
                : `${dayNutrition.proteinRemaining} ${tf.leftG}`}
            </span>
            <span>{protPct}%</span>
          </div>
        </div>

        {/* Energy Balance & Deficit Ledger */}
        <div className="ledger-box">
          <div className="card-header-row" style={{ marginBottom: 6 }}>
            <div className="row-gap-sm">
              <Flame size={15} className="accent-primary" />
              <span className="small strong-text">{tf.ledgerTitle}</span>
            </div>
            <span className="small muted">{effectiveWeightKg.toFixed(1)} kg</span>
          </div>

          <div className="ledger-equation-grid">
            <div className="ledger-cell">
              <div className="small muted">{tf.baseline}</div>
              <strong>{dayNutrition.baselineKcal}</strong>
            </div>
            <div className="ledger-op">+</div>
            <div className="ledger-cell">
              <div className="small muted">{tf.active}</div>
              <strong className="accent-info">{dayNutrition.activeKcal}</strong>
            </div>
            <div className="ledger-op">=</div>
            <div className="ledger-cell">
              <div className="small muted">{tf.estTdee}</div>
              <strong>{dayNutrition.estimatedTdee}</strong>
            </div>
          </div>

          <div className="ledger-result-row">
            {dayNutrition.isTracked ? (
              <div className="row-gap-sm">
                <span className="small muted">
                  {dayNutrition.deficitKcal >= 0 ? tf.netDeficit : tf.netSurplus}:
                </span>
                <span
                  className={`deficit-badge ${
                    dayNutrition.deficitKcal >= 0 ? 'deficit-pos' : 'deficit-neg'
                  }`}
                >
                  {dayNutrition.deficitKcal >= 0
                    ? `−${dayNutrition.deficitKcal} kcal`
                    : `+${Math.abs(dayNutrition.deficitKcal)} kcal`}
                </span>
              </div>
            ) : (
              <span className="small muted">{tf.evenModeBadge} (0 kcal)</span>
            )}

            <button
              type="button"
              className={`compact-btn ${dayLog.isEvenDay ? 'even-active-btn' : ''}`}
              onClick={() => mutateDay((prev) => ({ ...prev, isEvenDay: !prev.isEvenDay }))}
            >
              {dayLog.isEvenDay ? tf.evenDayActive : tf.markEvenDay}
            </button>
          </div>
        </div>

        {/* High-Output Under-Fueling Guardrail */}
        {dayNutrition.underFuelRisk && (
          <div className="alert-banner" style={{ marginTop: 10 }}>
            <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div className="strong-text small">{tf.underFuelTitle}</div>
              <div className="small">{tf.underFuelDesc}</div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Combos, Protein Patches & Add Buttons */}
      <div className="card">
        <div className="card-header-row" style={{ marginBottom: 10 }}>
          <div className="row-gap-sm">
            <Zap size={17} className="accent-amber" />
            <h3 className="card-title">{tf.quickCombosTitle}</h3>
          </div>
        </div>

        <div className="food-primary-actions">
          <button
            type="button"
            className="btn primary"
            onClick={() => {
              setEditorMode('none');
              setExpandedFoodId(null);
              setLibraryOpen(true);
            }}
          >
            <Plus size={17} /> {tf.addFromLibrary}
          </button>
          <button
            type="button"
            className="btn secondary"
            onClick={() => setQuickEstOpen(true)}
          >
            <Sparkles size={16} /> {tf.quickEstimate}
          </button>
        </div>

        {/* 1-Tap Morning Anchor Combo */}
        <button
          type="button"
          className="combo-btn"
          onClick={handleLogMorningAnchor}
        >
          <Coffee size={18} className="accent-amber" />
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div className="strong-text small">{tf.morningAnchor}</div>
            <div className="small muted">{tf.morningAnchorSub}</div>
          </div>
          <span className="pill pill-amber">+17g P</span>
        </button>

        {/* Smart Fast Protein Patches when below protein floor */}
        {!dayNutrition.proteinHit && (
          <div style={{ marginTop: 10 }}>
            <div className="small muted" style={{ marginBottom: 6 }}>
              {tf.proteinPatchTitle}:
            </div>
            <div className="quick-chips-row" style={{ marginTop: 0 }}>
              <button
                type="button"
                className="quick-chip protein-patch-chip"
                onClick={() => handleLogProteinPatch('bio_skyr')}
              >
                + Bio-Skyr (150 kcal • 27.5g P)
              </button>
              <button
                type="button"
                className="quick-chip protein-patch-chip"
                onClick={() => handleLogProteinPatch('cottage_cheese')}
              >
                + {lang === 'ka' ? 'ხაჭო 200გ' : 'Cottage Cheese 200g'} (220 kcal • 32g P)
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Logged Foods for Selected Day */}
      <div className="card">
        <div className="card-header-row" style={{ marginBottom: 8 }}>
          <h3 className="card-title">{tf.loggedMealsTitle}</h3>
          <span className="small muted">
            {dayLog.foodEntries.length} • {dayNutrition.intakeKcal} kcal
          </span>
        </div>

        {dayLog.foodEntries.length === 0 ? (
          <p className="small muted" style={{ margin: '6px 0 0' }}>
            {tf.noMealsYet}
          </p>
        ) : (
          <div className="meal-log-list">
            {dayLog.foodEntries.map((entry) => (
              <div key={entry.id} className="meal-log-row">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="strong-text small">{entry.name}</div>
                  <div className="small muted">
                    {entry.amount} {unitText(entry.unit)} •{' '}
                    <strong style={{ color: 'var(--text)' }}>{entry.kcal} kcal</strong> •{' '}
                    <span className="accent-success">{entry.protein}g P</span> / {entry.carbs}g C /{' '}
                    {entry.fat}g F
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn danger"
                  onClick={() => handleDeleteEntry(entry.id)}
                  aria-label={tf.deleteBtn}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Weekly Rolling Ledger */}
      <div className="card">
        <div className="card-header-row" style={{ marginBottom: 10 }}>
          <h3 className="card-title">{tf.weeklyLedgerTitle}</h3>
          <span className="pill pill-info">
            {weekNutrition.loggedDays}/7 {tf.loggedDays}
          </span>
        </div>

        <div className="week-ledger-grid">
          <div className="streak-tile">
            <div className="streak-val">
              {weekNutrition.loggedDays > 0 ? `${weekNutrition.avgIntakeKcal}` : '—'}
            </div>
            <div className="small muted">{tf.avgIntake} (kcal)</div>
          </div>
          <div className="streak-tile">
            <div className="streak-val accent-success">
              {weekNutrition.loggedDays > 0 ? `${weekNutrition.avgProtein} g` : '—'}
            </div>
            <div className="small muted">
              {tf.avgProtein} ({weekNutrition.proteinFloorHits}✓)
            </div>
          </div>
          <div className="streak-tile">
            <div
              className={`streak-val ${
                weekNutrition.rollingDeficitKcal >= 0 ? 'accent-primary' : 'accent-amber'
              }`}
            >
              {weekNutrition.loggedDays > 0
                ? `${weekNutrition.rollingDeficitKcal >= 0 ? '−' : '+'}${Math.abs(
                    weekNutrition.rollingDeficitKcal
                  )}`
                : '—'}
            </div>
            <div className="small muted">{tf.rollingDeficit} (kcal)</div>
          </div>
          <div className="streak-tile">
            <div className="streak-val accent-info">
              {weekNutrition.loggedDays > 0
                ? `${weekNutrition.estimatedFatDeltaKg >= 0 ? '−' : '+'}${Math.abs(
                    weekNutrition.estimatedFatDeltaKg
                  )} kg`
                : '—'}
            </div>
            <div className="small muted">{tf.estFatTrend}</div>
          </div>
        </div>
        <p className="small muted" style={{ margin: '8px 0 0' }}>
          {tf.evenDayHint}
        </p>
      </div>

      {/* OFFLINE FOOD LIBRARY & CUSTOM FOOD CREATOR MODAL */}
      {libraryOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card food-lib-modal">
            <div className="modal-header">
              <h3 className="modal-title">
                {editorMode === 'create'
                  ? tf.createFoodTitle
                  : editorMode === 'edit'
                  ? tf.editFoodTitle
                  : tf.libraryTitle}
              </h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => {
                  if (editorMode !== 'none') setEditorMode('none');
                  else setLibraryOpen(false);
                }}
              >
                <X size={18} />
              </button>
            </div>

            {editorMode === 'none' ? (
              <>
                <div className="lib-search-row">
                  <div className="search-input-wrap">
                    <Search size={15} className="muted" />
                    <input
                      type="text"
                      className="search-input-bare"
                      placeholder={tf.searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button
                    type="button"
                    className="btn primary small-btn"
                    onClick={openCreateEditor}
                  >
                    {tf.newFoodBtn}
                  </button>
                </div>

                <div className="cat-chips-row">
                  {(
                    [
                      ['all', tf.catAll],
                      ['staples', tf.catStaples],
                      ['georgian', tf.catGeorgian],
                      ['treats', tf.catTreats],
                      ['custom', tf.catCustom],
                      ...state.customFoodCategories.map((c) => [c.id, c.name] as [CategoryFilter, string]),
                    ] as [CategoryFilter, string][]
                  ).map(([cat, label]) => (
                    <button
                      key={cat}
                      type="button"
                      className={`cat-chip ${catFilter === cat ? 'active' : ''}`}
                      onClick={() => {
                        setCatFilter(cat);
                        setRenamingCatId(null);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`cat-chip add-cat-chip ${addingCatInLib ? 'active' : ''}`}
                    onClick={() => {
                      setAddingCatInLib((v) => !v);
                      setNewCatName('');
                    }}
                  >
                    {tf.addCategoryBtn}
                  </button>
                </div>

                {addingCatInLib && (
                  <form className="inline-cat-bar" onSubmit={handleCreateCategoryInLib}>
                    <input
                      type="text"
                      className="text-input"
                      placeholder={tf.newCategoryPlaceholder}
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="btn primary small-btn"
                      disabled={!newCatName.trim()}
                    >
                      {tf.saveCategoryBtn}
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setAddingCatInLib(false)}
                      aria-label={t.week.cancel}
                    >
                      <X size={16} />
                    </button>
                  </form>
                )}

                {activeCustomCategory && !addingCatInLib && (
                  <div className="cat-manage-bar">
                    {renamingCatId === activeCustomCategory.id ? (
                      <form
                        className="inline-cat-bar"
                        style={{ flex: 1, margin: 0 }}
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (renameCatDraft.trim()) {
                            onRenameFoodCategory(activeCustomCategory.id, renameCatDraft.trim());
                            setRenamingCatId(null);
                          }
                        }}
                      >
                        <input
                          type="text"
                          className="text-input"
                          value={renameCatDraft}
                          onChange={(e) => setRenameCatDraft(e.target.value)}
                          autoFocus
                        />
                        <button type="submit" className="btn success-btn small-btn">
                          <Check size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => setRenamingCatId(null)}
                        >
                          <X size={15} />
                        </button>
                      </form>
                    ) : (
                      <>
                        <span className="small strong-text">{activeCustomCategory.name}</span>
                        <div className="row-gap-sm">
                          <button
                            type="button"
                            className="compact-btn"
                            onClick={() => {
                              setRenamingCatId(activeCustomCategory.id);
                              setRenameCatDraft(activeCustomCategory.name);
                            }}
                          >
                            <Pencil size={13} /> {tf.renameCategoryBtn}
                          </button>
                          <button
                            type="button"
                            className="icon-btn danger"
                            onClick={() => {
                              onDeleteFoodCategory(activeCustomCategory.id);
                              setCatFilter('all');
                            }}
                            aria-label={tf.deleteCategoryBtn}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}

                <div className="food-lib-list">
                  {filteredLibrary.length === 0 && (
                    <div className="cat-empty-box">
                      <div className="small muted">{tf.categoryEmptyHint}</div>
                      <button
                        type="button"
                        className="btn primary small-btn"
                        onClick={openCreateEditor}
                      >
                        {tf.newFoodBtn}
                      </button>
                    </div>
                  )}
                  {filteredLibrary.map((food) => {
                    const isOpen = expandedFoodId === food.id;
                    const parsedAmt = parseFloat(scaleAmountDraft.replace(',', '.'));
                    const activeAmt =
                      isOpen && Number.isFinite(parsedAmt) && parsedAmt > 0
                        ? parsedAmt
                        : food.servingAmount;
                    const preview = scaleFoodMacros(food, activeAmt);
                    const isBuiltIn = BUILTIN_FOOD_ID_SET.has(food.id);
                    const isOverriddenBuiltIn =
                      isBuiltIn && state.customFoods.some((c) => c.id === food.id);

                    return (
                      <div key={food.id} className={`lib-food-item ${isOpen ? 'expanded' : ''}`}>
                        <div
                          className="lib-food-head"
                          onClick={() => {
                            if (isOpen) {
                              setExpandedFoodId(null);
                            } else {
                              setExpandedFoodId(food.id);
                              setScaleAmountDraft(String(food.servingAmount));
                            }
                          }}
                        >
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="strong-text small">
                              {getFoodDisplayName(food, lang)}
                            </div>
                            <div className="small muted">
                              {getFoodServingLabel(food, lang)} •{' '}
                              <strong>{food.kcal} kcal</strong> •{' '}
                              <span className="accent-success">{food.protein}g P</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn primary small-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLogFoodItem(food);
                            }}
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        {isOpen && (
                          <div className="lib-food-scaler">
                            <div className="scaler-row">
                              <label className="small muted">{tf.amountLabel}:</label>
                              <div className="row-gap-sm">
                                <input
                                  type="number"
                                  inputMode="decimal"
                                  className="text-input scaler-input"
                                  value={scaleAmountDraft}
                                  onChange={(e) => setScaleAmountDraft(e.target.value)}
                                />
                                <span className="small strong-text">{unitText(food.unit)}</span>
                              </div>
                            </div>

                            <div className="quick-chips-row" style={{ marginTop: 6 }}>
                              {[0.5, 1, 1.5, 2].map((mult) => (
                                <button
                                  key={mult}
                                  type="button"
                                  className="quick-chip"
                                  onClick={() =>
                                    setScaleAmountDraft(
                                      String(Number((food.servingAmount * mult).toFixed(1)))
                                    )
                                  }
                                >
                                  {mult}×
                                </button>
                              ))}
                            </div>

                            <div className="scaler-preview small">
                              <strong>{preview.kcal} kcal</strong> •{' '}
                              <span className="accent-success">{preview.protein}g P</span> •{' '}
                              {preview.carbs}g C • {preview.fat}g F
                            </div>

                            <div className="scaler-actions">
                              <div className="row-gap-sm">
                                <button
                                  type="button"
                                  className="icon-btn"
                                  onClick={() => openEditEditor(food)}
                                  aria-label={tf.editBtn}
                                >
                                  <Pencil size={14} />
                                </button>
                                {isOverriddenBuiltIn && (
                                  <button
                                    type="button"
                                    className="icon-btn"
                                    onClick={() => onResetBuiltInFood(food.id)}
                                    aria-label={tf.resetBuiltInBtn}
                                  >
                                    <RotateCcw size={14} />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  className="icon-btn danger"
                                  onClick={() => {
                                    onDeleteFood(food.id);
                                    setExpandedFoodId(null);
                                  }}
                                  aria-label={tf.deleteBtn}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>

                              <button
                                type="button"
                                className="btn success-btn small-btn"
                                onClick={() => {
                                  handleLogFoodItem(food, activeAmt);
                                  setExpandedFoodId(null);
                                }}
                              >
                                <Check size={15} /> {tf.addBtn} ({preview.kcal} kcal)
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              /* CREATE / EDIT CUSTOM FOOD FORM */
              <form className="food-editor-form" onSubmit={handleSaveFoodForm}>
                <label className="mini-field">
                  <span className="small muted">{tf.foodNamePlaceholder}</span>
                  <input
                    type="text"
                    className="text-input"
                    required
                    value={fName}
                    placeholder={tf.foodNamePlaceholder}
                    onChange={(e) => setFName(e.target.value)}
                  />
                </label>

                <div className="settings-grid-2">
                  <div className="mini-field">
                    <span className="small muted">{tf.categoryLabel}</span>
                    <div className="select-with-add">
                      <select
                        className="text-input"
                        value={fCategory}
                        onChange={(e) => setFCategory(e.target.value)}
                      >
                        <option value="custom">{tf.catCustom}</option>
                        <option value="staples">{tf.catStaples}</option>
                        <option value="georgian">{tf.catGeorgian}</option>
                        <option value="treats">{tf.catTreats}</option>
                        {state.customFoodCategories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => {
                          setAddingCatInForm((v) => !v);
                          setFormNewCatName('');
                        }}
                        aria-label={tf.addCategoryBtn}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <label className="mini-field">
                    <span className="small muted">{tf.unitLabel}</span>
                    <select
                      className="text-input"
                      value={fUnit}
                      onChange={(e) => setFUnit(e.target.value as FoodUnit)}
                    >
                      <option value="g">{lang === 'ka' ? 'გრამი (გ)' : 'Grams (g)'}</option>
                      <option value="ml">{lang === 'ka' ? 'მილილიტრი (მლ)' : 'Milliliters (ml)'}</option>
                      <option value="pc">{lang === 'ka' ? 'ცალი / პორცია' : 'Piece / Serving'}</option>
                    </select>
                  </label>
                </div>

                {addingCatInForm && (
                  <div className="inline-cat-bar">
                    <input
                      type="text"
                      className="text-input"
                      placeholder={tf.newCategoryPlaceholder}
                      value={formNewCatName}
                      onChange={(e) => setFormNewCatName(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn primary small-btn"
                      disabled={!formNewCatName.trim()}
                      onClick={handleCreateCategoryInForm}
                    >
                      {tf.saveCategoryBtn}
                    </button>
                  </div>
                )}

                <label className="mini-field">
                  <span className="small muted">
                    {tf.servingAmountLabel} ({unitText(fUnit)})
                  </span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    className="text-input"
                    required
                    value={fServingAmt}
                    onChange={(e) => setFServingAmt(e.target.value)}
                  />
                </label>

                {fUnit !== 'pc' && (
                  <label className="switch-row">
                    <div>
                      <div className="strong-text small">{tf.per100gToggle}</div>
                      <div className="small muted">{tf.per100gHint}</div>
                    </div>
                    <input
                      type="checkbox"
                      className="toggle-checkbox"
                      checked={fPer100}
                      onChange={(e) => setFPer100(e.target.checked)}
                    />
                  </label>
                )}

                <div className="settings-grid-2">
                  <label className="mini-field">
                    <span className="small muted">{tf.caloriesLabel}</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="any"
                      className="text-input"
                      required
                      value={fKcal}
                      placeholder="0"
                      onChange={(e) => setFKcal(e.target.value)}
                    />
                  </label>
                  <label className="mini-field">
                    <span className="small muted">{tf.proteinGLabel}</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="any"
                      className="text-input"
                      value={fProtein}
                      placeholder="0"
                      onChange={(e) => setFProtein(e.target.value)}
                    />
                  </label>
                  <label className="mini-field">
                    <span className="small muted">{tf.carbsGLabel}</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="any"
                      className="text-input"
                      value={fCarbs}
                      placeholder="0"
                      onChange={(e) => setFCarbs(e.target.value)}
                    />
                  </label>
                  <label className="mini-field">
                    <span className="small muted">{tf.fatGLabel}</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="any"
                      className="text-input"
                      value={fFat}
                      placeholder="0"
                      onChange={(e) => setFFat(e.target.value)}
                    />
                  </label>
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => setEditorMode('none')}
                  >
                    {t.week.cancel}
                  </button>
                  <button type="submit" className="btn primary">
                    {tf.saveFoodBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* QUICK ESTIMATE MODAL (Restaurant / Range Entries) */}
      {quickEstOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3 className="modal-title">{tf.quickEstTitle}</h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setQuickEstOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form className="food-editor-form" onSubmit={handleQuickEstimateSubmit}>
              <label className="mini-field">
                <span className="small muted">{tf.quickEstNamePlaceholder}</span>
                <input
                  type="text"
                  className="text-input"
                  required
                  placeholder={tf.quickEstNamePlaceholder}
                  value={qName}
                  onChange={(e) => setQName(e.target.value)}
                />
              </label>

              <div className="settings-grid-2">
                <label className="mini-field">
                  <span className="small muted">{tf.caloriesLabel}</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    className="text-input"
                    required
                    placeholder="450"
                    value={qKcal}
                    onChange={(e) => setQKcal(e.target.value)}
                  />
                </label>
                <label className="mini-field">
                  <span className="small muted">{tf.proteinGLabel}</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    className="text-input"
                    placeholder="25"
                    value={qProtein}
                    onChange={(e) => setQProtein(e.target.value)}
                  />
                </label>
                <label className="mini-field">
                  <span className="small muted">{tf.carbsGLabel}</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    className="text-input"
                    placeholder="0"
                    value={qCarbs}
                    onChange={(e) => setQCarbs(e.target.value)}
                  />
                </label>
                <label className="mini-field">
                  <span className="small muted">{tf.fatGLabel}</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    className="text-input"
                    placeholder="0"
                    value={qFat}
                    onChange={(e) => setQFat(e.target.value)}
                  />
                </label>
              </div>

              <label className="switch-row">
                <span className="small strong-text">{tf.saveToLibraryCheck}</span>
                <input
                  type="checkbox"
                  className="toggle-checkbox"
                  checked={qSaveToLib}
                  onChange={(e) => setQSaveToLib(e.target.checked)}
                />
              </label>

              {qSaveToLib && (
                <label className="mini-field">
                  <span className="small muted">{tf.categoryLabel}</span>
                  <select
                    className="text-input"
                    value={qCategory}
                    onChange={(e) => setQCategory(e.target.value)}
                  >
                    <option value="custom">{tf.catCustom}</option>
                    <option value="staples">{tf.catStaples}</option>
                    <option value="georgian">{tf.catGeorgian}</option>
                    <option value="treats">{tf.catTreats}</option>
                    {state.customFoodCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setQuickEstOpen(false)}
                >
                  {t.week.cancel}
                </button>
                <button type="submit" className="btn primary">
                  {tf.logEntryBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
