import { DayRole, SchedulePreset } from '../types';

export function buildWeekRoles(
  preset: SchedulePreset,
  boxingDays: number[]
): DayRole[] {
  if (preset === 'uni_2day') {
    // Tue (1) & Thu (3) boxing -> Mon Home A, Wed Home B, Fri Walk Recovery, Sat Home C, Sun Rest
    return [
      'home_a',
      'boxing',
      'home_b',
      'boxing',
      'walk_recovery',
      'home_c',
      'rest',
    ];
  }

  if (preset === 'feb_3day') {
    // Mon (0), Wed (2), Fri (4) boxing -> Auto-dialed back leg volume on Tue/Thu + Sat walk/calf + Sun rest
    return [
      'boxing',
      'home_lite_a',
      'boxing',
      'home_lite_b',
      'boxing',
      'walk_recovery',
      'rest',
    ];
  }

  // Custom boxing day distribution
  const boxingSet = new Set(boxingDays);
  const roles: DayRole[] = Array(7).fill('rest') as DayRole[];
  const isHighBoxingVolume = boxingSet.size >= 3;

  for (let i = 0; i < 7; i++) {
    if (boxingSet.has(i)) {
      roles[i] = 'boxing';
    }
  }

  const nonBoxing = [0, 1, 2, 3, 4, 5, 6].filter((i) => !boxingSet.has(i));
  if (nonBoxing.length === 0) return roles;

  // Reserve Sunday (6) or last free day as full Rest
  const restDay = nonBoxing.includes(6) ? 6 : nonBoxing[nonBoxing.length - 1];
  const activeFreeDays = nonBoxing.filter((d) => d !== restDay);

  const pool: DayRole[] = isHighBoxingVolume
    ? ['home_lite_a', 'home_lite_b', 'walk_recovery', 'home_lite_a', 'walk_recovery']
    : ['home_a', 'home_b', 'home_c', 'walk_recovery', 'home_lite_a'];

  activeFreeDays.forEach((dayIdx, idx) => {
    roles[dayIdx] = pool[idx % pool.length];
  });
  roles[restDay] = 'rest';

  return roles;
}
