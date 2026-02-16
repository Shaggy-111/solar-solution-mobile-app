import * as FileSystem from "expo-file-system/legacy";
import * as Print from "expo-print";
import { router, useLocalSearchParams } from "expo-router";

import * as Sharing from "expo-sharing";
import React from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import "react-native-get-random-values";
import { v4 as uuid } from "uuid";

import StepBar from "./components/StepBar";
import SurveyHeader from "./components/SurveyHeader";
import { useSurvey } from "./components/context/SurveyContext";
import { saveSurvey } from "./storage/surveyStorage";

const PDF_FIELDS = {
  customer: [
    "Customer Name",
    "Customer Address",
    "Jurisdiction",
    "Telephone / Mobile",
    "Email",
    "Contractor",
    "License Number & Class",
  ],
  site: [
    "Install Type (ROOF / GROUND)",
    "DC System Size (KW)",
    "AC System Size (KW)",
    "Module Manufacturer",
    "Module Model",
    "Module Wattage (W)",
    "Module Quantity",
    "Inverter Model",
    "Inverter Quantity",
    "Battery Model",
    "Battery Count",
  ],
  roof: [
    "Roof Type",
    "Attachment / Mounting Manufacturer",
    "Attachment Spacing",
    "Rail Manufacturer",
    "Structural Details",
    "Structural Type",
    "Rafter Size",
    "Roof Exposure",
    "Roof Pitch",
    "Azimuth",
  ],
  electrical: [
    "Service Type (Overhead / Underground)",
    "Utility Company",
    "Meter Number",
    "Main Panel Rating",
    "Main Breaker Rating",
    "Sub Panel Details",
    "Interconnection Point",
    "Interconnection Method",
    "Main Panel Location",
    "Sub Panel Location",
    "AC Disconnect Required (Yes / No)",
    "AC Disconnect Model",
    "Production Meter Required (Yes / No)",
    "Production Meter Model",
  ],
  adders: [
    "MPU (Main Panel Upgrade) – Yes or No",
    "Existing System – Yes or No",
    "Existing System Name",
    "Snow Load – Yes or No",
    "Battery – Yes or No",
    "Additional Notes",
  ],
} as const;

type SectionKey = keyof typeof PDF_FIELDS;

