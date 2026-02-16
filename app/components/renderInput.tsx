import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { useSurvey } from "./context/SurveyContext";

type SectionType =
  | "customer"
  | "site"
  | "roof"
  | "electrical"
  | "adders";

export function renderInput(
  icon: any,
  label: string,
  placeholder: string = "",
  section: SectionType
) {
  const { survey, updateSection } = useSurvey();

  return (
    <View style={styles.wrapper}>
      <View style={styles.labelRow}>
        <Ionicons name={icon} size={18} color="#64748b" />
        <Text style={styles.label}>{label}</Text>
      </View>

      <TextInput
        value={survey?.[section]?.[label] || ""}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        style={styles.input}
        onChangeText={(text) =>
          updateSection(section, label, text)
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#334155",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
});
