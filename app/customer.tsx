import { Ionicons } from "@expo/vector-icons";
import {
  router,
  useFocusEffect,
  useLocalSearchParams,
} from "expo-router";
import { useCallback } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import ScreenWrapper from "./components/ScreenWrapper";
import StepBar from "./components/StepBar";
import SurveyHeader from "./components/SurveyHeader";
import { useSurvey } from "./components/context/SurveyContext";
import { renderInput } from "./components/renderInput";
import { getSurveyById } from "./storage/surveyStorage";

export default function CustomerScreen() {
  /* ================= READ PARAMS ================= */
  const params = useLocalSearchParams();
  const surveyId = typeof params.surveyId === "string" ? params.surveyId : undefined;
  const mode = typeof params.mode === "string" ? params.mode : undefined;

  const { loadSurvey, resetSurvey } = useSurvey();

  /* ================= LOAD SURVEY (EDIT MODE) ================= */
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const load = async () => {
        if (mode === "edit" && surveyId) {
          const saved = await getSurveyById(surveyId);
          if (saved?.data && isActive) {
            loadSurvey(saved.data);
          }
        } else {
          if (!surveyId && mode !== "edit") {
            resetSurvey();
          }
        }
      };

      load();
      return () => { isActive = false; };
    }, [surveyId, mode])
  );

  /* ================= UI ================= */
  return (
    <ScreenWrapper
      footer={
        <View style={styles.footerRow}>
          {/* Previous - Navigates back to Dashboard */}
          <Pressable onPress={() => router.back()} style={styles.prevBtn}>
            <Text style={styles.prevText}>← Previous</Text>
          </Pressable>

          {/* Next - Navigates to Site Details */}
          <Pressable
            style={styles.next}
            onPress={() =>
              router.replace({
                pathname: "/site",
                params: { surveyId, mode },
              })
            }
          >
            <Text style={styles.nextText}>Next →</Text>
          </Pressable>
        </View>
      }
    >
      {/* Unified Dark Header Block */}
      <View style={styles.topSection}>
        <SurveyHeader step={1} />
        <StepBar active={1} />
      </View>

      {/* Main Form Content */}
      <View style={styles.container}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionIcon}>
            <Ionicons name="person" size={18} color="#fff" />
          </View>
          <Text style={styles.sectionTitle}>Customer Information</Text>
        </View>

        {renderInput("person", "Customer Name", "Enter name", "customer")}
        {renderInput("location", "Customer Address", "Enter address", "customer")}
        {renderInput("business", "Jurisdiction", "Enter jurisdiction", "customer")}
        {renderInput("call", "Telephone / Mobile", "Enter phone number", "customer")}
        {renderInput("mail", "Email", "Enter email", "customer")}
        {renderInput("construct", "Contractor", "Enter contractor name", "customer")}
        {renderInput(
          "document-text",
          "License Number & Class",
          "Enter license details",
          "customer"
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  topSection: {
    backgroundColor: "#161b2b",
    paddingBottom: 15,
    marginTop: -1,
  },
  container: {
    backgroundColor: "transparent",
    paddingTop: 24,
    paddingBottom: 40,
    paddingHorizontal: 20, // Fixes the edge-to-edge "bulky" look
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
    marginTop: 10, // Moves the header and logo (icon) a little down
  },
  sectionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F59E0B",
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: '100%',
  },
  prevBtn: {
    paddingVertical: 12,
  },
  prevText: {
    color: "#64748B",
    fontSize: 16,
    fontWeight: "600",
  },
  next: {
    backgroundColor: "#F59E0B",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
    elevation: 4,
    shadowColor: "#F59E0B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  nextText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});