import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const REMINDERS = [
  { hour: 12, minute: 0, body: "Don't forget to log your lunch!" },
  { hour: 18, minute: 15, body: "Time to log your Evening Snacks!" },
  { hour: 20, minute: 0, body: "Time to log your dinner!" },
] as const;

export const requestPermissions = async (): Promise<boolean> => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
};

export const scheduleMealReminders = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();

  for (const { hour, minute, body } of REMINDERS) {
    await Notifications.scheduleNotificationAsync({
      content: { title: "MacroZone", body },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });
  }
};

export const cancelMealReminders = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};
