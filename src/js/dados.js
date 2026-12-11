// ============================================================
// dados.js — onde os dados da planilha ficam guardados
// ============================================================
// Os outros módulos importam o objeto "dados" e leem de dentro dele.
// (Usamos um objeto porque um módulo não pode trocar uma variável importada,
//  mas pode mexer no que está DENTRO do objeto.)
import { APELIDOS } from "./config.js";
import { normalizar, paraNumero } from "./utils.js";

export const dados = {
  precos: {},        // { "madeira": { nome: "Madeira", preco: 1, categoria: "Materiais brutos" }, ... }
  construcoes: null, // { cabecalho: [...], linhas: [...] } — a tabela CONSTRUÇÕES inteira
};

// Acha a linha de uma construção pelo nome normalizado
export function acharConstrucao(chave) {
  return dados.construcoes.linhas.find((l) => normalizar(l[0]) === chave);
}

// Devolve a lista de materiais de UMA construção, já com o preço de cada um:
// [{ nome: "Madeira", quantidade: 750, preco: 1, semPreco: false }, ...]
export function materiaisDaConstrucao(linha) {
  const materiais = dados.construcoes.cabecalho.slice(1); // tira a 1ª coluna ("Construção")
  const lista = [];

  materiais.forEach((material, k) => {
    const porUnidade = paraNumero(linha[k + 1]);  // quanto precisa para 1 construção
    if (porUnidade === 0) return;                  // "-" na planilha: pula

    const chave = normalizar(material);
    const item = dados.precos[APELIDOS[chave] || chave]; // procura o preço (usando apelido se existir)
    lista.push({
      nome: item ? item.nome : material,
      quantidade: porUnidade,
      preco: item ? item.preco : 0,
      semPreco: !item,
    });
  });
  return lista;
}
