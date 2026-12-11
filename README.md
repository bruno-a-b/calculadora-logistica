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
Loja_Wingbound/
├── index.html
├── README.md
├── src/
│   ├── assets/
│   │   └── img/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── catalogoProdutos.js
│       ├── main.js
│       └── manipulacaoDeProdutos.js
```

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página (cabeçalho, abas e tabelas) |
| `src/css/style.css` | Estilo próprio, que complementa o Bootstrap |
| `src/assets/img/` | Imagens do site (como o plano de fundo) |
| `src/js/main.js` | Ponto de partida: carrega os dados e inicia cada aba |
| `src/js/catalogoProdutos.js` | Catálogo de produtos: leitura e armazenamento dos dados da planilha |
| `src/js/manipulacaoDeProdutos.js` | Cálculos e manipulação dos produtos (custos, orçamento) |

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis CSS, flexbox)
- [Bootstrap 5.3.3](https://getbootstrap.com/) (via CDN)
- JavaScript (módulos ES)
- [PapaParse 5.4.1](https://www.papaparse.com/) (via CDN) para ler o CSV da planilha
- Google Sheets como fonte de dados

## Como funciona a leitura da planilha

1. O site pede ao Google a planilha em formato CSV, usando o ID da planilha e o nome da aba definidos no código (constantes `SHEET_ID` e `SHEET_ABA`).
2. O CSV é convertido em uma grade de linhas e células.
3. Cada tabela é localizada pelo **título** (por exemplo, `MATERIAIS BRUTOS` ou `CONSTRUÇÕES`) e lida logo abaixo dele. Assim, o site continua funcionando mesmo que as tabelas mudem de posição.
4. Os textos de preço (como `G$5.000,00` ou `1.175`) são convertidos em números.

### Se a planilha mudar

- **Títulos das tabelas:** precisam continuar com o mesmo texto, pois é por eles que as tabelas são encontradas.
- **Novas linhas:** itens adicionados no fim de uma tabela são reconhecidos automaticamente.
- **Novas colunas de material em Construções:** é preciso atualizar a lista de materiais e o número de colunas no código.
- **Nomes diferentes para o mesmo material:** quando uma tabela chama um material de um jeito e outra tabela de outro (como `Aço B.QL` e `Aço de Baixa Qual.`), a ligação entre os nomes fica em um dicionário no código.

## Observações

- Este é um projeto de fã, sem fins lucrativos, e **não é afiliado, patrocinado ou aprovado** pelos criadores de WINGBOUND, pela Roblox ou pelos detentores de Attack on Titan.
- WINGBOUND, Roblox e Attack on Titan (Hajime Isayama) pertencem aos seus respectivos criadores e detentores de direitos. As imagens usadas no site pertencem a eles.
- Os preços e as receitas dependem da planilha pública de economia da comunidade. Se ela for movida, tornada privada ou tiver o layout alterado, o site pode exibir erros ou valores incorretos.
- O orçamento é salvo apenas no navegador de quem o criou (`localStorage`). Ele não é compartilhado entre dispositivos nem entre pessoas.