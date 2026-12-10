import { colors } from "@/styles/global";
import {
  cancelMealReminders,
  requestPermissions,
  scheduleMealReminders,
} from "@/utils/notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, StyleSheet, Switch, Text, View } from "react-native";

const REMINDERS_KEY = "remindersEnabled";

export default function ReminderToggle() {
  const [enabled, setEnabled] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(REMINDERS_KEY).then((val) => {
      if (active) setEnabled(val === "true");
    });
    return () => {
      active = false;
    };
  }, []);

  const toggle = useCallback(async (value: boolean) => {
    if (busy.current) return;
    busy.current = true;

    // Update the switch immediately so the thumb animates without waiting on async work
    setEnabled(value);

    try {
      if (value) {
        const granted = await requestPermissions();
        if (!granted) {
          setEnabled(false);
          Alert.alert(
            "Permission needed",
            "Allow notifications to enable reminders.",
          );
          return;
        }
        await scheduleMealReminders();
      } else {
        await cancelMealReminders();
      }
      await AsyncStorage.setItem(REMINDERS_KEY, String(value));
    } catch (e) {
      setEnabled(!value);
      Alert.alert("Reminder error", String(e));
    } finally {
      busy.current = false;
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Meal Reminders</Text>
      <Switch
        value={enabled}
        onValueChange={toggle}
        trackColor={{ false: colors.surface, true: colors.primary }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30,
  },
  label: {
    color: colors.text,
    fontSize: 16,
  },
});
