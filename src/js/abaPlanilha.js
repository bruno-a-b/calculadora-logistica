// ============================================================
// abaPlanilha.js — aba "Planilha" (iframe com a planilha original)
// ============================================================
import { SHEET_ID } from "./config.js";

export function iniciarAbaPlanilha() {
  // "/preview" mostra a planilha só para leitura, sem barras de edição
  document.getElementById("iframePlanilha").src = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/preview`;
  document.getElementById("linkPlanilha").href = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`;
}