export default function ReviewScreen() {
  const { survey } = useSurvey();
  const params = useLocalSearchParams();

  const surveyId =
    typeof params.surveyId === "string" ? params.surveyId : undefined;

  const mode =
    typeof params.mode === "string" ? params.mode : undefined;

  const photos: string[] = survey.photos?.items
    ? JSON.parse(survey.photos.items)
    : [];

  const preparedBy = survey.photos?.preparedBy || "NA";
  const companyName = survey.photos?.companyName?.trim() || "NA";

  const convertImageToBase64 = async (uri: string): Promise<string | null> => {
    try {
      if (!uri) return null;
      const safeUri = uri.startsWith("file://") ? uri : `file://${uri}`;
      const base64 = await FileSystem.readAsStringAsync(safeUri, {
        encoding: "base64",
      });
      return `data:image/jpeg;base64,${base64}`;
    } catch (error) {
      console.warn("Photo conversion failed:", error);
      return null;
    }
  };

  const getValueOrNA = (value: any) => {
    if (value === undefined || value === null) return "NA";
    const v = String(value).trim();
    return v === "" ? "NA" : v;
  };

  const renderTableRowsFromMaster = (
    sectionKey: SectionKey,
    data?: Record<string, any>
  ) => {
    const fields = PDF_FIELDS[sectionKey] || [];
    return fields
      .map((field) => {
        const value = data?.[field];
        return `
          <tr>
            <td class="label">${field}</td>
            <td class="value">${getValueOrNA(value)}</td>
          </tr>
        `;
      })
      .join("");
  };

  const generatePDF = async () => {
    try {
      Alert.alert("Generating PDF", "Preparing report...");

      const logoUri = survey.photos?.companyLogo;
      const base64Logo = logoUri ? await convertImageToBase64(logoUri) : null;

      const layoutUri = survey.adders?.layoutImage;
      const base64Layout = layoutUri ? await convertImageToBase64(layoutUri) : null;

      const base64Photos = await Promise.all(photos.map(convertImageToBase64));
      const validPhotos = base64Photos.filter(Boolean) as string[];

      const customerName =
        survey.customer?.["Customer Name"]?.trim() || "Unnamed Customer";

      const html = `
      <html>
        <head>
          <style>
            @page {
              margin: 15mm;
            }

            body {
              font-family: 'Helvetica', Arial, sans-serif;
              color: #1f2937;
              margin: 0;
              padding: 0;
              line-height: 1.5;
            }

            .content-wrapper {
              padding-top: 10px;
            }

            .header {
              border-bottom: 3px solid #f59e0b;
              padding-bottom: 15px;
              margin-bottom: 25px;
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
            }

            .header-left { width: 45%; }
            .header-right { width: 50%; text-align: right; }

            .logo-wrap {
              display:flex;
              flex-direction:column;
              align-items:flex-start;
              gap:6px;
            }

            .logo-img {
              max-width: 180px;
              max-height: 70px;
              object-fit: contain;
            }

            .company-name {
              font-size: 14px;
              font-weight: 800;
              color: #111827;
              letter-spacing: 0.4px;
              text-transform: uppercase;
            }

            .title {
              font-size: 22px;
              font-weight: 800;
              margin: 0;
              color: #111827;
              text-transform: uppercase;
            }

            .subline {
              margin-top: 4px;
              font-size: 11px;
              color: #4b5563;
            }

            .section-container {
              page-break-inside: avoid;
              margin-bottom: 20px;
            }

            .section-header {
              font-size: 13px;
              font-weight: 800;
              padding: 8px 12px;
              background: #f9fafb;
              color: #111827;
              border-left: 4px solid #f59e0b;
              margin-bottom: 8px;
              text-transform: uppercase;
            }

            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 10px;
            }

            td {
              padding: 8px 10px;
              font-size: 11px;
              border-bottom: 1px solid #f3f4f6;
              vertical-align: top;
            }

            .label {
              width: 40%;
              color: #6b7280;
              font-weight: 700;
              font-size: 9px;
              text-transform: uppercase;
              letter-spacing: 0.3px;
            }

            .value {
              width: 60%;
              color: #111827;
              font-weight: 500;
              font-size: 11px;
            }

            .page-break { page-break-before: always; }

            .layout-img {
              width: 100%;
              max-height: 450px;
              object-fit: contain;
              border: 1px solid #e5e7eb;
              border-radius: 4px;
              margin-top: 10px;
              display: block;
            }

            .photo-grid {
              display: flex;
              flex-wrap: wrap;
              gap: 10px;
              margin-top: 10px;
            }

            .photo-card {
              width: 45%;
              margin-bottom: 15px;
              page-break-inside: avoid;
            }

            .photo-card img {
              width: 100%;
              height: 220px;
              object-fit: contain;
              background-color: #f3f4f6;
              border-radius: 4px;
              border: 1px solid #e5e7eb;
            }

            .footer {
              margin-top: 30px;
              text-align: center;
              font-size: 10px;
              font-weight: 700;
              color: #b45309;
              padding-top: 10px;
              border-top: 1px solid #f3f4f6;
            }
          </style>
        </head>

        <body>
          <div class="content-wrapper">
            <div class="header">
              <div class="header-left">
                ${
                  base64Logo
                    ? `
                      <div class="logo-wrap">
                        <img src="${base64Logo}" class="logo-img" />
                        <div class="company-name">${companyName}</div>
                      </div>
                    `
                    : `
                      <div class="logo-wrap">
                        <div class="company-name">${companyName}</div>
                      </div>
                    `
                }
              </div>

              <div class="header-right">
                <h1 class="title">Design & Engineering Report</h1>
                <div class="subline">
                  Prepared by: <b>${preparedBy}</b> | Date: ${new Date().toLocaleDateString()}
                </div>
              </div>
            </div>

            <div style="margin-bottom: 20px; font-size: 13px;">
              <b>Customer:</b> ${customerName}
            </div>

            <div class="section-container">
              <div class="section-header">1. Customer Information</div>
              <table>${renderTableRowsFromMaster("customer", survey.customer)}</table>
            </div>

            <div class="section-container">
              <div class="section-header">2. Site Details</div>
              <table>${renderTableRowsFromMaster("site", survey.site)}</table>
            </div>

            <div class="section-container">
              <div class="section-header">3. Roof Details</div>
              <table>${renderTableRowsFromMaster("roof", survey.roof)}</table>
            </div>

            <div class="section-container">
              <div class="section-header">4. Electrical Information</div>
              <table>${renderTableRowsFromMaster("electrical", survey.electrical)}</table>
            </div>

            <div class="section-container">
              <div class="section-header">5. Adders & Upgrades</div>
              <table>${renderTableRowsFromMaster("adders", survey.adders)}</table>
            </div>

            ${
              base64Layout
                ? `
                  <div class="page-break"></div>
                  <div class="section-header">6. Module Layout Plan</div>
                  <div style="text-align:center;">
                    <img src="${base64Layout}" class="layout-img" />
                  </div>
                `
                : ""
            }

            <div class="page-break"></div>
            <div class="section-header">7. Site Photos</div>
            <div class="photo-grid">
              ${
                validPhotos.length > 0
                  ? validPhotos
                      .map((p) => `<div class="photo-card"><img src="${p}" /></div>`)
                      .join("")
                  : `<p style="color:#6b7280;">No photos available</p>`
              }
            </div>

            <div class="footer">Generated with Solar Solution</div>
          </div>
        </body>
      </html>
    `;

      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri, {
        UTI: ".pdf",
        mimeType: "application/pdf",
      });
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Could not generate PDF.");
    }
  };

  const handleComplete = async () => {
    const idToUse = surveyId || uuid();

    await saveSurvey({
      id: idToUse,
      customerName: survey.customer?.["Customer Name"] || "Unnamed",
      status: "completed",
      createdAt: new Date().toISOString(),
      data: survey,
    });

    router.replace("/");
  };


  const renderSectionUI = (
    title: string,
    sectionKey: SectionKey,
    data?: Record<string, any>
  ) => {
    const fields = PDF_FIELDS[sectionKey];
    return (
      <View style={styles.card} key={sectionKey}>
        <Text style={styles.sectionTitleUI}>{title}</Text>

        {fields.map((k) => (
          <View key={k} style={styles.row}>
            <Text style={styles.labelUI}>{k}</Text>
            <Text style={styles.valueUI}>{getValueOrNA(data?.[k])}</Text>
          </View>
        ))}

        {sectionKey === "adders" && survey.adders?.layoutImage && (
          <View style={{ marginTop: 10 }}>
            <Text style={styles.labelUI}>Module Layout</Text>
            <Image
              source={{ uri: survey.adders.layoutImage }}
              style={styles.layoutPreview}
              resizeMode="contain"
            />
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f8fafc" }}>
      <SurveyHeader step={6} />
      <StepBar active={6} />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Review & Submit</Text>

        {renderSectionUI("Customer Details", "customer", survey.customer)}
        {renderSectionUI("Site Details", "site", survey.site)}
        {renderSectionUI("Roof Details", "roof", survey.roof)}
        {renderSectionUI("Electrical Details", "electrical", survey.electrical)}
        {renderSectionUI("Adders", "adders", survey.adders)}

        <View style={styles.card}>
          <Text style={styles.sectionTitleUI}>Site Photos</Text>
          <View style={styles.grid}>
            {photos.length > 0 ? (
              photos.map((uri, index) => (
                <Image key={index} source={{ uri }} style={styles.imageUI} />
              ))
            ) : (
              <Text style={styles.na}>No photos uploaded</Text>
            )}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitleUI}>Actions</Text>
          <View style={styles.actionGrid}>
            <Pressable style={[styles.actionBtn, styles.btnBlue]} onPress={generatePDF}>
              <Text style={styles.btnTextWhite}>📥 Download PDF</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footerUI}>
        <Pressable
          onPress={() =>
            router.replace({
              pathname: "/photos",
              params: { surveyId, mode },
            })
          }
        >
          <Text style={{ color: "#64748b", fontWeight: "600" }}>← Previous</Text>
        </Pressable>

        <Pressable style={styles.complete} onPress={handleComplete}>
          <Text style={{ color: "#fff", fontWeight: "600" }}>✔ Complete Survey</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 120 },
  title: { fontSize: 24, fontWeight: "800", marginBottom: 20, color: "#1e293b" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitleUI: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 14,
    color: "#f59e0b",
  },
  row: {
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingBottom: 4,
  },
  labelUI: {
    fontSize: 10,
    color: "#94a3b8",
    textTransform: "uppercase",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  valueUI: {
    fontSize: 15,
    fontWeight: "500",
    color: "#334155",
    marginTop: 2,
  },
  layoutPreview: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginTop: 8,
    backgroundColor: "#f8fafc",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  imageUI: { width: "48%", height: 120, borderRadius: 10, marginBottom: 10 },
  na: { color: "#94a3b8", fontStyle: "italic" },
  actionGrid: { flexDirection: "row" },
  actionBtn: { flex: 1, padding: 16, borderRadius: 12, alignItems: "center" },
  btnBlue: { backgroundColor: "#2563eb" },
  btnTextWhite: { color: "#fff", fontWeight: "700" },
  footerUI: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    alignItems: "center",
  },
  complete: {
    backgroundColor: "#10b981",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
});