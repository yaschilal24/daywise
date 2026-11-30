import { Stack } from "expo-router";
import { useEffect } from "react";
import { initializeDatabase } from "@/database/db";
import { setupNotificationChannel } from "@/services/notifications";

export default function RootLayout() {
  useEffect(() => {
    initializeDatabase().catch(console.error);
    setupNotificationChannel().catch(console.error);
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
