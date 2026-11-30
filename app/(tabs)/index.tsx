
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

import { Screen, styles } from "@/components/Screen";
import {
  getTasks,
  getTodaySessions,
  Task,
} from "@/database/repository";
import { useAppStore } from "@/store/appStore";
import { getDailyReminderTime } from "@/storage/preferences";

export default function TodayScreen() {
  const refreshKey = useAppStore((s) => s.refreshKey);

  const [tasks, setTasks] = useState<Task[]>([]);

  const [sessions, setSessions] = useState<
    {
      session_number: number;
      completed: number;
      topic: string;
    }[]
  >([]);

  const [now, setNow] = useState(new Date());

  // Store reminder time in state
  const [reminderTime, setReminderTime] = useState("08:00");

  // Load tasks and English sessions
  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch(console.error);

    getTodaySessions()
      .then(setSessions)
      .catch(console.error);
  }, [refreshKey]);

  // Load reminder time from AsyncStorage
  useEffect(() => {
    async function loadReminderTime() {
      const time = await getDailyReminderTime();
      setReminderTime(time);
    }

    loadReminderTime().catch(console.error);
  }, [refreshKey]);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate next reminder
  const [hourText, minuteText] = reminderTime.split(":");

  const nextReminder = new Date(now);

  nextReminder.setHours(
    Number(hourText),
    Number(minuteText),
    0,
    0
  );

  // If today's reminder has passed, use tomorrow
  if (nextReminder.getTime() <= now.getTime()) {
    nextReminder.setDate(nextReminder.getDate() + 1);
  }

  const remaining = Math.max(
    0,
    nextReminder.getTime() - now.getTime()
  );

  const hoursLeft = Math.floor(remaining / 3600000);

  const minutesLeft = Math.floor(
    (remaining % 3600000) / 60000
  );

  const secondsLeft = Math.floor(
    (remaining % 60000) / 1000
  );

  const next = tasks.find((task) => !task.completed);

  const englishDone = sessions.filter(
    (session) => session.completed
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress = tasks.length
    ? (completedTasks / tasks.length) * 100
    : 0;

  return (
    <Screen>
      <Text style={styles.muted}>
        {now.toLocaleDateString(undefined, {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
      </Text>

      <Text style={styles.title}>Good day 👋</Text>

      <Text style={styles.subtitle}>
        Small steps. Strong future.
      </Text>

      <View style={styles.card}>
        <Text style={styles.muted}>TODAY'S SPECIAL</Text>

        <Text
          style={[
            styles.text,
            {
              fontSize: 20,
              fontWeight: "700",
              marginTop: 8,
            },
          ]}
        >
          Consistency beats perfection.
        </Text>

        <Text style={styles.muted}>
          Do a little learning every day.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>Study progress</Text>

        <Text
          style={[
            styles.title,
            {
              fontSize: 24,
              marginTop: 8,
            },
          ]}
        >
          {completedTasks} / {tasks.length}
        </Text>

        <Text style={styles.muted}>
          tasks completed
        </Text>

        <View
          style={{
            height: 8,
            backgroundColor: "#27324A",
            borderRadius: 8,
            marginTop: 12,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              height: 8,
              width: `${progress}%`,
              backgroundColor: "#8B5CF6",
            }}
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.text}>
          English speaking
        </Text>

        <Text
          style={[
            styles.title,
            {
              fontSize: 24,
              marginTop: 8,
            },
          ]}
        >
          {englishDone} / 3
        </Text>

        <Text style={styles.muted}>
          Practice aloud three times today.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.muted}>NEXT TASK</Text>

        <Text
          style={[
            styles.text,
            {
              fontWeight: "700",
              marginTop: 8,
            },
          ]}
        >
          {next?.title ??
            "All planned tasks completed 🎉"}
        </Text>

        <Text style={styles.muted}>
          {next
            ? `${next.duration_minutes} minutes · ${next.subject}`
            : "Take a short rest."}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.muted}>
          TIME UNTIL NEXT REMINDER
        </Text>

        <Text
          style={[
            styles.title,
            {
              fontSize: 28,
              marginTop: 8,
            },
          ]}
        >
          {String(hoursLeft).padStart(2, "0")}:
          {String(minutesLeft).padStart(2, "0")}:
          {String(secondsLeft).padStart(2, "0")}
        </Text>

        <Text style={styles.muted}>
          Daily reminder at {reminderTime}
        </Text>
      </View>

      <Text style={styles.muted}>
        Current time: {now.toLocaleTimeString()}
      </Text>
    </Screen>
  );
}
