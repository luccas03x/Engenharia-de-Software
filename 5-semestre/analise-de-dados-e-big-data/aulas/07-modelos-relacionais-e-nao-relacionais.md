# Modelos Relacionais e Não Relacionais

> 📊 **Análise de Dados e Big Data** · Aula 7 de 7  
> 📅 07/04/2025 · 👤 Ronaldo Willian  
> 📎 [Material da aula (PDF)](../materiais/aula-07-modelos-relacionais-e-nao-relacionais.pdf)

## Modelos Relacionais

**Definição:**

- Baseado em tabelas (relacionamentos).
- Dados organizados em linhas e colunas.
- Utilizado em: MySQL, PostgreSQL, Oracle Database, SQL Server.

**Características:**

- Estrutura rígida e normalizada.
- Uso da linguagem SQL (Structured Query Language).
- Forte integridade referencial (chaves primárias e estrangeiras).
- Ideal para dados estruturados e com relacionamentos complexos.

---

## Modelos Não Relacionais (NoSQL)

**Definição:**

- Mais flexíveis, otimizados para grandes volumes e alta escalabilidade.
- Tipos principais:
    - Documentos (ex: MongoDB).
    - Chave-valor (ex: Redis).
    - Grafos (ex: Neo4j).
    - Colunar (ex: Cassandra).

**Características:**

- Estrutura flexível (sem esquema fixo).
- Alta performance em leitura/gravação.
- Escalabilidade horizontal facilitada.
- Ideal para dados semiestruturados ou não estruturados.

---

## Aplicação em Saúde

**Modelo Relacional:**

- Sistemas de Prontuário Eletrônico (PEP).
- Dados clínicos estruturados em tabelas (pacientes, exames, medicamentos).
- Exemplo: PostgreSQL em ERPs hospitalares.

**Modelo Não Relacional:**

- Armazenamento de laudos e imagens médicas (radiografias, tomografias) – MongoDB.
- Machine Learning: dados não estruturados em larga escala para modelos preditivos.

---

## Aplicação em Gestão Pública

**Modelo Relacional:**

- Sistemas de cadastro de cidadãos, tributos e contratos.
- Estrutura relacional favorece auditoria e controle.
- Exemplo: SQL Server em prefeituras.

**Modelo Não Relacional:**

- Análise de redes sociais e sentimentos sobre políticas públicas – Neo4j, Elasticsearch.
- Painéis de dados abertos (Open Data) com grandes volumes heterogêneos.

---

## Aplicação em Educação

**Modelo Relacional:**

- Gestão acadêmica: matrículas, cursos, disciplinas, notas.
- Exemplo: Oracle em sistemas universitários.

**Modelo Não Relacional:**

- AVAs (Ambientes Virtuais de Aprendizagem): interações, vídeos, fóruns, logs – bases NoSQL.
- Análise de aprendizado adaptativo – MongoDB, Elasticsearch.

---

## Aplicação no Agronegócio

**Modelo Relacional:**

- Controle de produção, estoque e logística agrícola.
- Exemplo: MySQL em ERPs agrícolas.

**Modelo Não Relacional:**

- Sensores IoT em fazendas inteligentes (Smart Farming): clima, umidade, solo – InfluxDB, MongoDB.
- Georreferenciamento e imagens de satélite – bancos NoSQL.

---

---

[← Armazenamento e Manipulação de Dados](06-armazenamento-e-manipulacao-de-dados.md) | [📚 Análise de Dados e Big Data](../README.md)
