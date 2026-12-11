# Calculadora Logística Wingbound

Calculadora Logística Wingbound é um site de planejamento de orçamento e cálculos baseado em produtos, inspirado pelo jogo WINGBOUND (na plataforma Roblox) e pelo mangá Attack on Titan, por Hajime Isayama.

Os preços e as receitas de construção são lidos em tempo real de uma planilha pública do Google Sheets, então o site sempre reflete os valores mais recentes da economia do jogo, sem precisar editar o código.

## Funcionalidades

- **Construções:** escolha uma construção e a quantidade para ver todos os materiais necessários, o preço de cada um e o custo total em G$.
- **Itens Separados:** calcule separadamente o custo de qualquer item da planilha (materiais, minerais, combustível, títulos, portes e permissões) em qualquer quantidade.
- **Orçamento:** monte uma lista com várias construções e itens ao mesmo tempo.
  - Itens repetidos têm as quantidades somadas.
  - As quantidades podem ser editadas na própria lista, e qualquer item pode ser removido.
  - Mostra o custo total e uma **lista de materiais somada**, juntando tudo o que é preciso de cada material.
  - O orçamento fica salvo no navegador e não some ao recarregar a página.
- **Planilha:** exibe a planilha original dentro do site, para consulta.
- **Dados sempre atualizados:** os valores vêm direto do Google Sheets a cada acesso.
- **Nomes personalizados:** é possível exibir um nome diferente do que está na planilha, sem afetar os cálculos.
- **Interface responsiva:** feita com Bootstrap, em tema escuro, com HTML semântico e abas acessíveis para leitores de tela.

## Estrutura do projeto

```text
Calculadora Logística Wingbound/
├── index.html
├── README.md
└── src/
    ├── assets/
    │   └── img/
    │       ├── background/
    │       └── icon/
    │           └── icon-modified.png
    ├── css/
    │   └── style.css
    └── js/
        ├── abaPlanilha.js
        ├── config.js
        ├── construcoes.js
        ├── dados.js
        ├── itens.js
        ├── main.js
        ├── orcamento.js
        ├── planilha.js
        └── utils.js
```

### Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página: cabeçalho, abas e tabelas |
| `src/css/style.css` | Estilo próprio, que complementa e altera as configurações do Bootstrap |
| `src/assets/img/background/` | Pasta para armazenar a imagem de plano de fundo do site |
| `src/assets/img/icon/` | Pasta para armazenar ícone do site |

### Módulos JavaScript (`src/js/`)

O código é dividido em módulos, cada um com uma responsabilidade. Só o `main.js` é carregado pelo HTML, e ele importa os demais.

| Módulo | Função |
|---|---|
| `main.js` | Ponto de partida: carrega a planilha e inicia cada aba na ordem certa |
| `config.js` | Configurações em um só lugar: ID da planilha, aba, apelidos, renomeações, tabelas de preço e materiais das construções |
| `planilha.js` | Busca a planilha no Google, converte o CSV e lê cada tabela pelo título |
| `dados.js` | Guarda os preços e as construções lidos e calcula os materiais de cada construção |
| `utils.js` | Funções pequenas de uso geral: normalizar textos, converter preços em números, formatar G$ e aplicar nomes personalizados |
| `construcoes.js` | Aba **Construções** |
| `itens.js` | Aba **Itens Separados** |
| `orcamento.js` | Aba **Orçamento**: lista, totais, soma de materiais e salvamento no navegador |
| `abaPlanilha.js` | Aba **Planilha** (iframe com a planilha original) |

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis CSS, flexbox)
- [Bootstrap 5.3.3](https://getbootstrap.com/) (via CDN)
- JavaScript (módulos ES)
- [PapaParse 5.4.1](https://www.papaparse.com/) (via CDN) para ler o CSV da planilha
- Google Sheets como fonte de dados

> **Importante:** como o projeto usa módulos JavaScript (`import`/`export`), ele **não funciona** abrindo o `index.html` com dois cliques (`file://`). O navegador bloqueia módulos nesse modo.

É necessária conexão com a internet, pois o Bootstrap, o PapaParse e a planilha são carregados online.

## Como funciona a leitura da planilha

1. O site pede ao Google a planilha em formato CSV, usando o ID da planilha e o nome da aba definidos em `src/js/config.js` (constantes `SHEET_ID` e `SHEET_ABA`).
2. O CSV é convertido em uma grade de linhas e células.
3. Cada tabela é localizada pelo **título** (por exemplo, `MATERIAIS BRUTOS` ou `CONSTRUÇÕES`) e lida logo abaixo dele. Assim, o site continua funcionando mesmo que as tabelas mudem de posição.
4. Os textos de preço (como `G$5.000,00` ou `1.175`) são convertidos em números.

### Se a planilha mudar

- **Títulos das tabelas:** precisam continuar com o mesmo texto, pois é por eles que as tabelas são encontradas. A lista deles fica em `TABELAS_DE_PRECO`, no `config.js`.
- **Novas linhas:** itens adicionados no fim de uma tabela são reconhecidos automaticamente.
- **Novas colunas de material em Construções:** atualize a lista `MATERIAIS_CONSTRUCAO` no `config.js` e o número de colunas da tabela (hoje 7) em `planilha.js`.
- **Nomes diferentes para o mesmo material:** quando uma tabela chama um material de um jeito e outra tabela de outro (como `Aço B.QL` e `Aço de Baixa Qual.`), a ligação entre os nomes fica em `APELIDOS`, no `config.js`.
- **Outra planilha ou aba:** troque `SHEET_ID` e `SHEET_ABA` (ou `SHEET_GID`) no `config.js`.

## Personalização

Em `src/js/config.js` você também pode mudar o **nome exibido** de um item sem afetar os cálculos, usando `RENOMEAR`:

```js
export const RENOMEAR = {
  "hq v1 (crtyrd)": "HQ V1 com Courtyard",   // nome na planilha (minúsculo, sem acento) → nome no site
};
```

As cores principais do site ficam nas variáveis CSS no topo de `src/css/style.css`.

## Observações

- Este é um projeto de fã, sem fins lucrativos, e **não é afiliado, patrocinado ou aprovado** pelos criadores de WINGBOUND, pela Roblox ou pelos detentores de Attack on Titan.
- WINGBOUND, Roblox e Attack on Titan (Hajime Isayama) pertencem aos seus respectivos criadores e detentores de direitos. As imagens usadas no site pertencem a eles.
- Os preços e as receitas dependem da planilha pública de economia da comunidade. Se ela for movida, tornada privada ou tiver o layout alterado, o site pode exibir erros ou valores incorretos.
- O orçamento é salvo apenas no navegador de quem o criou (`localStorage`). Ele não é compartilhado entre dispositivos nem entre pessoas.