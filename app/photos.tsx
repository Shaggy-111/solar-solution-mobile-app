import { Ionicons } from "@expo/vector-icons"; // Added for the cross icon
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { useSurvey } from "./components/context/SurveyContext";
import ScreenWrapper from "./components/ScreenWrapper";
import StepBar from "./components/StepBar";
import SurveyHeader from "./components/SurveyHeader";

export default function PreviewScreen() {
  const { survey, updateSection } = useSurvey();

  /* ================= PARAMS ================= */
  const params = useLocalSearchParams();
  const surveyId = typeof params.surveyId === "string" ? params.surveyId : undefined;
  const mode = typeof params.mode === "string" ? params.mode : undefined;

  /* ================= STATE ================= */
  const [photos, setPhotos] = useState<string[]>([]);
  const [preparedBy, setPreparedBy] = useState("");
  const [companyLogo, setCompanyLogo] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState("");

  /* ================= LOAD EXISTING ================= */
  useEffect(() => {
    if (survey.photos?.items) {
      setPhotos(JSON.parse(survey.photos.items));
    }
    if (survey.photos?.preparedBy) setPreparedBy(survey.photos.preparedBy);
    if (survey.photos?.companyLogo) setCompanyLogo(survey.photos.companyLogo);
    if (survey.photos?.companyName) setCompanyName(survey.photos.companyName);
  }, []);

  /* ================= SYNC CONTEXT ================= */
  useEffect(() => {
    updateSection("photos", "items", JSON.stringify(photos));
    updateSection("photos", "preparedBy", preparedBy);
    updateSection("photos", "companyLogo", companyLogo || "");
    updateSection("photos", "companyName", companyName);
  }, [photos, preparedBy, companyLogo, companyName]);

  /* ================= ACTIONS ================= */
  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return alert("Camera permission required");
    const res = await ImagePicker.launchCameraAsync({ quality: 0.7 });
    if (!res.canceled) setPhotos((p) => [...p, res.assets[0].uri]);
  };

  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return alert("Gallery permission required");
    const res = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      selectionLimit: 0,
      quality: 0.7,
    });
    if (!res.canceled) setPhotos((p) => [...p, ...res.assets.map((a) => a.uri)]);
  };

  const pickCompanyLogo = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ quality: 1 });
    if (!res.canceled) setCompanyLogo(res.assets[0].uri);
  };

  // REMOVE PHOTO FUNCTION
  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  /* ================= UI ================= */
  return (
    <ScreenWrapper
      footer={
        <View style={styles.footerRow}>
          <Pressable
            style={styles.prev}
            onPress={() => router.replace({ pathname: "/adders", params: { surveyId, mode } })}
          >
            <Text style={styles.prevText}>← Previous</Text>
          </Pressable>

          <Pressable
            style={styles.next}
            onPress={() => router.replace({ pathname: "/review", params: { surveyId, mode } })}
          >
            <Text style={styles.nextText}>Next →</Text>
          </Pressable>
        </View>
      }
    >
      <View style={styles.topSection}>
        <SurveyHeader step={6} />
        <StepBar active={6} />
      </View>

      <View style={styles.container}>
        <Text style={styles.heading}>Preview & Photos</Text>

        <Text style={styles.subHeading}>Company Logo</Text>
        <Pressable style={styles.logoBox} onPress={pickCompanyLogo}>
          {companyLogo ? (
            <View>
                <Image source={{ uri: companyLogo }} style={styles.logo} />
                <Pressable style={styles.removeLogoBtn} onPress={() => setCompanyLogo(null)}>
                    <Ionicons name="close-circle" size={24} color="#ef4444" />
                </Pressable>
            </View>
          ) : (
            <Text style={styles.logoText}>Select Company Logo</Text>
          )}
        </Pressable>

        <Text style={styles.subHeading}>Prepared By</Text>
        <TextInput
          value={preparedBy}
          onChangeText={setPreparedBy}
          placeholder="Enter name"
          style={styles.input}
        />

        <Text style={styles.subHeading}>Company Name</Text>
        <TextInput
          value={companyName}
          onChangeText={setCompanyName}
          placeholder="Enter company name"
          style={styles.input}
        />

        <Text style={styles.subHeading}>Site Photos</Text>
        <View style={styles.photoActions}>
          <Pressable style={styles.actionBtn} onPress={takePhoto}>
            <Text style={styles.actionText}>📷 Take Photo</Text>
          </Pressable>
          <Pressable style={styles.actionBtn} onPress={pickFromGallery}>
            <Text style={styles.actionText}>🖼 From Gallery</Text>
          </Pressable>
        </View>

        {photos.length === 0 && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>No site photos added</Text>
          </View>
        )}

        <View style={styles.grid}>
          {photos.map((uri, i) => (
            <View key={i} style={styles.imageContainer}>
              <Image source={{ uri }} style={styles.image} />
              <Pressable style={styles.removeBtn} onPress={() => removePhoto(i)}>
                <Ionicons name="close-circle" size={24} color="#ef4444" />
              </Pressable>
            </View>
          ))}
        </View>
      </View>
    </ScreenWrapper>
  );
}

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
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    color: "#0f172a",
    marginTop: 10,
  },
  subHeading: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
    color: "#0f172a",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#fff",
    color: "#0f172a",
  },
  logoBox: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  logo: {
    width: 150,
    height: 70,
    resizeMode: "contain",
  },
  logoText: {
    color: "#2563eb",
    fontWeight: "500",
  },
  photoActions: {
    flexDirection: "row",
    marginVertical: 12,
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderStyle: "dashed",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  actionText: {
    color: "#2563eb",
    fontWeight: "500",
  },
  placeholder: {
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#cbd5e1",
    borderRadius: 12,
    backgroundColor: "#f8fafc",
  },
  placeholderText: {
    color: "#64748b",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
  },
  imageContainer: {
    width: "48%",
    margin: "1%",
    position: "relative",
  },
  image: {
    width: "100%",
    height: 130,
    borderRadius: 10,
  },
  removeBtn: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#fff",
    borderRadius: 12,
    zIndex: 10,
  },
  removeLogoBtn: {
    position: "absolute",
    top: -10,
    right: -20,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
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
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});