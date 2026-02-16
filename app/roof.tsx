import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { renderInput } from "./components/renderInput";
import ScreenWrapper from "./components/ScreenWrapper"; // ✅ GLOBAL WRAPPER
import StepBar from "./components/StepBar";
import SurveyHeader from "./components/SurveyHeader";

export default function RoofScreen() {
  /* ================= READ PARAMS ================= */
  const params = useLocalSearchParams();
  const surveyId = typeof params.surveyId === "string" ? params.surveyId : undefined;
  const mode = typeof params.mode === "string" ? params.mode : undefined;

  const goPrev = () => {
    router.replace({
      pathname: "/site",
      params: { surveyId, mode },
    });
  };

  const goNext = () => {
    router.replace({
      pathname: "/electrical",
      params: { surveyId, mode },
    });
  };

  /* ================= UI ================= */
  return (
    <ScreenWrapper
      footer={
        <View style={styles.footerRow}>
          <Pressable style={styles.prev} onPress={goPrev}>
            <Text style={styles.prevText}>← Previous</Text>
          </Pressable>

          <Pressable style={styles.next} onPress={goNext}>
            <Text style={styles.nextText}>Next →</Text>
          </Pressable>
        </View>
      }
    >
      {/* Unified Dark Header Section */}
      <View style={styles.topSection}>
        <SurveyHeader step={3} />
        <StepBar active={3} />
      </View>

      {/* Main Content Container with Side Gaps */}
      <View style={styles.container}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionIcon}>🏠</Text>
          <Text style={styles.sectionTitle}>Roof Details</Text>
        </View>

        {renderInput("home", "Roof Type", "e.g., Comp Shingle, Flat Tile, Metal", "roof")}
        {renderInput("construct", "Attachment / Mounting Manufacturer", "Enter manufacturer", "roof")}
        {renderInput("resize", "Attachment Spacing", "e.g., 4' or 6'", "roof")}
        {renderInput("business", "Rail Manufacturer", "Enter rail manufacturer", "roof")}
        {renderInput("document-text", "Structural Details", "Enter structural details", "roof")}
        {renderInput("layers", "Structural Type", "e.g., Rafters, Truss, Other", "roof")}
        {renderInput("resize", "Rafter Size", "e.g., 2X4, 2X6, 2X8", "roof")}
        {renderInput("eye", "Roof Exposure", "e.g., Attic, Exposed, Vaulted", "roof")}
        {renderInput("trending-up", "Roof Pitch", "e.g., 4/12", "roof")}
        {renderInput("navigate", "Azimuth", "Enter azimuth", "roof")}
      </View>
    </ScreenWrapper>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  topSection: {
    backgroundColor: "#161b2b", // Matches dark header theme
    paddingBottom: 15,
    marginTop: -1, 
    marginHorizontal: 0,
  },
  container: {
    backgroundColor: "transparent",
    paddingTop: 24,
    paddingBottom: 40,
    paddingHorizontal: 20, // Fixes "bulky" look to match other screens
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10, // Logo moved a little down as requested
  },
  sectionIcon: {
    fontSize: 22,
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: '100%',
  },
  prev: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#cbd5f5",
  },
  prevText: {
    fontSize: 16,
    color: "#64748B",
    fontWeight: "600",
  },
  next: {
    backgroundColor: "#f59e0b",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
  },
  nextText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});