# Criando o Dashboard

> 📈 **Automação de Indicadores e Criação de Dashboards em Power BI** · Aula 4 de 4  
> 📅 13/11/2024 · 👤 Alexandre Iartelli

## **Da Análise ao Dashboard**

- Com os dados tratados (Power Query), modelados (relacionamentos) e calculados (DAX), chega a última etapa: a **criação dos relatórios** na aba **Relatório**.
- Um **dashboard** é um painel que mostra os **indicadores** mais importantes em uma única tela, para apoiar decisões.

> [!NOTE]
> **Pergunta antes de montar:** quem vai usar o painel e **qual decisão** ele precisa tomar? O dashboard de RH (pessoas e salários) é diferente do comercial (clientes e contratos).

---

## **Escolhendo o Visual Certo**

| Visual | Melhor para | Exemplo com as bases do curso |
| --- | --- | --- |
| **Cartão** | Um número de destaque (KPI) | Total de funcionários, gasto salarial |
| **Coluna / barra** | Comparar categorias | Funcionários por área |
| **Linha** | Evolução no **tempo** | Contratações por ano |
| **Área** | Evolução com noção de volume | Valor de contratos ao longo do tempo |
| **Pizza / rosca** | Partes de um todo (poucas categorias) | Ativos x desligados |
| **Mapa de árvore** | Partes de um todo com muitas categorias | Gasto salarial por cargo |
| **Mapa** | Dados geográficos | Clientes por região |
| **Tabela / matriz** | Detalhe dos números | Salário por nível e área |

- Evitar pizza com muitas fatias: acima de 4 ou 5 categorias, uma **barra** é mais fácil de ler.

---

## **Montando os Visuais**

- No painel **Visualizações**, escolher o visual e arrastar os campos para:

| Campo | Função |
| --- | --- |
| **Eixo X / Categoria** | O que vai ser comparado (área, cargo, ano) |
| **Eixo Y / Valores** | A **medida** (total, soma, média) |
| **Legenda** | Divide por uma segunda categoria |
| **Dicas de ferramenta** | Informações extras ao passar o mouse |

- Na **matriz**, os campos vão em **Linhas**, **Colunas** e **Valores**, como em uma tabela dinâmica.

### **Formatação Condicional**

- Em tabelas e matrizes: *Valores > Formatação condicional*, com **escalas de cor**, **barras de dados** ou **ícones**.
- Exemplo: destacar em vermelho os cargos com maior custo, ou mostrar barras proporcionais ao salário.

---

## **Filtros e Interatividade**

### **Segmentação de Dados**

- A **segmentação de dados** (*slicer*) é o filtro visual que fica na tela para o usuário escolher: área, nível, status, ano.
- Formatos: **lista**, **lista suspensa**, **botões** ou **intervalo de datas** (com controle deslizante).

### **Interação Entre Visuais**

- Clicar em uma barra **filtra** os outros visuais da página. Isso funciona por causa dos **relacionamentos** do modelo.
- Em *Formato > Editar interações* dá para escolher se cada visual filtra, destaca ou ignora o clique.

### **Níveis de Filtro**

| Nível | Alcance |
| --- | --- |
| **Visual** | Só aquele gráfico |
| **Página** | Todos os visuais da página |
| **Relatório** | Todas as páginas |

---

## **Boas Práticas de Layout**

- Os **cartões com os KPIs** ficam no **topo**, que é onde o olho começa a ler.
- Do **geral para o detalhe**: totais em cima, gráficos no meio, tabelas embaixo.
- **Poucas cores**, com significado (ex.: vermelho só para alerta).
- Títulos claros em cada visual e **sem poluição**: se um gráfico não ajuda a decidir, ele sai.

```text
┌───────────┬───────────┬───────────┬───────────┐
│ Funcionár.│  Ativos   │ Gasto Sal.│ % Turnover│   ◄── cartões (KPIs)
├───────────┴───────────┼───────────┴───────────┤
│ Funcionários por área │ Contratações por ano  │   ◄── gráficos
├───────────────────────┴───────────────────────┤
│ Matriz: salário por nível e área              │   ◄── detalhe
└───────────────────────────────────────────────┘
  [ Segmentação: Área | Nível | Status ]
```

---

## **Publicação**

- **Salvar** o arquivo **.pbix** no computador.
- Com uma conta corporativa, *Página Inicial > Publicar* envia o relatório para o **Power BI Service** (online), onde ele pode ser compartilhado, acessado pelo celular e **atualizado automaticamente**.
- Esse era o diferencial da versão paga visto na primeira aula: o Desktop é gratuito, mas o compartilhamento exige licença.

> [!NOTE]
> **Fechando o ciclo do curso:** importar e tratar (Power Query) → modelar (relacionamentos e DAX) → visualizar (dashboard). Como as etapas ficam gravadas, basta **Atualizar** para o painel inteiro refletir os dados novos.

---

[← Medidas e Cálculos com DAX](03-medidas-e-calculos-com-dax.md) | [📚 Automação de Indicadores e Criação de Dashboards em Power BI](../README.md)
