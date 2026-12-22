# Armazenamento e Manipulação de Dados

> 📊 **Análise de Dados e Big Data** · Aula 6 de 7  
> 📅 31/03/2025 · 👤 Ronaldo Willian  
> 📎 [Material da aula (PDF)](../materiais/aula-06-armazenamento-e-manipulacao-de-dados.pdf)

## Tecnologias para Armazenamento e Manipulação de Dados:               Data Warehouse e Data Lake

- Em tempos de Big Data, as organizações lidam com volumes massivos de dados que precisam ser armazenados, organizados e analisados de maneira eficiente. Duas tecnologias fundamen-tais nesse cenário são o Data Warehouse e o Data Lake.
- **Data Warehouse (Armazém de Dados)**.
- Um Data Warehouse é um sistema de armazenamento estruturado, projetado para consultas analíticas complexas e relatórios empresariais.
- **Características do Data Warehouse:**
    - Dados estruturados.
    - Processo ETL (Extract, Transform, Load).
    - Suporte a BI e dashboards.
    - Foco em leitura analítica.
    - Exemplos: Redshift, BigQuery, Snowflake.
- **Vantagens do Data Warehouse:**
    - Alta performance.
    - Dados confiáveis.
    - Ideal para decisões baseadas em dados históricos.
- **Data Lake (Lago de Dados)**.
- O Data Lake é uma abordagem moderna para armazenar dados em seu estado bruto, estruturados ou não estruturados.
- **Características do Data Lake:**
    - Armazena dados brutos.
    - Aceita múltiplos formatos.
    - Suporte ao Big Data.
    - Processo ELT (Extract, Load, Transform).
    - Exemplos: Hadoop, S3, Azure D.
    - Alta escalabilidade.
    - Suporte à ciência de dados.
    - Ideal para análises exploratórias e modelos preditivos.
- Comparativo Prático:

> [!NOTE]
>
>
> **Data Warehouse:**
>
> ---
>
> - Dados estruturados.
> - ETL.
> - BI, relatórios.
> - Mais caro.
> - Respostas rápidas.

> [!NOTE]
>
>
> **Data Lake:**
>
> ---
>
> - Dados diversos.
> - ELT.
> - Big Data e ML.
> - Mais barato.
> - Processamento mais lento.

- Use Data Warehouses para análises gerenciais rápidas e confiáveis.
- Use Data Lakes para armazenar grandes volumes de dados diversos para ciência de dados e IA.
- Muitas empresas adotam a arquitetura híbrida chamada Data Lakehouse.

---

---

[← Business Intelligence](05-business-intelligence.md) | [📚 Análise de Dados e Big Data](../README.md) | [Modelos Relacionais e Não Relacionais →](07-modelos-relacionais-e-nao-relacionais.md)
