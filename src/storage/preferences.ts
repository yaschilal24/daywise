
import AsyncStorage from "@react-native-async-storage/async-storage";

// Reminder enabled or disabled
export async function getReminderEnabled(): Promise<boolean> {
  const value = await AsyncStorage.getItem("remindersEnabled");

  // Default: reminders are enabled
  return value === null ? true : value === "true";
}

export async function setReminderEnabled(
  value: boolean
): Promise<void> {
  await AsyncStorage.setItem("remindersEnabled", String(value));
}

// Onboarding
export async function markOnboardingDone(): Promise<void> {
  await AsyncStorage.setItem("onboardingDone", "true");
}

export async function isOnboardingDone(): Promise<boolean> {
  return (await AsyncStorage.getItem("onboardingDone")) === "true";
}

// Daily reminder time
export async function getDailyReminderTime(): Promise<string> {
  return (await AsyncStorage.getItem("dailyReminderTime")) ?? "08:00";
}

export async function setDailyReminderTime(
  value: string
): Promise<void> {
  await AsyncStorage.setItem("dailyReminderTime", value);
}
