// ============================================================
// config.js — constantes de configuração do site
// ============================================================

// O ID fica na URL da planilha: docs.google.com/spreadsheets/d/ESTE_TRECHO/edit
export const SHEET_ID = "1c7iObItnM5LSVpIG1ufO0k_PglkQPisNISowf0Fl1hw";

// Nome da aba da planilha. No seu caso a aba se chama "." (um ponto).
// Dizer o nome evita o Google devolver outra aba (ex: uma oculta) por engano.
export const SHEET_ABA = ".";

// Alternativa: o número depois de "gid=" na URL da planilha (ex: 0). Se preencher, vale mais que o nome.
export const SHEET_GID = "";

// Algumas colunas da tabela de Construções têm nome diferente do nome nas tabelas de preço.
// Este "dicionário" liga um ao outro (sempre em minúsculo e sem acento).
export const APELIDOS = {
  "aco b.ql": "aco de baixa qual.",
  "aco a.ql": "aco de alta qual.",
};

// Nomes que precisam ficar diferentes do que na planilha
// Formato: "nome original (minúsculo e sem acento)": "Nome que aparece no site"
export const RENOMEAR = {
  "hq v1 (crtyrd)": "HQ V1 (Courtyard)",
};

// [título da tabela na planilha, categoria mostrada no site]
export const TABELAS_DE_PRECO = [
  ["MATERIAIS BRUTOS", "Materiais brutos"],
  ["MINERAIS BRUTOS", "Minerais brutos"],
  ["MINERAIS REFINADOS", "Minerais refinados"],
  ["COMBUSTÍVEL", "Combustível"],
  ["TÍTULOS", "Títulos"],
  ["PORTES E PERMISSÕES", "Portes e permissões"],
];

// Nomes das colunas de material da tabela CONSTRUÇÕES
export const MATERIAIS_CONSTRUCAO = ["Madeira", "Pedra", "Ferro", "Tijolo", "Aço B.QL", "AÇO A.QL"];

// Nome com que o orçamento é guardado no navegador
export const CHAVE_STORAGE = "wingbound-orcamento";
