import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { renderInput } from "./components/renderInput";
import ScreenWrapper from "./components/ScreenWrapper";
import StepBar from "./components/StepBar";
import SurveyHeader from "./components/SurveyHeader";

export default function SiteScreen() {
  /* ================= READ PARAMS ================= */
  const params = useLocalSearchParams();
  const surveyId = typeof params.surveyId === "string" ? params.surveyId : undefined;
  const mode = typeof params.mode === "string" ? params.mode : undefined;

  const goPrev = () => {
    router.replace({
      pathname: "/customer",
      params: { surveyId, mode },
    });
  };

  const goNext = () => {
    router.replace({
      pathname: "/roof",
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
        <SurveyHeader step={2} />
        <StepBar active={2} />
      </View>

      {/* Main Content Container with Side Gaps */}
      <View style={styles.container}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionIcon}>☀️</Text>
          <Text style={styles.sectionTitle}>Site Details</Text>
        </View>

        {renderInput("home", "Install Type (ROOF / GROUND)", "Roof or Ground", "site")}
        {renderInput("flash", "DC System Size (KW)", "Enter DC size", "site")}
        {renderInput("flash", "AC System Size (KW)", "Enter AC size", "site")}
        {renderInput("cube", "Module Manufacturer", "Enter manufacturer", "site")}
        {renderInput("cube", "Module Model", "Enter model", "site")}
        {renderInput("calculator", "Module Wattage (W)", "Enter wattage", "site")}
        {renderInput("grid", "Module Quantity", "Enter quantity", "site")}
        {renderInput("cube", "Inverter Model", "Enter inverter model", "site")}
        {renderInput("grid", "Inverter Quantity", "Enter quantity", "site")}
        
        {/* FIXED: Using battery-charging to avoid the ? symbol */}
        {renderInput("battery-charging", "Battery Model", "Enter battery model", "site")}
        {renderInput("grid", "Battery Count", "Enter battery count", "site")}
      </View>
    </ScreenWrapper>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  topSection: {
    backgroundColor: "#161b2b", // Dark blue matches header
    paddingBottom: 15,
    marginTop: -1, 
    marginHorizontal: 0,
  },
  container: {
    backgroundColor: "transparent",
    paddingTop: 24,
    paddingBottom: 40,
    paddingHorizontal: 20, // FIX: Side gaps for "Zoom Out" look
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10, // Moves logo/header slightly down per request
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