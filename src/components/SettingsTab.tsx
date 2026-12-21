import React, { useEffect, useState } from 'react';
import {
  Bell,
  Calendar,
  ClipboardCopy,
  Download,
  Globe,
  Sliders,
  Upload,
  Utensils,
  X,
} from 'lucide-react';
import { T } from '../i18n/translations';
import {
  AppSettings,
  AppState,
  Lang,
  ProgressionLevel,
  SchedulePreset,
  ThemePreference,
} from '../types';
import {
  checkNotificationPermission,
  isNativeAndroid,
  requestNotificationPermission,
  scheduleTestNotification,
} from '../utils/notifications';
import { validateImportedState } from '../utils/storage';

interface Props {
  state: AppState;
  scheduledCount: number;
  onUpdateSettings: (patch: Partial<AppSettings>, rebuildCurrentWeek?: boolean) => void;
  onImportState: (next: AppState) => void;
  onForceResyncNotifications: () => void;
}

export const SettingsTab: React.FC<Props> = ({
  state,
  scheduledCount,
  onUpdateSettings,
  onImportState,
  onForceResyncNotifications,
}) => {
  const lang = state.settings.lang;
  const t = T[lang].settings;
  const weekdaysShort = T[lang].weekdaysShort;

  const [permStatus, setPermStatus] = useState<'granted' | 'denied' | 'prompt' | 'web'>('web');
  const [statusMsg, setStatusMsg] = useState('');
  const [pasteModalOpen, setPasteModalOpen] = useState(false);
  const [pasteJson, setPasteJson] = useState('');

  useEffect(() => {
    checkNotificationPermission().then(setPermStatus);
  }, []);

  const applyPreset = (preset: SchedulePreset) => {
    if (preset === 'uni_2day') {
      onUpdateSettings({ preset, boxingDays: [1, 3] }, true);
    } else if (preset === 'feb_3day') {
      onUpdateSettings({ preset, boxingDays: [0, 2, 4] }, true);
    }
  };

  const toggleCustomBoxingDay = (dayIdx: number) => {
    const exists = state.settings.boxingDays.includes(dayIdx);
    const nextDays = exists
      ? state.settings.boxingDays.filter((d) => d !== dayIdx)
      : [...state.settings.boxingDays, dayIdx].sort((a, b) => a - b);
    if (nextDays.length === 0) return;

    const isUni = nextDays.length === 2 && nextDays[0] === 1 && nextDays[1] === 3;
    const isFeb =
      nextDays.length === 3 && nextDays[0] === 0 && nextDays[1] === 2 && nextDays[2] === 4;
    const preset: SchedulePreset = isUni ? 'uni_2day' : isFeb ? 'feb_3day' : 'custom';

    onUpdateSettings({ preset, boxingDays: nextDays }, true);
  };

  const handleEnableNotifications = async () => {
    const ok = await requestNotificationPermission(lang);
    setPermStatus(ok ? 'granted' : 'denied');
    if (ok) {
      onForceResyncNotifications();
      setStatusMsg(t.msgNotifOn);
    } else {
      setStatusMsg(t.msgNotifDenied);
    }
  };

  const handleTestNotification = async () => {
    const res = await scheduleTestNotification(lang);
    setStatusMsg(res.message);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `box-durability-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(t.msgExported);
  };

  const handleCopyBackup = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(state));
      setStatusMsg(t.msgCopied);
    } catch {
      setStatusMsg(t.msgCopyFail);
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = validateImportedState(String(reader.result || ''));
      if (!parsed) {
        setStatusMsg(t.msgInvalidJson);
      } else {
        onImportState(parsed);
        setStatusMsg(t.msgRestored);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleRestorePaste = () => {
    const parsed = validateImportedState(pasteJson.trim());
    if (!parsed) {
      setStatusMsg(t.msgInvalidJson);
      return;
    }
    onImportState(parsed);
    setPasteJson('');
    setPasteModalOpen(false);
    setStatusMsg(t.msgRestored);
  };

  const permLabel =
    permStatus === 'granted'
      ? t.permGranted
      : permStatus === 'denied'
      ? t.permDenied
      : permStatus === 'prompt'
      ? t.permPrompt
      : t.permWeb;

  return (
    <div className="tab-content">
      {statusMsg && (
        <div className="card status-toast">
          <span className="small">{statusMsg}</span>
          <button type="button" className="icon-btn" onClick={() => setStatusMsg('')}>
            <X size={15} />
          </button>
        </div>
      )}

      {/* One-Tap Schedule Preset Switcher */}
      <div className="card settings-card">
        <div className="row-gap-sm" style={{ marginBottom: 10 }}>
          <Calendar size={18} className="accent-primary" />
          <h3 className="card-title">{t.scheduleTitle}</h3>
        </div>

        <div className="preset-stack">
          <button
            type="button"
            className={`preset-btn ${state.settings.preset === 'uni_2day' ? 'active' : ''}`}
            onClick={() => applyPreset('uni_2day')}
          >
            <div className="strong-text">{t.presetUni}</div>
            <div className="small muted">{t.presetUniDesc}</div>
          </button>

          <button
            type="button"
            className={`preset-btn ${state.settings.preset === 'feb_3day' ? 'active' : ''}`}
            onClick={() => applyPreset('feb_3day')}
          >
            <div className="strong-text">{t.presetFeb}</div>
            <div className="small muted">{t.presetFebDesc}</div>
          </button>
        </div>

        <div className="small muted" style={{ marginTop: 12, marginBottom: 6 }}>
          {t.customDaysLabel}
        </div>
        <div className="weekday-toggle-row">
          {weekdaysShort.map((label, idx) => {
            const active = state.settings.boxingDays.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                className={`weekday-chip ${active ? 'active' : ''}`}
                onClick={() => toggleCustomBoxingDay(idx)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Profile & Calibration */}
      <div className="card settings-card">
        <div className="row-gap-sm" style={{ marginBottom: 10 }}>
          <Sliders size={18} className="accent-info" />
          <h3 className="card-title">{t.profileTitle}</h3>
        </div>

        <div className="settings-grid-2">
          <label className="mini-field">
            <span className="small muted">{t.heightCm}</span>
            <input
              type="number"
              inputMode="numeric"
              className="text-input"
              value={state.settings.heightCm}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                if (Number.isFinite(v) && v >= 120 && v <= 230) {
                  onUpdateSettings({ heightCm: v });
                }
              }}
            />
          </label>
          <label className="mini-field">
            <span className="small muted">{t.defaultBoxingMin}</span>
            <input
              type="number"
              inputMode="numeric"
              className="text-input"
              value={state.settings.defaultBoxingMinutes}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                if (Number.isFinite(v) && v >= 15 && v <= 120) {
                  onUpdateSettings({ defaultBoxingMinutes: v });
                }
              }}
            />
          </label>
        </div>

        <div style={{ marginTop: 12 }}>
          <div className="small muted" style={{ marginBottom: 6 }}>
            {t.progressionLevel}
          </div>
          <div className="segmented-row">
            {([1, 2, 3] as ProgressionLevel[]).map((lv) => (
              <button
                key={lv}
                type="button"
                className={`seg-btn ${state.settings.progressionLevel === lv ? 'active' : ''}`}
                onClick={() => onUpdateSettings({ progressionLevel: lv })}
              >
                Lv {lv}
              </button>
            ))}
          </div>
        </div>

        <label className="switch-row" style={{ marginTop: 14 }}>
          <div>
            <div className="strong-text small">{t.snackEquivToggle}</div>
            <div className="small muted">{t.snackEquivSub}</div>
          </div>
          <input
            type="checkbox"
            className="toggle-checkbox"
            checked={state.settings.showSnackEquivalents}
            onChange={(e) => onUpdateSettings({ showSnackEquivalents: e.target.checked })}
          />
        </label>

        <label className="switch-row" style={{ marginTop: 12 }}>
          <div>
            <div className="strong-text small">{t.timerSoundToggle}</div>
            <div className="small muted">{t.timerSoundSub}</div>
          </div>
          <input
            type="checkbox"
            className="toggle-checkbox"
            checked={state.settings.timerSoundEnabled}
            onChange={(e) => onUpdateSettings({ timerSoundEnabled: e.target.checked })}
          />
        </label>
      </div>

      {/* Nutrition & Deficit Targets */}
      <div className="card settings-card">
        <div className="row-gap-sm" style={{ marginBottom: 10 }}>
          <Utensils size={18} className="accent-primary" />
          <h3 className="card-title">{t.nutritionTitle}</h3>
        </div>

        <div className="settings-grid-2">
          <label className="mini-field">
            <span className="small muted">{t.calorieCeiling}</span>
            <input
              type="number"
              inputMode="numeric"
              className="text-input"
              value={state.settings.calorieTarget}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                if (Number.isFinite(v) && v >= 1200 && v <= 5000) {
                  onUpdateSettings({ calorieTarget: v });
                }
              }}
            />
          </label>
          <label className="mini-field">
            <span className="small muted">{t.proteinFloorG}</span>
            <input
              type="number"
              inputMode="numeric"
              className="text-input"
              value={state.settings.proteinFloor}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                if (Number.isFinite(v) && v >= 60 && v <= 320) {
                  onUpdateSettings({ proteinFloor: v });
                }
              }}
            />
          </label>
          <label className="mini-field">
            <span className="small muted">{t.baselineKcal}</span>
            <input
              type="number"
              inputMode="numeric"
              className="text-input"
              value={state.settings.baselineKcal}
              onChange={(e) => {
                const v = parseInt(e.target.value, 10);
                if (Number.isFinite(v) && v >= 1200 && v <= 4000) {
                  onUpdateSettings({ baselineKcal: v });
                }
              }}
            />
          </label>
          <label className="mini-field">
            <span className="small muted">{t.goalWeightKg}</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.5"
              className="text-input"
              value={state.settings.goalWeightKg}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                if (Number.isFinite(v) && v >= 45 && v <= 160) {
                  onUpdateSettings({ goalWeightKg: v });
                }
              }}
            />
          </label>
        </div>

        <label className="switch-row" style={{ marginTop: 12 }}>
          <div>
            <div className="strong-text small">{t.adaptBaselineToggle}</div>
            <div className="small muted">{t.adaptBaselineSub}</div>
          </div>
          <input
            type="checkbox"
            className="toggle-checkbox"
            checked={state.settings.adaptBaselineToWeight}
            onChange={(e) => onUpdateSettings({ adaptBaselineToWeight: e.target.checked })}
          />
        </label>
      </div>

      {/* Language & Theme */}
      <div className="card settings-card">
        <div className="row-gap-sm" style={{ marginBottom: 10 }}>
          <Globe size={18} className="accent-success" />
          <h3 className="card-title">{t.appearanceTitle}</h3>
        </div>

        <div className="small muted" style={{ marginBottom: 6 }}>
          {t.language}
        </div>
        <div className="segmented-row" style={{ marginBottom: 12 }}>
          {(['ka', 'en'] as Lang[]).map((code) => (
            <button
              key={code}
              type="button"
              className={`seg-btn ${state.settings.lang === code ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ lang: code })}
            >
              {code === 'ka' ? 'ქართული (KA)' : 'English (EN)'}
            </button>
          ))}
        </div>

        <div className="small muted" style={{ marginBottom: 6 }}>
          {t.theme}
        </div>
        <div className="segmented-row">
          {(
            [
              ['dark', t.themeDark],
              ['light', t.themeLight],
              ['auto', t.themeAuto],
            ] as [ThemePreference, string][]
          ).map(([pref, label]) => (
            <button
              key={pref}
              type="button"
              className={`seg-btn ${state.settings.theme === pref ? 'active' : ''}`}
              onClick={() => onUpdateSettings({ theme: pref })}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="card settings-card">
        <div className="card-header-row" style={{ marginBottom: 10 }}>
          <div className="row-gap-sm">
            <Bell size={18} className="accent-amber" />
            <h3 className="card-title">{t.notificationsTitle}</h3>
          </div>
          <span className="pill pill-info">{permLabel}</span>
        </div>

        <div className="notif-row">
          <label className="row-gap-sm">
            <input
              type="checkbox"
              className="toggle-checkbox"
              checked={state.settings.nightReminderEnabled}
              onChange={(e) => onUpdateSettings({ nightReminderEnabled: e.target.checked })}
            />
            <span className="small">{t.nightReminder}</span>
          </label>
          <input
            type="time"
            className="time-input"
            value={state.settings.nightReminderTime}
            onChange={(e) => onUpdateSettings({ nightReminderTime: e.target.value })}
          />
        </div>

        <div className="notif-row">
          <label className="row-gap-sm">
            <input
              type="checkbox"
              className="toggle-checkbox"
              checked={state.settings.hydrationReminderEnabled}
              onChange={(e) => onUpdateSettings({ hydrationReminderEnabled: e.target.checked })}
            />
            <span className="small">{t.hydrationReminder}</span>
          </label>
          <input
            type="time"
            className="time-input"
            value={state.settings.hydrationReminderTime}
            onChange={(e) => onUpdateSettings({ hydrationReminderTime: e.target.value })}
          />
        </div>

        <div className="notif-row">
          <label className="row-gap-sm">
            <input
              type="checkbox"
              className="toggle-checkbox"
              checked={state.settings.weighInReminderEnabled}
              onChange={(e) => onUpdateSettings({ weighInReminderEnabled: e.target.checked })}
            />
            <span className="small">{t.weighInReminder}</span>
          </label>
          <input
            type="time"
            className="time-input"
            value={state.settings.weighInReminderTime}
            onChange={(e) => onUpdateSettings({ weighInReminderTime: e.target.value })}
          />
        </div>

        <div className="row-gap" style={{ marginTop: 12 }}>
          {isNativeAndroid() && permStatus !== 'granted' && (
            <button type="button" className="btn primary small-btn" onClick={handleEnableNotifications}>
              {t.enableNotif}
            </button>
          )}
          <button type="button" className="btn secondary small-btn" onClick={handleTestNotification}>
            {t.testNotif}
          </button>
        </div>

        {isNativeAndroid() && (
          <div className="small muted" style={{ marginTop: 8 }}>
            {t.scheduledLabel}: {scheduledCount}
          </div>
        )}
      </div>

      {/* JSON Backup & Restore */}
      <div className="card settings-card">
        <h3 className="card-title" style={{ marginBottom: 10 }}>
          {t.backupTitle}
        </h3>
        <div className="backup-grid">
          <button type="button" className="btn secondary small-btn" onClick={handleExportJson}>
            <Download size={15} /> {t.exportJson}
          </button>
          <button type="button" className="btn secondary small-btn" onClick={handleCopyBackup}>
            <ClipboardCopy size={15} /> {t.copyJson}
          </button>
          <label className="btn secondary small-btn file-btn">
            <Upload size={15} /> {t.importFile}
            <input type="file" accept="application/json" onChange={handleImportFile} hidden />
          </label>
          <button
            type="button"
            className="btn secondary small-btn"
            onClick={() => setPasteModalOpen(true)}
          >
            {t.pasteJsonBtn}
          </button>
        </div>
      </div>

      {/* App Version Footer (for Obtainium update verification) */}
      <div className="card version-footer-card">
        <div className="card-header-row">
          <div>
            <div className="strong-text small">{T[lang].appTitle}</div>
            <div className="small muted">{t.obtainiumSyncNote}</div>
          </div>
          <span className="pill pill-primary">{__APP_VERSION__}</span>
        </div>
        <div className="small muted" style={{ marginTop: 6 }}>
          {t.appVersionLabel}: <strong>{__APP_VERSION__}</strong> • com.boxdurability.tracker
        </div>
      </div>

      {/* Paste JSON Modal */}
      {pasteModalOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3 className="modal-title">{t.pasteModalTitle}</h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPasteModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <textarea
              className="text-input text-area"
              placeholder={t.pastePlaceholder}
              value={pasteJson}
              onChange={(e) => setPasteJson(e.target.value)}
            />
            <div className="modal-actions">
              <button
                type="button"
                className="btn secondary"
                onClick={() => setPasteModalOpen(false)}
              >
                {T[lang].week.cancel}
              </button>
              <button
                type="button"
                className="btn primary"
                disabled={!pasteJson.trim()}
                onClick={handleRestorePaste}
              >
                {t.restoreBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
