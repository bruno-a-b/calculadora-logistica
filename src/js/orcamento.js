// ============================================================
// orcamento.js — aba "Orçamento" (lista com vários itens e construções)
// ============================================================
import { CHAVE_STORAGE } from "./config.js";
import { dados, acharConstrucao, materiaisDaConstrucao } from "./dados.js";
import { normalizar, nomeExibido, formatarGold } from "./utils.js";

// Cada entrada da lista: { tipo: "construcao" ou "item", chave: nome normalizado, quantidade: 3 }
let orcamento = [];

// localStorage guarda a lista no navegador, então ela não some ao recarregar a página
function salvarOrcamento() {
  try { localStorage.setItem(CHAVE_STORAGE, JSON.stringify(orcamento)); } catch (e) {}
}
function carregarOrcamento() {
  try { orcamento = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || []; } catch (e) { orcamento = []; }
}

// Adiciona à lista (ou soma a quantidade, se o mesmo item já estiver lá)
// "export" = os módulos construcoes.js e itens.js podem usar esta função
export function adicionarAoOrcamento(tipo, chave, quantidade, botao) {
  quantidade = Math.floor(quantidade);
  if (!(quantidade >= 1)) return;

  const existente = orcamento.find((e) => e.tipo === tipo && e.chave === chave);
  if (existente) existente.quantidade += quantidade;
  else orcamento.push({ tipo, chave, quantidade });

  salvarOrcamento();
  renderizarOrcamento();

  // Aviso rápido no botão
  const textoOriginal = botao.textContent;
  botao.textContent = "Adicionado!";
  setTimeout(() => (botao.textContent = textoOriginal), 1000);
}

function renderizarOrcamento() {
  let total = 0;
  let htmlItens = "";
  const materiaisTotais = {};  // soma de tudo: { "madeira": { nome, quantidade, preco } }
  let validos = 0;

  orcamento.forEach((entrada, i) => {
    let nome;
    let materiais;  // o que 1 unidade deste item consome

    if (entrada.tipo === "construcao") {
      const linha = acharConstrucao(entrada.chave);
      if (!linha) return;                       // item que não existe mais na planilha: ignora
      nome = nomeExibido(linha[0]);
      materiais = materiaisDaConstrucao(linha);
    } else {
      const item = dados.precos[entrada.chave];
      if (!item) return;
      nome = item.nome;
      materiais = [{ nome: item.nome, quantidade: 1, preco: item.preco }];
    }
    validos++;

    const custoUnitario = materiais.reduce((soma, m) => soma + m.quantidade * m.preco, 0);
    const subtotal = custoUnitario * entrada.quantidade;
    total += subtotal;

    // Soma os materiais deste item na lista geral
    materiais.forEach((m) => {
      const chave = normalizar(m.nome);
      materiaisTotais[chave] ||= { nome: m.nome, quantidade: 0, preco: m.preco };
      materiaisTotais[chave].quantidade += m.quantidade * entrada.quantidade;
    });

    htmlItens += `<tr>
      <td>${nome}</td>
      <td><input type="number" class="form-control form-control-sm qtd-orcamento" data-indice="${i}" value="${entrada.quantidade}" min="1"></td>
      <td class="text-end">${formatarGold(custoUnitario)}</td>
      <td class="text-end">${formatarGold(subtotal)}</td>
      <td class="text-end"><button type="button" class="btn btn-sm btn-outline-danger btn-remover" data-indice="${i}">Remover</button></td>
    </tr>`;
  });

  const htmlMateriais = Object.values(materiaisTotais)
    .map((m) => `<tr>
      <td>${m.nome}</td>
      <td class="text-end">${m.quantidade.toLocaleString("pt-BR")}</td>
      <td class="text-end">${m.preco.toLocaleString("pt-BR")}</td>
      <td class="text-end">${formatarGold(m.quantidade * m.preco)}</td>
    </tr>`)
    .join("");

  document.getElementById("tabelaOrcamento").innerHTML = htmlItens;
  document.getElementById("tabelaMateriais").innerHTML = htmlMateriais;
  document.getElementById("totalOrcamento").textContent = formatarGold(total);
  document.getElementById("contadorOrcamento").textContent = validos;

  // Mostra a mensagem "vazio" ou as tabelas
  document.getElementById("orcamentoVazio").classList.toggle("d-none", validos > 0);
  document.getElementById("orcamentoConteudo").classList.toggle("d-none", validos === 0);
}

export function iniciarOrcamento() {
  carregarOrcamento();
  renderizarOrcamento();

  // A tabela é refeita toda hora, então ouvimos os cliques/mudanças na <tbody> inteira
  // (isso se chama "delegação de eventos")
  document.getElementById("tabelaOrcamento").addEventListener("click", (evento) => {
    const botao = evento.target.closest(".btn-remover");
    if (!botao) return;
    orcamento.splice(Number(botao.dataset.indice), 1); // remove 1 item da lista
    salvarOrcamento();
    renderizarOrcamento();
  });

  document.getElementById("tabelaOrcamento").addEventListener("change", (evento) => {
    if (!evento.target.classList.contains("qtd-orcamento")) return;
    const quantidade = Math.floor(Number(evento.target.value));
    orcamento[Number(evento.target.dataset.indice)].quantidade = quantidade >= 1 ? quantidade : 1;
    salvarOrcamento();
    renderizarOrcamento();
  });

  document.getElementById("btnLimparOrcamento").addEventListener("click", () => {
    if (!confirm("Remover todos os itens do orçamento?")) return;
    orcamento = [];
    salvarOrcamento();
    renderizarOrcamento();
  });
}
