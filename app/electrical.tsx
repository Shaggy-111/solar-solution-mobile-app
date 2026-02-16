import { router, useLocalSearchParams } from "expo-router";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { renderInput } from "./components/renderInput";
import ScreenWrapper from "./components/ScreenWrapper"; // ✅ GLOBAL SCROLL WRAPPER
import StepBar from "./components/StepBar";
import SurveyHeader from "./components/SurveyHeader";

export default function ElectricalScreen() {
  /* ================= READ PARAMS ================= */
  const params = useLocalSearchParams();
  const surveyId = typeof params.surveyId === "string" ? params.surveyId : undefined;
  const mode = typeof params.mode === "string" ? params.mode : undefined;

  /* ================= UI ================= */
  return (
    <ScreenWrapper
      footer={
        <View style={styles.footerRow}>
          <Pressable
            style={styles.prev}
            onPress={() =>
              router.replace({
                pathname: "/roof",
                params: { surveyId, mode },
              })
            }
          >
            <Text style={styles.prevText}>← Previous</Text>
          </Pressable>

          <Pressable
            style={styles.next}
            onPress={() =>
              router.replace({
                pathname: "/adders",
                params: { surveyId, mode },
              })
            }
          >
            <Text style={styles.nextText}>Next →</Text>
          </Pressable>
        </View>
      }
    >
      {/* Unified Dark Header Section */}
      <View style={styles.topSection}>
        <SurveyHeader step={4} />
        <StepBar active={4} />
      </View>

      <View style={styles.container}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionIcon}>⚡</Text>
          <Text style={styles.sectionTitle}>Electrical Details</Text>
        </View>

        {renderInput(
          "swap-horizontal",
          "Service Type (Overhead / Underground)",
          "e.g., Overhead or Underground",
          "electrical"
        )}

        {renderInput(
          "business",
          "Utility Company",
          "Enter utility company",
          "electrical"
        )}

        {renderInput(
          "speedometer",
          "Meter Number",
          "Enter meter number",
          "electrical"
        )}

        {renderInput(
          "flash",
          "Main Panel Rating",
          "e.g., 100A, 200A",
          "electrical"
        )}

        {renderInput(
          "flash",
          "Main Breaker Rating",
          "e.g., 100A, 200A",
          "electrical"
        )}

        {renderInput(
          "albums",
          "Sub Panel Details",
          "Enter sub panel details",
          "electrical"
        )}

        {renderInput(
          "git-compare",
          "Interconnection Point",
          "Enter interconnection point",
          "electrical"
        )}

        {renderInput(
          "git-network",
          "Interconnection Method",
          "Load / Line Side",
          "electrical"
        )}

        {renderInput(
          "location",
          "Main Panel Location",
          "Enter location",
          "electrical"
        )}

        {renderInput(
          "location-outline",
          "Sub Panel Location",
          "Enter sub panel location",
          "electrical"
        )}

        <View style={styles.divider} />

        <Text style={styles.subSectionTitle}>Additional Equipment</Text>

        {renderInput(
          "power",
          "AC Disconnect Required",
          "Enter Value",
          "electrical"
        )}

        {renderInput(
          "cube",
          "AC Disconnect Model",
          "Enter model",
          "electrical"
        )}

        {renderInput(
          "power",
          "Production Meter Required",
          "Enter Value",
          "electrical"
        )}

        {renderInput(
          "cube",
          "Production Meter Model",
          "Enter model",
          "electrical"
        )}
      </View>
    </ScreenWrapper>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  topSection: {
    backgroundColor: "#161b2b",
    paddingBottom: 15,
    marginTop: -1, 
    marginHorizontal: 0,
  },
  container: {
    backgroundColor: "transparent",
    paddingTop: 24,
    paddingBottom: 40,
    paddingHorizontal: 20, // Client "Zoom Out" fix
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 10, // Logo moved down per request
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
  subSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#0f172a",
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 20,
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