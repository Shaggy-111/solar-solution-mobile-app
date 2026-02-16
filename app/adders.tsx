import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSurvey } from "./components/context/SurveyContext";

import { renderInput } from "./components/renderInput";
import ScreenWrapper from "./components/ScreenWrapper"; // ✅ GLOBAL SCROLL FIX
import StepBar from "./components/StepBar";
import SurveyHeader from "./components/SurveyHeader";

export default function AddersScreen() {
  const { survey, updateSection } = useSurvey();

  /* ================= PARAMS ================= */
  const params = useLocalSearchParams();
  const surveyId = typeof params.surveyId === "string" ? params.surveyId : undefined;
  const mode = typeof params.mode === "string" ? params.mode : undefined;

  /* ================= STATE ================= */
  const [layoutImage, setLayoutImage] = useState<string | null>(
    survey.adders?.layoutImage || null
  );

  /* ================= IMAGE PICK ================= */
  const pickLayoutFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Gallery permission is required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 0.8,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setLayoutImage(uri);
      updateSection("adders", "layoutImage", uri);
    }
  };

  /* ================= UI ================= */
  return (
    <ScreenWrapper
      footer={
        <View style={styles.footerRow}>
          {/* PREVIOUS */}
          <Pressable
            style={styles.prev}
            onPress={() =>
              router.replace({
                pathname: "/electrical",
                params: { surveyId, mode },
              })
            }
          >
            <Text style={styles.prevText}>← Previous</Text>
          </Pressable>

          {/* NEXT → PHOTOS (STEP 6) */}
          <Pressable
            style={styles.next}
            onPress={() =>
              router.replace({
                pathname: "/photos",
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
        <SurveyHeader step={5} />
        <StepBar active={5} />
      </View>

      {/* Main Content Container */}
      <View style={styles.container}>
        {/* Header with adjusted spacing for symbols */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionIcon}>➕</Text>
          <Text style={styles.sectionTitle}>Adders & Upgrades</Text>
        </View>

        {/* Updated Placeholders to "Enter Value" */}
        {renderInput(
          "add",
          "MPU (Main Panel Upgrade)",
          "Enter Value",
          "adders"
        )}

        {renderInput(
          "layers",
          "Existing System",
          "Enter Value",
          "adders"
        )}

        {renderInput(
          "cube",
          "Existing System Name",
          "Enter system name",
          "adders"
        )}

        {renderInput(
          "snow",
          "Snow Load",
          "Enter Value",
          "adders"
        )}

        {/* FIXED: Changed icon from "battery" (which was failing) to "battery-charging" */}
        {renderInput(
          "battery-charging",
          "Battery",
          "Enter Value",
          "adders"
        )}

        {/* Module Layout */}
        <Text style={styles.subTitle}>Module Layout</Text>

        <Pressable style={styles.photoBox} onPress={pickLayoutFromGallery}>
          <Text style={styles.photoText}>🖼 Select Layout From Gallery</Text>
        </Pressable>

        {layoutImage && (
          <Image source={{ uri: layoutImage }} style={styles.previewImage} />
        )}

        {renderInput(
          "document-text",
          "Additional Notes",
          "Enter any additional notes...",
          "adders"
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
  subTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginVertical: 12,
    color: "#0f172a",
  },
  photoBox: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 14,
    backgroundColor: "#fff",
  },
  photoText: {
    fontSize: 14,
    color: "#2563eb",
    fontWeight: "500",
  },
  previewImage: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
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
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    backgroundColor: "#f59e0b",
  },
  nextText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});