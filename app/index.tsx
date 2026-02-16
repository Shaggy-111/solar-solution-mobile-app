import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Assuming deleteSurvey is exported from your storage file
import { deleteSurvey, getSurveys } from "./storage/surveyStorage";

type SurveyItem = {
  id: string;
  customerName?: string;
  status: "completed" | "draft";
  createdAt: string;
};

export default function DashboardScreen() {
  const [surveys, setSurveys] = useState<SurveyItem[]>([]);
  const [search, setSearch] = useState("");

  useFocusEffect(
    useCallback(() => {
      loadSurveys();
    }, [])
  );

  const loadSurveys = async () => {
    try {
      const data = await getSurveys();
      setSurveys(data ?? []);
    } catch (err) {
      console.log("Error loading surveys:", err);
      setSurveys([]);
    }
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      "Delete Survey",
      `Are you sure you want to delete the survey for ${name || "this customer"}?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive", 
          onPress: async () => {
            await deleteSurvey(id);
            loadSurveys(); // Refresh list after deletion
          } 
        },
      ]
    );
  };

  const total = surveys.length;
  const completed = surveys.filter((s) => s.status === "completed").length;
  const drafts = surveys.filter((s) => s.status === "draft").length;

  const filteredSurveys = surveys.filter((s) =>
    (s.customerName ?? "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <SafeAreaView edges={["top"]} style={styles.safeHeader}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoBox}>
              <Ionicons name="sunny" size={22} color="#fff" />
            </View>
            <View>
              {/* Updated App Name */}
              <Text style={styles.appTitle}>Solar Solution</Text>
              <Text style={styles.appSubtitle}>
                Site Survey Management
              </Text>
            </View>
          </View>

          <Pressable
            style={styles.newSurveyBtn}
            onPress={() => router.push("/customer")}
          >
            <Ionicons name="add" size={18} color="#fff" />
            <Text style={styles.newSurveyText}>New Survey</Text>
          </Pressable>
        </View>
      </SafeAreaView>

      {/* SEARCH + STATS */}
      <View style={styles.statsCard}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#94a3b8" />
          <TextInput
            placeholder="Search by customer name"
            placeholderTextColor="#94a3b8"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.statsRow}>
          <StatItem label="Total" value={String(total)} />
          <StatItem label="Completed" value={String(completed)} highlight />
          <StatItem label="Drafts" value={String(drafts)} isDraft />
        </View>
      </View>

      {/* LIST */}
      {filteredSurveys.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons name="document-text" size={32} color="#f59e0b" />
          </View>
          <Text style={styles.emptyTitle}>No surveys yet</Text>
          <Text style={styles.emptySubtitle}>
            Create your first site survey to get started
          </Text>
          <Pressable
            style={styles.createBtn}
            onPress={() => router.push("/customer")}
          >
            <Ionicons name="add" size={18} color="#fff" />
            <Text style={styles.createBtnText}>Create Survey</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredSurveys}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          renderItem={({ item }) => (
            <View style={styles.listCardWrapper}>
              <Pressable
                style={styles.listCard}
                onPress={() =>
                  router.push({
                    pathname: "/customer",
                    params: {
                      surveyId: item.id,
                      mode: "edit",
                    },
                  })
                }
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.customerName} numberOfLines={1}>
                    {item.customerName || "Untitled Survey"}
                  </Text>
                  <Text style={styles.date}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </Text>
                  <View
                    style={[
                      styles.statusBadge,
                      item.status === "completed" ? styles.completed : styles.draft,
                    ]}
                  >
                    <Text style={styles.statusText}>
                      {item.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* DELETE BUTTON */}
                <Pressable 
                  onPress={() => handleDelete(item.id, item.customerName || "")}
                  style={styles.deleteBtn}
                >
                  <Ionicons name="trash-outline" size={20} color="#ef4444" />
                </Pressable>
              </Pressable>
            </View>
          )}
        />
      )}
    </View>
  );
}

function StatItem({
  label,
  value,
  highlight,
  isDraft
}: {
  label: string;
  value: string;
  highlight?: boolean;
  isDraft?: boolean;
}) {
  return (
    <View style={styles.statItem}>
      <Text
        style={[
          styles.statValue,
          highlight ? { color: "#16a34a" } : isDraft ? { color: "#ca8a04" } : {},
        ]}
      >
        {value}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  safeHeader: { backgroundColor: "#0f172a" },
  header: {
    backgroundColor: "#0f172a",
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  logoBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#f59e0b",
    justifyContent: "center",
    alignItems: "center",
  },
  appTitle: { fontSize: 20, fontWeight: "800", color: "#fff" },
  appSubtitle: { fontSize: 12, color: "#94a3b8" },
  newSurveyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f59e0b",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  newSurveyText: { color: "#fff", fontWeight: "600", fontSize: 13 },
  statsCard: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 18,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: "#0f172a" },
  statsRow: { flexDirection: "row", justifyContent: "space-between" },
  statItem: { alignItems: "center", flex: 1 },
  statValue: { fontSize: 22, fontWeight: "800", color: "#0f172a" },
  statLabel: { fontSize: 11, color: "#64748b", marginTop: 2, fontWeight: "500" },
  emptyState: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 40 },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fef3c7",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: "#1e293b", marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: "#64748b", textAlign: "center", marginBottom: 24 },
  createBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#f59e0b",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  createBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  listCardWrapper: { marginBottom: 12 },
  listCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  customerName: { fontSize: 17, fontWeight: "700", color: "#1e293b" },
  date: { fontSize: 12, color: "#94a3b8", marginTop: 4 },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 8,
  },
  completed: { backgroundColor: "#dcfce7" },
  draft: { backgroundColor: "#fef3c7" },
  statusText: { fontSize: 10, fontWeight: "800", color: "#1e293b" },
  deleteBtn: {
    padding: 10,
    backgroundColor: "#fff1f2",
    borderRadius: 10,
    marginLeft: 10,
  },
});