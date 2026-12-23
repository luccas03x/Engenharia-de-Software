# Introdução ao Power BI e Tratamento de Dados

> 📊 **Automação de Indicadores e Criação de Dashboards em Power BI** · Aula 1 de 2  
> 📅 30/10/2024 · 👤 Alexandre Iartelli  
> 📎 [Material da aula (PPTX)](../materiais/aula-01-introducao-ao-power-bi-e-tratamento-de-dados.pptx)  
> 📎 [Material da aula (XLSX)](../materiais/aula-01-introducao-ao-power-bi-e-tratamento-de-dados-2.xlsx)  
> 📎 [Material da aula (XLSX)](../materiais/aula-01-introducao-ao-power-bi-e-tratamento-de-dados-3.xlsx)  
> 📎 [Material da aula (PPTX)](../materiais/aula-01-introducao-ao-power-bi-e-tratamento-de-dados-4.pptx)

## **Sobre o Curso**

- Curso de extensão de 2024/2, com encontros síncronos e atividades práticas, em que construímos relatórios no Power BI **do zero**.
- A ideia é mostrar a ferramenta para quem não conhece ou conhece pouco: obter dados de diferentes fontes, **transformar** os dados, aplicar **métricas e modelagem** e criar **dashboards**.

### **Como funciona a Extensão**

- A extensão é o terceiro pilar do ensino superior, ao lado do **ensino** e da **pesquisa**: é um processo educativo, cultural e científico com **impacto social**.
- Além das aulas, cada aluno fez uma atividade **individual** de **mapeamento local**: visitar um lugar do seu território (bairro, trabalho, escola, ONG, empresa...) e relacioná-lo com o tema do curso.

| Requisito | Detalhe |
| --- | --- |
| **Presença** | Mínimo de **75%** |
| **Relatório de mapeamento local** | Entregue pela plataforma **Dreamshaper** até 30/11/2024 |
| **Evidências obrigatórias** | Geolocalização, atestado de presencialidade e registro fotográfico |
| **Papel do professor** | Conduz os encontros, orienta e dá nota ao relatório |

---

## **O que é o Power BI**

- Programa da **Microsoft** para construir **dashboards** (painéis de controle) e gerenciar **indicadores**.
- Tem uma versão **gratuita** (Power BI Desktop), com todas as ferramentas para montar os dashboards, e uma versão **paga**, que permite **publicar e compartilhar** os painéis online com a empresa.
- No curso, os visuais previstos eram: gráficos de **linha, barra, pizza, área, árvore e mapa**, **tabelas** com formatação condicional e **filtros** com segmentação de dados.

### **As 3 Etapas de Qualquer Análise**

```text
1. Importação e     ──►  2. Modelagem    ──►  3. Criação dos
   tratamento dos dados     de dados             relatórios
   (Power Query)            (relações + DAX)     (visuais)
```

| Etapa | O que acontece |
| --- | --- |
| **1. Importação e tratamento** | As tabelas entram no Power BI e são ajustadas, porque nem sempre vêm da fonte na estrutura certa |
| **2. Modelagem** | **Relacionamentos** entre as tabelas e **cálculos** com fórmulas **DAX** |
| **3. Relatórios** | Os visuais gráficos que interpretam o resultado |

---

## **Instalação e Ambiente**

- O download é gratuito no site da Microsoft, nas versões **64 bits** e **32 bits** (para saber qual é a do seu computador: *Este Computador > Propriedades > Sistema*).
- O login só é necessário para **publicar** na web. Para usar o Power BI Desktop não precisa entrar em conta.

### **As 4 Abas do Power BI**

| Aba | Para quê |
| --- | --- |
| **Relatório** | Onde criamos os visuais (gráficos, matrizes, filtros) pelo painel de **Visualizações** |
| **Tabela** | Mostra as tabelas importadas, parecido com o Excel, mas **sem edição** |
| **Modelo** | Onde criamos os **relacionamentos** entre tabelas (parecido com fazer um PROCV) |
| **Consulta DAX** | Fórmulas DAX para cálculos e consultas que retornam dados do modelo |

---

## **Importando Dados**

- *Página Inicial > Obter dados > Excel > Conectar*. Dá para importar de várias fontes (TXT/CSV, PDF, SQL...), mas **Excel é o mais comum**.
- O primeiro exercício foi com a **BasePQ**: escolhemos a aba (Plan1) e vimos a pré-visualização.

