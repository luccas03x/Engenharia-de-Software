# Implicação e Bi-implicação

> ⚖️ **Ética e Lógica** · Aula 13 de 15  
> 📅 26/04/2024 · 👤 Poliana Techio  
> 📎 [Material da aula (PDF)](../materiais/aula-13-implicacao-e-bi-implicacao.pdf)

## **Revisão: Conectivos Lógicos**

| Conectivo | Operador | Símbolo |
| --- | --- | --- |
| **e** | Conjunção | $\land$ |
| **ou** | Disjunção | $\lor$ |
| **se... então** | Implicação | $\rightarrow$ |
| **se e somente se** | Bi-implicação | $\leftrightarrow$ |

---

## **1. Implicação (Se... Então)**

- Indica um **nexo** (uma ligação de causa e efeito) entre as proposições. Também é chamada de **condicional**.
- $P \rightarrow Q$ lê-se "**se** $P$, **então** $Q$".
    - $P$ é o **antecedente**.
    - $Q$ é o **consequente**.

- **Exemplos:**
    - "**Se** Pedro é mineiro, **então** é brasileiro."
    - "**Se** chove em BH, **então** a rua fica molhada."

| $P$ | $Q$ | $P \rightarrow Q$ |
| --- | --- | --- |
| V | V | V |
| V | F | **F** |
| F | V | V |
| F | F | V |

> [!NOTE]
> **Importante:** a implicação só é **falsa** em um caso: quando o antecedente é **verdadeiro** e o consequente é **falso**. "Pedro é mineiro, mas não é brasileiro" é a única situação impossível. Se Pedro **não** é mineiro, ele pode ou não ser brasileiro, e a frase continua verdadeira.

- Na teoria dos conjuntos, a implicação é representada por um conjunto **dentro** do outro: todo mineiro está dentro do conjunto dos brasileiros.

---

## **2. Bi-implicação (Se e Somente Se)**

- A relação entre as proposições é de **equivalência**.
- $P \leftrightarrow Q$ lê-se "$P$ **se e somente se** $Q$".
- Equivale a uma implicação **nos dois sentidos**: $P \leftrightarrow Q = (P \rightarrow Q) \land (Q \rightarrow P)$.
- É **verdadeira** quando as duas proposições têm o **mesmo valor lógico**.

- **Exemplo:** "O triângulo é equilátero **se e somente se** possui 3 ângulos congruentes."

| $P$ | $Q$ | $P \leftrightarrow Q$ |
| --- | --- | --- |
| V | V | **V** |
| V | F | F |
| F | V | F |
| F | F | **V** |

---

## **Atividade em Grupo: Texto "Dilema do Bonde"**

1. Retirar do texto **4 proposições**: uma de **conjunção**, uma de **disjunção**, uma de **implicação** e uma de **bi-implicação**, e representá-las com os símbolos.
2. Escrever um argumento **dedutivo** ou **indutivo** (com no máximo 3 premissas) que justifique a escolha do grupo para o dilema.

---

[← O Dilema do Bonde](12-o-dilema-do-bonde.md) | [📚 Ética e Lógica](../README.md) | [Diversidade e Ética: Preconceito →](14-diversidade-e-etica-preconceito.md)
