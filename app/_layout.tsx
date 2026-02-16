import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { SurveyProvider } from "./components/context/SurveyContext";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <SurveyProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#f8fafc" }, // 🔥 remove white gap globally
          }}
        />
      </SurveyProvider>
    </SafeAreaProvider>
  );
}
