# Normalização de Dados

> 💻 **Programação de Soluções Computacionais** · Aula 28 de 32  
> 📅 24/10/2023 · 👤 Danilo de Souza  
> 📎 [Material da aula (PPTX)](../materiais/aula-28-normalizacao-de-dados.pptx)

#### Atributos

- **Atributos simples** (Atômico): possui um valor único e indivisível.
- **Atributo composto**: possui alguns outros atributos na sua composição.
- **Atributo multivalorado**: possui mais de um valor em sua composição.
- **Atributo determinante**: identificação única de uma entidade (chaves).

---

## Normalização

- A normalização é um processo de análise na formação das tabelas de um banco de dados, organizando sua estrutura adequadamente com base em conjunto de regras pré-estabelecidas, mantendo integridade e evitando redundância.
- A normalização visa:
    - eliminar campos (atributos) duplicados.
    - eliminar atributos multivalorados e compostos.
    - eliminar dependências entre atributos não chave.

---

### Primeira Forma Normal (1FN)

- **Definição geral:**
    - Uma relação está em 1FN quando possui atributos atômicos, ou seja, indivisíveis.
- **Objetivos:**
    - Não permitir atributos multivalorados e compostos.
    - Não permitir atributos repetidos.

![](../imagens/aula-28-01.png)

- <u>**Tabela Normalizada**</u>

![](../imagens/aula-28-02.png)

- <u>**Tabela Não Normalizada**</u>

![](../imagens/aula-28-03.png)

---

### Segunda Forma Normal (2FN)

**Definição geral:**

- Uma relação está em 2FN quando está na 1FN e não contém dependências parciais.
- Os atributos são dependentes de todas as partes da chave primária.

![](../imagens/aula-28-04.png)

- <u>**Tabela Normalizada**</u>

![                                            PK                                            FK](../imagens/aula-28-05.png)

                                            PK                                            FK

- <u>**Tabela Não Normalizada**</u>

![          PK](../imagens/aula-28-06.png)

          PK

---

### Terceira Forma Normal (3FN)

**Definição geral:**

- Uma relação está em 3FN quando está na 2FN e não contém atributos que não sejam dependentes de atributos determinantes (atributos chave).
- Não contém dependências transitivas.
- Cria-se uma nova tabela para cada dependência transitiva.

![](../imagens/aula-28-07.png)

![](../imagens/aula-28-08.png)

---

---

[← Interfaces Gráficas](27-interfaces-graficas.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Vetores →](29-vetores.md)
