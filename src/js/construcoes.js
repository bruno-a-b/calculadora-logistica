// ============================================================
// construcoes.js — aba "Construções"
// ============================================================
import { dados, materiaisDaConstrucao } from "./dados.js";
import { normalizar, nomeExibido, formatarGold } from "./utils.js";
import { adicionarAoOrcamento } from "./orcamento.js";

const selConstrucao = document.getElementById("selConstrucao");
const qtdConstrucao = document.getElementById("qtdConstrucao");

function preencherConstrucoes() {
  selConstrucao.innerHTML = dados.construcoes.linhas
    .map((l, i) => `<option value="${i}">${nomeExibido(l[0])}</option>`) // value = posição na lista
    .join("");
}

function calcularConstrucao() {
  const linha = dados.construcoes.linhas[selConstrucao.value];
  const quantidade = Number(qtdConstrucao.value) || 0;

  let total = 0;
  let html = "";

  materiaisDaConstrucao(linha).forEach((m) => {
    const qtdTotal = m.quantidade * quantidade;
    const subtotal = qtdTotal * m.preco;
    total += subtotal;

    html += `<tr>
      <td>${m.nome}${m.semPreco ? " (sem preço)" : ""}</td>
      <td class="text-end">${qtdTotal.toLocaleString("pt-BR")}</td>
      <td class="text-end">${m.preco.toLocaleString("pt-BR")}</td>
      <td class="text-end">${formatarGold(subtotal)}</td>
    </tr>`;
  });

  document.getElementById("tabelaConstrucao").innerHTML = html;
  document.getElementById("totalConstrucao").textContent = formatarGold(total);
}

// Chamada pelo main.js quando os dados já chegaram
export function iniciarConstrucoes() {
  preencherConstrucoes();
  calcularConstrucao();

  // Quando o usuário muda a construção ou a quantidade, o site recalcula
  selConstrucao.addEventListener("change", calcularConstrucao);
  qtdConstrucao.addEventListener("input", calcularConstrucao);

  document.getElementById("btnAddConstrucao").addEventListener("click", (evento) => {
    const linha = dados.construcoes.linhas[selConstrucao.value];
    adicionarAoOrcamento("construcao", normalizar(linha[0]), Number(qtdConstrucao.value), evento.currentTarget);
  });
}
