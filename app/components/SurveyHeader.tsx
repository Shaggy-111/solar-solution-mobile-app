import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import "react-native-get-random-values";
import { SafeAreaView } from "react-native-safe-area-context";
import { v4 as uuid } from "uuid";
import { saveSurvey } from "../storage/surveyStorage"; // ✅ Added
import { useSurvey } from "./context/SurveyContext"; // ✅ Added

type Props = {
  step: number;
  title?: string;
  subtitle?: string;
};

export default function SurveyHeader({
  step,
  title = "New Site",
  subtitle = "Survey",
}: Props) {
  const params = useLocalSearchParams();
  const { survey } = useSurvey(); // ✅ Get current form data

  const surveyId = typeof params.surveyId === "string" ? params.surveyId : undefined;
  const mode = typeof params.mode === "string" ? params.mode : undefined;

  /* ================= SAVE DRAFT LOGIC ================= */
  const handleSaveDraft = async () => {
    try {
      const idToUse = surveyId || uuid(); // Use existing ID or create new one
      
      const draftData = {
        id: idToUse,
        customerName: survey.customer?.["Customer Name"] || "Untitled Draft",
        status: "draft", // ✅ Set status as draft
        createdAt: new Date().toISOString(),
        data: survey, // ✅ Save all context data
      };

      await saveSurvey(draftData);
      
      Alert.alert("Draft Saved", "Your progress has been saved as a draft.", [
        { text: "OK", onPress: () => router.replace("/") } // Redirect to Dashboard
      ]);
    } catch (error) {
      Alert.alert("Error", "Could not save draft.");
      console.error(error);
    }
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.safe}>
      <LinearGradient colors={["#0F172A", "#1E293B"]} style={styles.container}>
        <View style={styles.row}>
          {/* BACK NAVIGATION */}
          <Pressable
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace("/");
              }
            }}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>

          {/* TITLES */}
          <View style={{ alignItems: "center" }}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
            <Text style={styles.step}>Step {step} of 6</Text>
          </View>

          {/* SAVE DRAFT BUTTON */}
          <Pressable onPress={handleSaveDraft} style={styles.saveBtn}>
            <Ionicons name="save-outline" size={22} color="#fff" />
            <Text style={styles.saveText}>Draft</Text>
          </Pressable>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: "#0F172A",
  },
  container: {
    paddingTop: 14,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  subtitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  step: {
    color: "#CBD5E1",
    fontSize: 13,
    marginTop: 2,
  },
  saveBtn: {
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "600",
    marginTop: 2,
  }
});