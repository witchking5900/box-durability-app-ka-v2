import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, SkipForward, Sun, X } from 'lucide-react';
import { T } from '../i18n/translations';
import { ActiveTimerConfig, Lang } from '../types';
import { formatMMSS } from '../utils/dates';

interface WakeLockSentinelLike {
  release(): Promise<void>;
}

interface NavigatorWithWakeLock extends Navigator {
  wakeLock?: {
    request(type: 'screen'): Promise<WakeLockSentinelLike>;
  };
}

interface Props {
  config: ActiveTimerConfig;
  lang: Lang;
  onClose: () => void;
  onComplete: () => void;
}

export const TimerSheet: React.FC<Props> = ({ config, lang, onClose, onComplete }) => {
  const t = T[lang].timer;
  const [stageIdx, setStageIdx] = useState(0);
  const [remainingSec, setRemainingSec] = useState<number>(config.stages[0]?.durationSec ?? 60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);
  const completedCalledRef = useRef(false);

  const currentStage = config.stages[stageIdx] ?? config.stages[0];

  // Screen Wake-Lock while running (no audio, no haptics)
  useEffect(() => {
    let cancelled = false;
    const releaseLock = async () => {
      if (wakeLockRef.current) {
        try {
          await wakeLockRef.current.release();
        } catch {
          // ignore
        }
        wakeLockRef.current = null;
      }
      if (!cancelled) setWakeLockActive(false);
    };

    const requestLock = async () => {
      const nav = navigator as NavigatorWithWakeLock;
      if (!nav.wakeLock) return;
      try {
        const sentinel = await nav.wakeLock.request('screen');
        if (cancelled) {
          await sentinel.release();
          return;
        }
        wakeLockRef.current = sentinel;
        setWakeLockActive(true);
      } catch {
        setWakeLockActive(false);
      }
    };

    if (running && !finished) {
      requestLock();
    } else {
      releaseLock();
    }

    return () => {
      cancelled = true;
      releaseLock();
    };
  }, [running, finished]);

  // Countdown tick
  useEffect(() => {
    if (!running || finished) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev > 1) return prev - 1;
        // Advance to next stage
        if (stageIdx + 1 < config.stages.length) {
          const nextIdx = stageIdx + 1;
          setStageIdx(nextIdx);
          return config.stages[nextIdx].durationSec;
        }
        setRunning(false);
        setFinished(true);
        return 0;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [running, finished, stageIdx, config.stages]);

  // Trigger onComplete once when finished
  useEffect(() => {
    if (finished && !completedCalledRef.current) {
      completedCalledRef.current = true;
      onComplete();
    }
  }, [finished, onComplete]);

  const handleReset = () => {
    setRunning(false);
    setFinished(false);
    completedCalledRef.current = false;
    setStageIdx(0);
    setRemainingSec(config.stages[0]?.durationSec ?? 60);
  };

  const handleSkip = () => {
    if (stageIdx + 1 < config.stages.length) {
      const nextIdx = stageIdx + 1;
      setStageIdx(nextIdx);
      setRemainingSec(config.stages[nextIdx].durationSec);
    } else {
      setRunning(false);
      setFinished(true);
      setRemainingSec(0);
    }
  };

  const totalDur = Math.max(1, currentStage?.durationSec ?? 1);
  const progress = finished ? 1 : (totalDur - remainingSec) / totalDur;
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.min(1, Math.max(0, progress)));

  const phaseText =
    currentStage?.phase === 'rest'
      ? t.phaseRest
      : currentStage?.phase === 'work'
      ? t.phaseWork
      : t.phaseStage;

  const ringColor =
    finished
      ? 'var(--success)'
      : currentStage?.phase === 'rest'
      ? 'var(--info)'
      : 'var(--primary)';

  return (
    <div className="modal-backdrop timer-backdrop" role="dialog" aria-modal="true">
      <div className="timer-sheet">
        <div className="timer-top">
          <div>
            <h2 className="timer-title">{config.title}</h2>
            {config.subtitle && <div className="small muted">{config.subtitle}</div>}
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.close}>
            <X size={20} />
          </button>
        </div>

        <div className="timer-meta-row">
          <span className={`pill ${currentStage?.phase === 'rest' ? 'pill-info' : 'pill-primary'}`}>
            {phaseText}
          </span>
          {config.stages.length > 1 && (
            <span className="small muted">
              {t.roundOf} {Math.min(stageIdx + 1, config.stages.length)} / {config.stages.length}
            </span>
          )}
          {wakeLockActive && (
            <span className="pill pill-success">
              <Sun size={12} /> {t.wakeLockOn}
            </span>
          )}
        </div>

        <div className="timer-ring-wrap">
          <svg className="timer-svg" viewBox="0 0 220 220">
            <circle className="timer-track" cx="110" cy="110" r={radius} />
            <circle
              className="timer-progress"
              cx="110"
              cy="110"
              r={radius}
              style={{
                stroke: ringColor,
                strokeDasharray: circumference,
                strokeDashoffset: dashOffset,
              }}
            />
          </svg>
          <div className="timer-center">
            {finished ? (
              <div className="timer-done-icon">
                <CheckCircle2 size={46} />
                <span>{t.finished}</span>
              </div>
            ) : (
              <>
                <div className="timer-digits">{formatMMSS(remainingSec)}</div>
                <div className="timer-stage-label">{currentStage?.label}</div>
              </>
            )}
          </div>
        </div>

        <div className="timer-cue-box">
          {finished ? t.finishedMsg : currentStage?.cue}
        </div>

        {/* Thumb-zone bottom controls */}
        <div className="timer-thumb-bar">
          <button
            type="button"
            className="btn secondary timer-side-btn"
            onClick={handleReset}
            aria-label={t.reset}
          >
            <RotateCcw size={18} />
            <span>{t.reset}</span>
          </button>

          {!finished ? (
            <button
              type="button"
              className="btn primary timer-main-btn"
              onClick={() => setRunning((r) => !r)}
            >
              {running ? <Pause size={22} /> : <Play size={22} />}
              <span>
                {running
                  ? t.pause
                  : remainingSec < totalDur || stageIdx > 0
                  ? t.resume
                  : t.start}
              </span>
            </button>
          ) : (
            <button type="button" className="btn success-btn timer-main-btn" onClick={onClose}>
              <CheckCircle2 size={22} />
              <span>{t.close}</span>
            </button>
          )}

          <button
            type="button"
            className="btn secondary timer-side-btn"
            onClick={handleSkip}
            disabled={finished}
            aria-label={t.next}
          >
            <SkipForward size={18} />
            <span>{t.next}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
