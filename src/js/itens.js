// ============================================================
// itens.js — aba "Itens Separados"
// ============================================================
import { dados } from "./dados.js";
import { formatarGold } from "./utils.js";
import { adicionarAoOrcamento } from "./orcamento.js";

const selItem = document.getElementById("selItem");
const qtdItem = document.getElementById("qtdItem");

function preencherItens() {
  // Agrupa os itens por categoria para usar <optgroup> (grupos dentro do select)
  const grupos = {};
  Object.entries(dados.precos).forEach(([chave, item]) => {
    (grupos[item.categoria] ||= []).push([chave, item]);
  });

  selItem.innerHTML = Object.entries(grupos)
    .map(([categoria, itens]) => `
      <optgroup label="${categoria}">
        ${itens.map(([chave, item]) => `<option value="${chave}">${item.nome}</option>`).join("")}
      </optgroup>`)
    .join("");
}

function calcularItem() {
  const item = dados.precos[selItem.value];
  const quantidade = Number(qtdItem.value) || 0;
  document.getElementById("totalItem").textContent = formatarGold(item.preco * quantidade);
}

export function iniciarItens() {
  preencherItens();
  calcularItem();

  selItem.addEventListener("change", calcularItem);
  qtdItem.addEventListener("input", calcularItem);

  document.getElementById("btnAddItem").addEventListener("click", (evento) => {
    adicionarAoOrcamento("item", selItem.value, Number(qtdItem.value), evento.currentTarget);
  });
}
