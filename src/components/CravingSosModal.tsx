import React, { useState } from 'react';
import { Check, Droplets, Moon, Timer, Trophy, X } from 'lucide-react';
import { T } from '../i18n/translations';
import { Lang } from '../types';

interface Props {
  lang: Lang;
  onClose: () => void;
  onStartWaitTimer: () => void;
  onQuickLogWater: () => void;
  onCravingDefeated: () => void;
}

export const CravingSosModal: React.FC<Props> = ({
  lang,
  onClose,
  onStartWaitTimer,
  onQuickLogWater,
  onCravingDefeated,
}) => {
  const t = T[lang].sos;
  const [checked, setChecked] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [waterLogged, setWaterLogged] = useState(false);

  const toggle = (idx: 0 | 1 | 2) => {
    setChecked((prev) => {
      const next: [boolean, boolean, boolean] = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card sos-modal">
        <div className="modal-header">
          <div className="row-gap">
            <Moon size={20} className="accent-amber" />
            <h3 className="modal-title">{t.title}</h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.close}>
            <X size={18} />
          </button>
        </div>

        <p className="small muted sos-sub">{t.subtitle}</p>

        <div className="sos-steps">
          <button
            type="button"
            className={`sos-step ${checked[0] ? 'done' : ''}`}
            onClick={() => toggle(0)}
          >
            <span className={`check-circle ${checked[0] ? 'checked' : ''}`}>
              {checked[0] && <Check size={14} />}
            </span>
            <div className="sos-step-body">
              <div className="sos-step-title">{t.step1Title}</div>
              <div className="small muted">{t.step1Desc}</div>
            </div>
          </button>

          <div className={`sos-step static-step ${checked[1] ? 'done' : ''}`}>
            <button
              type="button"
              className={`check-circle ${checked[1] ? 'checked' : ''}`}
              onClick={() => toggle(1)}
              aria-label="Step 2"
            >
              {checked[1] && <Check size={14} />}
            </button>
            <div className="sos-step-body">
              <div className="sos-step-title">{t.step2Title}</div>
              <div className="small muted">{t.step2Desc}</div>
              <button
                type="button"
                className="btn secondary small-btn"
                style={{ marginTop: 8 }}
                onClick={() => {
                  onQuickLogWater();
                  setWaterLogged(true);
                  if (!checked[1]) toggle(1);
                }}
              >
                <Droplets size={15} className="accent-info" />{' '}
                {waterLogged ? t.loggedWaterDone : t.logWaterBtn}
              </button>
            </div>
          </div>

          <div className={`sos-step static-step ${checked[2] ? 'done' : ''}`}>
            <button
              type="button"
              className={`check-circle ${checked[2] ? 'checked' : ''}`}
              onClick={() => toggle(2)}
              aria-label="Step 3"
            >
              {checked[2] && <Check size={14} />}
            </button>
            <div className="sos-step-body">
              <div className="sos-step-title">{t.step3Title}</div>
              <div className="small muted">{t.step3Desc}</div>
              <button
                type="button"
                className="btn secondary small-btn"
                style={{ marginTop: 8 }}
                onClick={onStartWaitTimer}
              >
                <Timer size={15} /> {t.start15Min}
              </button>
            </div>
          </div>
        </div>

        <div className="modal-actions-col">
          <button
            type="button"
            className="btn success-btn full-width"
            onClick={() => {
              onCravingDefeated();
              onClose();
            }}
          >
            <Trophy size={18} /> {t.defeatedBtn}
          </button>
          <button type="button" className="btn secondary full-width" onClick={onClose}>
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
