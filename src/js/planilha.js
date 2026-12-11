// ============================================================
// planilha.js — busca a planilha no Google e lê as tabelas
// ============================================================
import { SHEET_ID, SHEET_ABA, SHEET_GID, TABELAS_DE_PRECO, MATERIAIS_CONSTRUCAO } from "./config.js";
import { normalizar, paraNumero } from "./utils.js";
import { dados } from "./dados.js";

// Monta o endereço que devolve a planilha em CSV
function montarUrl() {
  // "headers=0" diz ao Google para não tratar a 1ª linha como cabeçalho especial
  let url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&headers=0`;
  if (SHEET_GID) url += `&gid=${SHEET_GID}`;
  else if (SHEET_ABA) url += `&sheet=${encodeURIComponent(SHEET_ABA)}`;
  return url;
}

// Procura o título (exemplo: "MATERIAIS BRUTOS") em qualquer lugar da grade
// e lê a tabela logo abaixo dele. Não depende da linha/coluna exata.
// nColunas = quantas colunas a tabela tem (nome + valores). Escrevemos esse número à mão
// porque o Google "apaga" os cabeçalhos de texto das colunas de números,
// então não dá para descobrir a largura lendo o cabeçalho.
function lerTabela(grade, titulo, nColunas) {
  let linha = -1;
  let coluna = -1;

  grade.forEach((celulas, i) => {
    celulas.forEach((celula, j) => {
      if (linha === -1 && normalizar(celula) === normalizar(titulo)) {
        linha = i;
        coluna = j;
      }
    });
  });
  if (linha === -1) throw new Error(`Não achei a tabela "${titulo}" na planilha.`);

  // Dados começam 2 linhas abaixo do título (título, cabeçalho, dados...)
  // e vão até a primeira célula de NOME vazia.
  const linhas = [];
  for (let i = linha + 2; (grade[i]?.[coluna] || "").trim() !== ""; i++) {
    const celulas = [];
    for (let k = 0; k < nColunas; k++) {
      celulas.push((grade[i][coluna + k] || "").trim());
    }
    linhas.push(celulas);
  }
  return { linhas };
}

// Busca a planilha e preenche o objeto "dados"
export async function carregarPlanilha() {
  // signal: se o Google não responder em 10 segundos, cancela e gera erro
  const resposta = await fetch(montarUrl(), { signal: AbortSignal.timeout(10000) });
  if (!resposta.ok) throw new Error("O Google não deixou acessar a planilha. Ela está pública?");

  const csv = await resposta.text();  // resposta em texto (CSV)
  const grade = Papa.parse(csv).data; // vira lista de linhas (cada linha é lista de células)

  // Tabelas de preço
  TABELAS_DE_PRECO.forEach(([titulo, categoria]) => {
    const tabela = lerTabela(grade, titulo, 2); // 2 colunas: nome e preço
    tabela.linhas.forEach(([nome, preco]) => {
      dados.precos[normalizar(nome)] = { nome, preco: paraNumero(preco), categoria };
    });
  });

  // Tabela de construções: 7 colunas (construção + 6 materiais)
  dados.construcoes = lerTabela(grade, "CONSTRUÇÕES", 7);
  dados.construcoes.cabecalho = ["Construção", ...MATERIAIS_CONSTRUCAO];
}
