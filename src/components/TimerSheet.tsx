import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { T } from '../i18n/translations';
import { ActiveTimerConfig, Lang } from '../types';
import { formatMMSS } from '../utils/dates';

interface WakeLockSentinelLike {
  release(): Promise<void>;
}

interface Props {
  config: ActiveTimerConfig;
  lang: Lang;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onClose: () => void;
  onComplete: () => void;
}

function getAudioContextCtor(): (new () => AudioContext) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: new () => AudioContext;
    webkitAudioContext?: new () => AudioContext;
  };
  return w.AudioContext || w.webkitAudioContext || null;
}

export const TimerSheet: React.FC<Props> = ({
  config,
  lang,
  soundEnabled,
  onToggleSound,
  onClose,
  onComplete,
}) => {
  const t = T[lang].timer;
  const [stageIdx, setStageIdx] = useState(0);
  const [remainingSec, setRemainingSec] = useState<number>(config.stages[0]?.durationSec ?? 60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [wakeLockActive, setWakeLockActive] = useState(false);

  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef<boolean>(soundEnabled);
  const completedCalledRef = useRef(false);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const currentStage = config.stages[stageIdx] ?? config.stages[0];

  const ensureAudioReady = useCallback(() => {
    if (!soundEnabledRef.current) return null;
    try {
      if (!audioCtxRef.current) {
        const Ctor = getAudioContextCtor();
        if (!Ctor) return null;
        audioCtxRef.current = new Ctor();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {
          // ignore autoplay restrictions
        });
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const playToneSequence = useCallback(
    (notes: { freq: number; startOffset: number; duration: number; gain: number }[]) => {
      if (!soundEnabledRef.current) return;
      const ctx = ensureAudioReady();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        for (const n of notes) {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(n.freq, now + n.startOffset);
          gainNode.gain.setValueAtTime(0.0001, now + n.startOffset);
          gainNode.gain.exponentialRampToValueAtTime(n.gain, now + n.startOffset + 0.015);
          gainNode.gain.exponentialRampToValueAtTime(
            0.0001,
            now + n.startOffset + n.duration
          );
          osc.connect(gainNode);
          gainNode.connect(ctx.destination);
          osc.start(now + n.startOffset);
          osc.stop(now + n.startOffset + n.duration + 0.02);
        }
      } catch {
        // ignore audio errors
      }
    },
    [ensureAudioReady]
  );

  const playStageTick = useCallback(() => {
    playToneSequence([
      { freq: 880, startOffset: 0, duration: 0.11, gain: 0.22 },
      { freq: 1175, startOffset: 0.13, duration: 0.14, gain: 0.24 },
    ]);
  }, [playToneSequence]);

  const playFinishChime = useCallback(() => {
    playToneSequence([
      { freq: 660, startOffset: 0, duration: 0.14, gain: 0.28 },
      { freq: 880, startOffset: 0.15, duration: 0.14, gain: 0.3 },
      { freq: 1320, startOffset: 0.31, duration: 0.32, gain: 0.34 },
    ]);
  }, [playToneSequence]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {
          // ignore
        });
        audioCtxRef.current = null;
      }
    };
  }, []);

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
      if (!('wakeLock' in navigator) || !navigator.wakeLock) return;
      try {
        const sentinel = await navigator.wakeLock.request('screen');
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

  useEffect(() => {
    if (!running || finished) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev > 1) return prev - 1;
        if (stageIdx + 1 < config.stages.length) {
          const nextIdx = stageIdx + 1;
          playStageTick();
          setStageIdx(nextIdx);
          return config.stages[nextIdx].durationSec;
        }
        playFinishChime();
        setRunning(false);
        setFinished(true);
        return 0;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [running, finished, stageIdx, config.stages, playStageTick, playFinishChime]);

  useEffect(() => {
    if (finished && !completedCalledRef.current) {
      completedCalledRef.current = true;
      onComplete();
    }
  }, [finished, onComplete]);

  const handleToggleRun = () => {
    if (!running) {
      ensureAudioReady();
    }
    setRunning((r) => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setFinished(false);
    completedCalledRef.current = false;
    setStageIdx(0);
    setRemainingSec(config.stages[0]?.durationSec ?? 60);
  };

  const handleSkip = () => {
    ensureAudioReady();
    if (stageIdx + 1 < config.stages.length) {
      const nextIdx = stageIdx + 1;
      playStageTick();
      setStageIdx(nextIdx);
      setRemainingSec(config.stages[nextIdx].durationSec);
    } else {
      playFinishChime();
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
          <div className="row-gap-sm">
            <button
              type="button"
              className={`icon-btn ${soundEnabled ? 'sound-on-btn' : ''}`}
              onClick={() => {
                onToggleSound();
                if (!soundEnabled) {
                  soundEnabledRef.current = true;
                  playStageTick();
                }
              }}
              aria-label={soundEnabled ? t.soundOn : t.soundOff}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label={t.close}>
              <X size={20} />
            </button>
          </div>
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
              onClick={handleToggleRun}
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
