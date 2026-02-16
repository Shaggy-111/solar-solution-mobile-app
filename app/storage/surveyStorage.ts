import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "SAVED_SURVEYS";

/* ================= GET ALL SURVEYS ================= */
export async function getSurveys() {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.log("getSurveys error", error);
    return [];
  }
}

/* ================= GET SINGLE SURVEY BY ID ================= */
export async function getSurveyById(id: string) {
  try {
    const all = await getSurveys();
    return all.find((s: any) => s.id === id);
  } catch (error) {
    console.log("getSurveyById error", error);
    return null;
  }
}

/* ================= SAVE OR UPDATE SURVEY ================= */
export async function saveSurvey(survey: any) {
  try {
    const existing = await getSurveys();

    const index = existing.findIndex((s: any) => s.id === survey.id);

    if (index !== -1) {
      // UPDATE existing survey
      existing[index] = {
        ...existing[index], // keep existing fields
        ...survey,          // overwrite with new data (handles status: 'draft' vs 'completed')
        updatedAt: new Date().toISOString()
      };
    } else {
      // ADD new survey
      existing.unshift(survey);
    }

    await AsyncStorage.setItem(KEY, JSON.stringify(existing));
  } catch (error) {
    console.log("saveSurvey error", error);
  }
}

/* ================= DELETE SURVEY (FIX FOR THE ERROR) ================= */
export async function deleteSurvey(id: string) {
  try {
    const existing = await getSurveys();
    const filtered = existing.filter((s: any) => s.id !== id);
    await AsyncStorage.setItem(KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.log("deleteSurvey error", error);
    return false;
  }
}

/* ================= CLEAR ALL ================= */
export async function clearSurveys() {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch (error) {
    console.log("clearSurveys error", error);
  }
}