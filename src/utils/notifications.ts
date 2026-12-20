import { Capacitor } from '@capacitor/core';
import { LocalNotifications, LocalNotificationSchema } from '@capacitor/local-notifications';
import { AppState, Lang } from '../types';
import { getDayIndexMon0, parseTimeHHMM } from './dates';

const CHANNEL_ID = 'box-durability-reminders';
const TEST_NOTIFICATION_ID = 999888;

export function isNativeAndroid(): boolean {
  return Capacitor.isNativePlatform();
}

export async function ensureNotificationChannel(lang: Lang): Promise<void> {
  if (!isNativeAndroid()) return;
  try {
    await LocalNotifications.createChannel({
      id: CHANNEL_ID,
      name: lang === 'ka' ? 'კრივის რეჟიმის შეხსენებები' : 'Box Durability Reminders',
      description:
        lang === 'ka'
          ? 'საღამოს ძილის/სნექების ჩექინი და ორშაბათის აწონვის შეხსენება'
          : 'Evening sleep/snack check-in and weekly weigh-in reminders',
      importance: 4,
      visibility: 1,
      vibration: true,
    });
  } catch (err) {
    console.warn('Notification channel warning:', err);
  }
}

export async function checkNotificationPermission(): Promise<'granted' | 'denied' | 'prompt' | 'web'> {
  if (!isNativeAndroid()) return 'web';
  try {
    const res = await LocalNotifications.checkPermissions();
    if (res.display === 'granted') return 'granted';
    if (res.display === 'denied') return 'denied';
    return 'prompt';
  } catch {
    return 'prompt';
  }
}

export async function requestNotificationPermission(lang: Lang): Promise<boolean> {
  if (!isNativeAndroid()) return false;
  try {
    await ensureNotificationChannel(lang);
    const res = await LocalNotifications.requestPermissions();
    return res.display === 'granted';
  } catch {
    return false;
  }
}

export async function scheduleTestNotification(lang: Lang): Promise<{ ok: boolean; message: string }> {
  if (!isNativeAndroid()) {
    return {
      ok: false,
      message:
        lang === 'ka'
          ? 'ბრაუზერის რეჟიმი: შეტყობინებები გააქტიურდება APK-ის ტელეფონზე დაყენების შემდეგ.'
          : 'Web mode: local notifications activate after installing the APK on Android.',
    };
  }
  const granted = await requestNotificationPermission(lang);
  if (!granted) {
    return {
      ok: false,
      message:
        lang === 'ka'
          ? 'ნებართვა გამორთულია. ჩართე Android პარამეტრებში -> Apps -> კრივის რეჟიმი.'
          : 'Permission denied. Enable in Android Settings -> Apps -> Box Durability.',
    };
  }

  const fireAt = new Date(Date.now() + 5000);
  const title = lang === 'ka' ? 'კრივის რეჟიმი — ტესტი' : 'Box Durability — Test';
  const body =
    lang === 'ka'
      ? 'შეტყობინებები გამართულად მუშაობს!'
      : 'Notifications are working properly!';

  try {
    await LocalNotifications.schedule({
      notifications: [
        {
          id: TEST_NOTIFICATION_ID,
          title,
          body,
          channelId: CHANNEL_ID,
          schedule: { at: fireAt, allowWhileIdle: true },
        },
      ],
    });
    return {
      ok: true,
      message:
        lang === 'ka'
          ? 'ტესტ შეტყობინება გამოჩნდება 5 წამში.'
          : 'Test notification will appear in 5 seconds.',
    };
  } catch (err) {
    return { ok: false, message: String(err) };
  }
}

