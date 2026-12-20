import { T } from '../i18n/translations';
import { Lang } from '../types';

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
}

export function getTodayIso(): string {
  return toIsoDate(new Date());
}

/** 0 = Mon, 1 = Tue, ..., 6 = Sun */
export function getDayIndexMon0(date: Date): number {
  const jsDay = date.getDay(); // 0=Sun..6=Sat
  return jsDay === 0 ? 6 : jsDay - 1;
}

export function getMondayIso(date: Date = new Date()): string {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
  const diff = getDayIndexMon0(copy);
  copy.setDate(copy.getDate() - diff);
  return toIsoDate(copy);
}

export function addDaysIso(iso: string, deltaDays: number): string {
  const d = parseIsoDate(iso);
  d.setDate(d.getDate() + deltaDays);
  return toIsoDate(d);
}

export function getWeekDates(weekStartIso: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDaysIso(weekStartIso, i));
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const a = parseIsoDate(fromIso);
  const b = parseIsoDate(toIso);
  return Math.round((b.getTime() - a.getTime()) / (24 * 60 * 60 * 1000));
}

export function formatShortDate(iso: string, lang: Lang): string {
  const d = parseIsoDate(iso);
  const mon = T[lang].monthsShort[d.getMonth()];
  return `${d.getDate()} ${mon}`;
}

export function formatWeekRange(weekStartIso: string, lang: Lang): string {
  const endIso = addDaysIso(weekStartIso, 6);
  return `${formatShortDate(weekStartIso, lang)} – ${formatShortDate(endIso, lang)}`;
}

export function parseTimeHHMM(hhmm: string): { hour: number; minute: number } {
  const parts = hhmm.split(':').map(Number);
  const hour = Number.isFinite(parts[0]) ? Math.min(23, Math.max(0, parts[0])) : 22;
  const minute = Number.isFinite(parts[1]) ? Math.min(59, Math.max(0, parts[1])) : 30;
  return { hour, minute };
}

export function isLateEveningNow(): boolean {
  const h = new Date().getHours();
  return h >= 21 || h < 4;
}

export function formatMMSS(totalSec: number): string {
  const safe = Math.max(0, Math.ceil(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${pad2(m)}:${pad2(s)}`;
}
