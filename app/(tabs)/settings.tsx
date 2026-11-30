
import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

import { Screen, styles } from "@/components/Screen";

import {
  cancelAllReminders,
  scheduleReminder,
} from "@/services/notifications";

import {
  getDailyReminderTime,
  setDailyReminderTime,
  getReminderEnabled,
  setReminderEnabled,
} from "@/storage/preferences";

export default function SettingsScreen() {
  const [enabled, setEnabled] = useState(true);
  const [time, setTime] = useState("08:00");
  const [loading, setLoading] = useState(true);

  // Load saved settings from AsyncStorage
  useEffect(() => {
    async function loadSettings() {
      try {
        const savedEnabled = await getReminderEnabled();
        const savedTime = await getDailyReminderTime();

        setEnabled(savedEnabled);
        setTime(savedTime);
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  // Schedule daily reminder
  async function schedule() {
    const match = time.match(
      /^([01]\d|2[0-3]):([0-5]\d)$/
    );

    if (!match) {
      Alert.alert(
        "Invalid time",
        "Enter time as 08:30 or 20:00."
      );
      return;
    }

    try {
      await setDailyReminderTime(time);

      await scheduleReminder(
        "DayWise study reminder",
        "Time to focus on your study and English practice.",
        Number(match[1]),
        Number(match[2])
      );

      Alert.alert(
        "Reminder scheduled",
        `Daily reminder at ${time}.`
      );
    } catch (error) {
      Alert.alert(
        "Reminder error",
        error instanceof Error
          ? error.message
          : "Could not schedule."
      );
    }
  }

  // Enable or disable reminders
  async function toggle() {
    const next = !enabled;

    try {
      await setReminderEnabled(next);

      setEnabled(next);

      if (!next) {
        await cancelAllReminders();
        Alert.alert("Reminders disabled", "All reminders cancelled.");
      } else {
        Alert.alert(
          "Reminders enabled",
          "You can schedule your daily reminder."
        );
      }
    } catch (error) {
      Alert.alert(
        "Settings error",
        error instanceof Error
          ? error.message
          : "Could not update reminders."
      );
    }
  }

  if (loading) {
    return (
      <Screen>
        <Text style={styles.text}>Loading settings...</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.subtitle}>
        Preferences are stored locally.
      </Text>

      <Pressable
        style={styles.button}
        onPress={toggle}
      >
        <Text style={styles.buttonText}>
          Reminders: {enabled ? "ON" : "OFF"} (tap to change)
        </Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.text}>
          Daily reminder time (24-hour)
        </Text>

        <TextInput
          value={time}
          onChangeText={setTime}
          placeholder="08:00"
          placeholderTextColor="#778199"
          style={styles.input}
        />

        <Pressable
          style={styles.button}
          onPress={schedule}
          disabled={!enabled}
        >
          <Text style={styles.buttonText}>
            Schedule reminder
          </Text>
        </Pressable>
      </View>

      <Pressable
        style={[
          styles.button,
          { backgroundColor: "#374151" },
        ]}
        onPress={async () => {
          try {
            await cancelAllReminders();

            Alert.alert(
              "Done",
              "All scheduled reminders cancelled."
            );
          } catch (error) {
            Alert.alert(
              "Error",
              "Could not cancel reminders."
            );
          }
        }}
      >
        <Text style={styles.buttonText}>
          Cancel all reminders
        </Text>
      </Pressable>

      <Text
        style={[
          styles.muted,
          { marginTop: 20 },
        ]}
      >
        Offline storage: SQLite + AsyncStorage.
        No account or server is required.
      </Text>
    </Screen>
  );
}
