import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const CHANNEL = 'echeances';
const REMINDER_HOUR = 18;
const supported = Platform.OS !== 'web';

export type ReminderResult = 'scheduled' | 'denied' | 'past' | 'unsupported';

if (supported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

const reminderId = (taskId: number) => `task-${taskId}`;

export function reminderDate(dueAt: number) {
  const date = new Date(dueAt);
  date.setDate(date.getDate() - 1);
  date.setHours(REMINDER_HOUR, 0, 0, 0);
  return date;
}

export async function scheduleReminder(
  taskId: number,
  dueAt: number,
  title: string,
  body: string,
): Promise<ReminderResult> {
  if (!supported) return 'unsupported';
  const date = reminderDate(dueAt);
  if (date.getTime() <= Date.now()) return 'past';
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Échéances',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) return 'denied';
  await Notifications.scheduleNotificationAsync({
    identifier: reminderId(taskId),
    content: { title, body },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: CHANNEL },
  });
  return 'scheduled';
}

export async function cancelReminder(taskId: number) {
  if (supported) await Notifications.cancelScheduledNotificationAsync(reminderId(taskId));
}

export async function hasReminder(taskId: number) {
  if (!supported) return false;
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  return scheduled.some((n) => n.identifier === reminderId(taskId));
}
