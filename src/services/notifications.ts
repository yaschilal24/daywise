
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";
import { Platform } from "react-native";

// Detect Expo Go
const isExpoGo =
  Constants.executionEnvironment === "storeClient";

// Notification channel ID for Android development builds
const CHANNEL_ID = "study-reminders";

// Notification display settings
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Create Android notification channel only in a development build
export async function setupNotificationChannel() {
  if (Platform.OS !== "android" || isExpoGo) {
    return;
  }

  await Notifications.setNotificationChannelAsync(
    CHANNEL_ID,
    {
      name: "Study reminders",
      importance: Notifications.AndroidImportance.HIGH,
      sound: "default",
      vibrationPattern: [0, 250, 150, 250],
    }
  );
}

// Request notification permission
export async function requestNotificationPermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();

  if (current.granted) {
    return true;
  }

  const result = await Notifications.requestPermissionsAsync();

  return result.granted;
}

// Schedule a daily reminder
export async function scheduleReminder(
  title: string,
  body: string,
  hour: number,
  minute: number
) {
  // Validate reminder time
  if (
    !Number.isInteger(hour) ||
    hour < 0 ||
    hour > 23 ||
    !Number.isInteger(minute) ||
    minute < 0 ||
    minute > 59
  ) {
    throw new Error("Invalid reminder time.");
  }

  const allowed = await requestNotificationPermission();

  if (!allowed) {
    throw new Error(
      "Please allow notifications in phone settings."
    );
  }

  // Prepare channel only in Android development builds
  await setupNotificationChannel();

 const trigger = {
  type: Notifications.SchedulableTriggerInputTypes.DAILY as const,
  hour,
  minute,
};

  return Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      sound: "default",
      data: {
        reminderKey: "daily-study",
      },
    },
    trigger,
  });
}

// Cancel all scheduled reminders
export async function cancelAllReminders() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

// Get scheduled reminders
export async function getScheduledReminders() {
  return Notifications.getAllScheduledNotificationsAsync();
}
