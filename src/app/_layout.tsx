import { colors } from "@/styles/global";
import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.header,
    border: colors.surface,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={theme}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="edit-meal"
          options={{
            headerShown: true,
            title: "Edit Meal",
            animation: "fade",
            headerStyle: { backgroundColor: colors.header },
            headerTintColor: "#fff",
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
