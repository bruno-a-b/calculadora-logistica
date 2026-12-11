// ============================================================
// main.js — conecta todos os módulos e inicia o site
// ============================================================
import { carregarPlanilha } from "./planilha.js";
import { iniciarConstrucoes } from "./construcoes.js";
import { iniciarItens } from "./itens.js";
import { iniciarOrcamento } from "./orcamento.js";
import { iniciarAbaPlanilha } from "./abaPlanilha.js";

async function iniciar() {
  const status = document.getElementById("status");

  iniciarAbaPlanilha(); // não depende dos dados, pode rodar já

  try {
    await carregarPlanilha();  // espera os dados chegarem...

    iniciarConstrucoes();      // ...e só então monta cada aba
    iniciarItens();
    iniciarOrcamento();

    status.classList.add("d-none");           // esconde o "Carregando..."
  } catch (erro) {
    status.className = "alert alert-danger";  // vira vermelho
    status.textContent = "Erro: " + erro.message;
    console.error(erro);                      // detalhes no F12 > Console
  }
}

iniciar();
