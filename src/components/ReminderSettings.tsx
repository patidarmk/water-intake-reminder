"use client";
import * as React from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

const ReminderSettings = () => {
  const [remindersEnabled, setRemindersEnabled] = useLocalStorage<boolean>("reminders-enabled", false);
  const [interval, setReminderInterval] = useLocalStorage<number>("reminder-interval", 90); // minutes
  const [notificationPermission, setNotificationPermission] = React.useState<NotificationPermission>("default");

  React.useEffect(() => {
    if (typeof Notification !== "undefined") {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if (typeof Notification !== "undefined") {
      const perm = await Notification.requestPermission();
      setNotificationPermission(perm);
      if (perm === "granted") {
        showSuccess("Notifications enabled! You'll get gentle reminders.");
      } else {
        showError("Notifications denied. Reminders will use in-app toasts.");
      }
    }
  };

  const toggleReminders = (enabled: boolean) => {
    setRemindersEnabled(enabled);
    if (enabled && notificationPermission !== "granted") {
      requestPermission();
    }
    if (enabled) {
      startReminders();
    } else {
      stopReminders();
    }
  };

  let reminderInterval: number | null = null;

  const startReminders = () => {
    if (reminderInterval) window.clearInterval(reminderInterval);
    reminderInterval = window.setInterval(() => {
      if (notificationPermission === "granted") {
        new Notification("HydraFlow Reminder", {
          body: "Time for a sip! Stay hydrated 🌊",
          icon: "/favicon.ico",
        });
      } else {
        // Fallback to toast if tab is open
        showSuccess("Gentle reminder: Time to drink some water! 🌊");
      }
    }, interval * 60 * 1000);
  };

  const stopReminders = () => {
    if (reminderInterval) {
      window.clearInterval(reminderInterval);
      reminderInterval = null;
    }
  };

  React.useEffect(() => {
    if (remindersEnabled) startReminders();
    return () => stopReminders();
  }, [remindersEnabled, interval]);

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200/50 space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center">
        <Bell className="h-6 w-6 mr-2 text-blue-500" />
        Gentle Reminders
      </h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Enable Reminders</p>
            <p className="text-sm text-gray-600">Get notifications every {interval} minutes.</p>
          </div>
          <Switch checked={remindersEnabled} onCheckedChange={toggleReminders} />
        </div>
        {remindersEnabled && (
          <div className="space-y-2">
            <label className="text-sm font-medium">Reminder Interval (minutes)</label>
            <div className="flex space-x-2">
              {[30, 60, 90, 120].map((opt) => (
                <Button
                  key={opt}
                  variant={interval === opt ? "default" : "outline"}
                  size="sm"
                  onClick={() => setReminderInterval(opt)}
                >
                  {opt}
                </Button>
              ))}
            </div>
          </div>
        )}
        {notificationPermission === "default" && remindersEnabled && (
          <Button onClick={requestPermission} variant="outline">
            Allow Notifications for Better Reminders
          </Button>
        )}
        <p className="text-sm text-gray-500">
          Reminders help you stay on track. We'll never spam you!
        </p>
      </div>
    </div>
  );
};

export default ReminderSettings;