import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

type Step = {
  id: number;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
};

const steps = [
  { id: 1, label: "Customer", icon: "person", route: "/customer" },
  { id: 2, label: "Site", icon: "flash", route: "/site" },
  { id: 3, label: "Roof", icon: "home", route: "/roof" },
  { id: 4, label: "Electrical", icon: "settings", route: "/electrical" },
  { id: 5, label: "Adders", icon: "add", route: "/adders" },
  // FIX: Change route from /review to /photos so it opens the photo upload screen
  { id: 6, label: "Photos", icon: "camera", route: "/photos" }, 
] as const;

export default function StepBar({ active }: { active: number }) {
  return (
    <View style={styles.outerContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {steps.map((step) => {
          const isActive = step.id === active;
          const isCompleted = step.id < active;

          return (
            <Pressable
              key={step.id}
              style={[
                styles.step,
                isActive && styles.activeStep,
              ]}
              onPress={() => router.replace(step.route)}
            >
              <View style={[
                styles.iconCircle,
                (isActive || isCompleted) && styles.activeIconCircle,
                isCompleted && styles.completedIconCircle
              ]}>
                <Ionicons
                  name={isCompleted ? "checkmark" : step.icon}
                  size={18}
                  color={isActive ? "#f59e0b" : isCompleted ? "#10b981" : "#9ca3af"}
                />
              </View>

              <Text
                style={[
                  styles.label,
                  isActive && styles.activeLabel,
                  isCompleted && styles.completedLabel,
                ]}
              >
                {step.label}
              </Text>
              
              {isActive && <View style={styles.activeIndicator} />}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: "#161b2b", // Matches your dark header unified block
    paddingBottom: 10,
  },
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    alignItems: "center",
    gap: 20, // Space between step items
  },
  step: {
    alignItems: "center",
    paddingVertical: 8,
    minWidth: 65,
  },
  activeStep: {
    opacity: 1,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.05)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  activeIconCircle: {
    backgroundColor: "rgba(245, 158, 11, 0.1)",
    borderWidth: 1,
    borderColor: "#f59e0b",
  },
  completedIconCircle: {
    backgroundColor: "rgba(16, 185, 129, 0.1)",
    borderColor: "#10b981",
    borderWidth: 1,
  },
  label: {
    fontSize: 11,
    color: "#94a3b8",
    fontWeight: "500",
  },
  activeLabel: {
    color: "#f59e0b",
    fontWeight: "700",
  },
  completedLabel: {
    color: "#10b981",
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -10,
    width: '100%',
    height: 3,
    backgroundColor: '#f59e0b',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  }
});