> [!NOTE]
> **Dica do professor:** em vez de clicar em **Carregar**, é sempre melhor clicar em **Transformar Dados**. Assim a tabela já vai direto para o tratamento.

- Ao carregar direto, a tabela veio com problemas: colunas como *Coluna 1, Coluna 2...* (cabeçalho não reconhecido) e datas tratadas como número.

---

## **Transformando Dados: o Power Query**

- *Página Inicial > Transformar Dados* abre o **Power Query** (ou Editor de Consultas). Toda tabela importada é chamada de **consulta**.
- Exercício: excluímos a BasePQ e importamos a **BaseFuncionarios** (*Nova Fonte > Excel*), renomeando a consulta em **Propriedades**.

### **Tratamentos Básicos (Página Inicial)**

| Problema | Solução |
| --- | --- |
| Cabeçalho não reconhecido | **Usar a Primeira Linha como Cabeçalho** |
| Colunas vazias ou desnecessárias (Bandeira, ID de Pessoal) | Botão direito > **Remover** (ou tecla DELETE) |
| Ordenar uma coluna (ID RH) | Botão **A→Z** |
| Linhas em branco | **Remover Linhas > Remover Linhas em Branco** |
| CPFs repetidos | **Remover Linhas > Remover Duplicatas** |
| Data de Nascimento como número (123) | Clicar no ícone do tipo e trocar para **Data** |

### **Etapas Aplicadas**

- Tudo o que fazemos fica registrado na lista de **Etapas Aplicadas**, do lado direito.
- Quando a planilha de origem muda (ex.: um funcionário novo), basta **Atualizar** e todas as etapas são reaplicadas automaticamente. O tratamento é feito **uma vez só**.
- **CTRL+Z não funciona** aqui: para desfazer uma etapa, clique no **X** ao lado dela.
- Para voltar ao Power BI: *Página Inicial > Fechar e Aplicar*. Depois, salvar o arquivo (.pbix).

---

## **Formatação no Power Query**

### **Transformar x Adicionar Coluna**

| Guia **Transformar** | Guia **Adicionar Coluna** |
| --- | --- |
| Altera a **própria coluna** selecionada | Cria uma **nova coluna** no final da tabela, mantendo a original |

### **Ferramentas de Texto**

| Ferramenta | O que faz |
| --- | --- |
| **Dividir Coluna** | Separa por delimitador (ex.: Login dividido pelo ponto) |
| **Formato** | MAIÚSCULAS, minúsculas, Primeira Letra Maiúscula |
| **Mesclar Colunas** | Junta duas ou mais colunas (o oposto de dividir) |
| **Extrair** | Pega partes do texto: primeiros caracteres, texto antes/depois do delimitador... |
| **Substituir Valores** | Ex.: em Estado Civil, trocar **C** por *Casado* e **S** por *Solteiro* |

- Exercício: em **Adicionar Coluna**, extraímos o texto **antes** e **depois** do espaço do Nome Completo, gerando as colunas *Nome* e *Sobrenome*.

### **Ferramentas de Número**

- **Estatísticas** (soma, mínimo, máximo...): pouco úteis aqui, porque transformam a tabela inteira em um único número.
- **Padrão** (somar/multiplicar um valor) e **Arredondamento**. Em geral, os cálculos ficam para os relatórios.

### **Ferramentas de Data**

> [!NOTE]
> **Importante:** para datas, use sempre **Adicionar Coluna**, para não perder a data original.

- Extraímos **Ano, Mês, Dia da Semana** e **Semana do Ano** da Data de Nascimento.
- **Idade:** a ferramenta retorna os **dias** até hoje. Para ter anos: *Transformar > Duração > Total de Anos* e depois *Arredondamento > Arredondar para Baixo*.

### **Coluna Condicional**

Cria uma coluna com regras do tipo "se... então". Exercício com faixas salariais:

| Categoria | Regra |
| --- | --- |
| **A** | Salário acima de 20 mil |
| **B** | Salário entre 10 e 20 mil |
| **C** | Salário abaixo de 10 mil |

---

[📚 Automação de Indicadores e Criação de Dashboards em Power BI](../README.md) | [Ferramentas de Dados e Relacionamentos →](02-ferramentas-de-dados-e-relacionamentos.md)
