// ============================================================
// utils.js — funções pequenas que vários módulos usam
// ============================================================
import { RENOMEAR } from "./config.js";

// "Aço" -> "aco" | "  Madeira " -> "madeira". Facilita comparar textos.
export function normalizar(texto) {
  return (texto || "")
    .normalize("NFD")                 // separa a letra do acento
    .replace(/[\u0300-\u036f]/g, "")  // apaga os acentos
    .toLowerCase()
    .trim();
}

// A planilha entrega texto como "1.175" ou "G$5.000,00". Aqui viram número de verdade.
export function paraNumero(texto) {
  if (!texto) return 0;
  const limpo = texto
    .replace(/[^\d,]/g, "")  // mantém só dígitos e vírgula ("-" vira vazio)
    .replace(",", ".");      // vírgula decimal -> ponto decimal
  return Number(limpo) || 0; // se der erro, usa 0
}

// Devolve o nome renomeado, ou o original se não estiver na lista RENOMEAR
export function nomeExibido(nome) {
  return RENOMEAR[normalizar(nome)] || nome;
}

export function formatarGold(valor) {
  return "G$ " + valor.toLocaleString("pt-BR");
}