export async function syncAllNotifications(state: AppState): Promise<number> {
  if (!isNativeAndroid()) return 0;
  try {
    const perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') return 0;

    const lang = state.settings.lang;
    await ensureNotificationChannel(lang);

    const pending = await LocalNotifications.getPending();
    const toCancel = pending.notifications
      .filter((n) => n.id !== TEST_NOTIFICATION_ID)
      .map((n) => ({ id: n.id }));

    if (toCancel.length > 0) {
      await LocalNotifications.cancel({ notifications: toCancel });
    }

    const toSchedule: LocalNotificationSchema[] = [];
    const now = Date.now();

    // 1. Next 14 days of nightly habit check-in reminders (e.g. 22:30)
    if (state.settings.nightReminderEnabled) {
      const { hour, minute } = parseTimeHHMM(state.settings.nightReminderTime);
      const today = new Date();
      for (let d = 0; d < 14; d++) {
        const fire = new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate() + d,
          hour,
          minute,
          0
        );
        if (fire.getTime() > now + 5000) {
          toSchedule.push({
            id: 30000 + d,
            title: lang === 'ka' ? 'საღამოს ჩექინი (23:30-მდე ძილი)' : 'Evening Habit Check-In',
            body:
              lang === 'ka'
                ? 'სამზარეულო დაკეტილია! გაიხეხე კბილები, მონიშნე უსნექო საღამო და დაიძინე დროულად.'
                : 'Kitchen closed! Brush teeth, tick off no late snacks, and wind down for 11:30 PM.',
            channelId: CHANNEL_ID,
            schedule: { at: fire, allowWhileIdle: true },
          });
        }
      }
    }

    // 2. Next 8 Mondays weigh-in reminder
    if (state.settings.weighInReminderEnabled) {
      const { hour, minute } = parseTimeHHMM(state.settings.weighInReminderTime);
      const today = new Date();
      const jsDay = today.getDay(); // 0=Sun, 1=Mon
      const daysUntilMon = jsDay === 1 ? 0 : (8 - jsDay) % 7;

      for (let w = 0; w < 8; w++) {
        const fire = new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate() + daysUntilMon + w * 7,
          hour,
          minute,
          0
        );
        if (fire.getTime() > now + 5000) {
          toSchedule.push({
            id: 40000 + w,
            title: lang === 'ka' ? 'ორშაბათის აწონვა' : 'Weekly Weigh-In',
            body:
              lang === 'ka'
                ? 'ახალი კვირის ციკლი დაიწყო! ჩაწერე დილის წონა კალორიების და BMI-ის განახლებისთვის.'
                : 'Fresh weekly cycle started! Log your morning weight to adapt calories & BMI.',
            channelId: CHANNEL_ID,
            schedule: { at: fire, allowWhileIdle: true },
          });
        }
      }
    }

    // 3. Next 14 days of workout-aware hydration reminders
    if (state.settings.hydrationReminderEnabled) {
      const { hour, minute } = parseTimeHHMM(state.settings.hydrationReminderTime);
      const today = new Date();
      for (let d = 0; d < 14; d++) {
        const fire = new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate() + d,
          hour,
          minute,
          0
        );
        if (fire.getTime() > now + 5000) {
          const dayIdxMon0 = getDayIndexMon0(fire);
          const isBoxingDay = state.settings.boxingDays.includes(dayIdxMon0);
          toSchedule.push({
            id: 50000 + d,
            title:
              lang === 'ka'
                ? isBoxingDay
                  ? 'წყალი კრივამდე'
                  : 'წყლის ჩექინი'
                : isBoxingDay
                ? 'Pre-Boxing Hydration'
                : 'Hydration Check-In',
            body:
              lang === 'ka'
                ? isBoxingDay
                  ? 'დღეს კრივის დღეა — დალიე წყალი ვარჯიშამდე, რომ პირველ 10 წუთში სუნთქვა გაგიადვილდეს.'
                  : 'დალიე 1-2 ჭიქა წყალი — დღის მიზანი შენს წონასა და ვარჯიშზეა მორგებული.'
                : isBoxingDay
                ? 'Boxing day today — hydrate ahead of class so your first 10 minutes feel smoother.'
                : 'Grab a glass of water — your daily target adapts to your weight and movement.',
            channelId: CHANNEL_ID,
            schedule: { at: fire, allowWhileIdle: true },
          });
        }
      }
    }

    if (toSchedule.length > 0) {
      await LocalNotifications.schedule({ notifications: toSchedule });
    }
    return toSchedule.length;
  } catch (err) {
    console.warn('Notification sync failed:', err);
    return 0;
  }
}
