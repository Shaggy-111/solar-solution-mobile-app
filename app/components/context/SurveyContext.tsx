import React, { createContext, useContext, useState } from "react";

type SectionData = Record<string, any>;

type SurveyData = {
  customer: SectionData;
  site: SectionData;
  roof: SectionData;
  electrical: SectionData;
  adders: SectionData;
  photos: {
    items?: string;
    preparedBy?: string;
    companyLogo?: string;
    companyName?: string;
  };
};

type SurveyContextType = {
  survey: SurveyData;
  updateSection: (section: keyof SurveyData, key: string, value: any) => void;
  loadSurvey: (data: SurveyData) => void;
  resetSurvey: () => void;
};

const SurveyContext = createContext<SurveyContextType | null>(null);

const EMPTY_SURVEY: SurveyData = {
  customer: {},
  site: {},
  roof: {},
  electrical: {},
  adders: {},
  photos: {},
};

export const SurveyProvider = ({ children }: { children: React.ReactNode }) => {
  const [survey, setSurvey] = useState<SurveyData>(EMPTY_SURVEY);

  /* ================= UPDATE FIELD ================= */
  const updateSection = (
    section: keyof SurveyData,
    key: string,
    value: any
  ) => {
    setSurvey((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [key]: value,
      },
    }));
  };

  /* ================= LOAD EXISTING SURVEY (EDIT MODE) ================= */
  const loadSurvey = (data: SurveyData) => {
    if (!data) return;
    setSurvey({
      customer: data.customer || {},
      site: data.site || {},
      roof: data.roof || {},
      electrical: data.electrical || {},
      adders: data.adders || {},
      photos: data.photos || {},
    });
  };

  /* ================= RESET (NEW SURVEY) ================= */
  const resetSurvey = () => {
    setSurvey(EMPTY_SURVEY);
  };

  return (
    <SurveyContext.Provider
      value={{
        survey,
        updateSection,
        loadSurvey,
        resetSurvey,
      }}
    >
      {children}
    </SurveyContext.Provider>
  );
};

export const useSurvey = () => {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error("useSurvey must be used inside SurveyProvider");
  return ctx;
};
