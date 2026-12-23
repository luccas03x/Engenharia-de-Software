# Conjunção, Disjunção e Leis de De Morgan

> ⚖️ **Ética e Lógica** · Aula 11 de 15  
> 📅 12/04/2024 · 👤 Poliana Techio  
> 📎 [Material da aula (PDF)](../materiais/aula-11-conjuncao-disjuncao-e-leis-de-de-morgan.pdf)

## **Revisão: Conectivos Lógicos**

| Conectivo | Operador | Símbolo |
| --- | --- | --- |
| **e** | Conjunção | $\land$ |
| **ou** | Disjunção | $\lor$ |
| **se... então** | Implicação | $\rightarrow$ |
| **se e somente se** | Bi-implicação | $\leftrightarrow$ |

---

## **1. Conjunção (E)**

- A relação entre as proposições é de **simultaneidade**.
- É **verdadeira** somente quando **as duas** proposições são verdadeiras.
- Basta **uma** ser falsa para a conjunção ser falsa.
- Na teoria dos conjuntos, equivale à **interseção**: $P \land Q = P \cap Q$.

| $P$ | $Q$ | $P \land Q$ |
| --- | --- | --- |
| V | V | **V** |
| V | F | F |
| F | V | F |
| F | F | F |

- **Exemplo:** "Tício, no Brasil, foi condenado por furto **e** sentenciado à pena de morte." **(F)**, porque não existe pena de morte para furto no Brasil.

---

## **2. Disjunção Inclusiva (OU)**

- A relação entre as proposições é de **alternatividade**.
- É **verdadeira** quando **pelo menos uma** das proposições é verdadeira.
- Só é **falsa** quando **as duas** são falsas.
- Na teoria dos conjuntos, equivale à **união**: $P \lor Q = P \cup Q$.
    - Exemplo: $P = \{1, 2, 3\}$ e $Q = \{2, 4, 7, 9\}$, então $P \cup Q = \{1, 2, 3, 4, 7, 9\}$.

| $P$ | $Q$ | $P \lor Q$ |
| --- | --- | --- |
| V | V | V |
| V | F | V |
| F | V | V |
| F | F | **F** |

- **Exemplo:** "Mayara se formou em Direito **ou** já pode advogar só com essa formação." **(V)**, porque a primeira parte é verdadeira.

---

## **Negação de Proposições Compostas (Leis de De Morgan)**

### **Negação da Conjunção**

$$\sim(P \land Q) \equiv \sim P \lor \sim Q$$

- Nega as duas proposições e **troca o "e" pelo "ou"**.
- "Pedro é mineiro **e** João é capixaba." → "Pedro **não** é mineiro **ou** João **não** é capixaba."

### **Negação da Disjunção**

$$\sim(P \lor Q) \equiv \sim P \land \sim Q$$

- Nega as duas proposições e **troca o "ou" pelo "e"**.
- "Augusto é feio **ou** Maria é bonita." → "Augusto **não** é feio **e** Maria **não** é bonita."

> [!NOTE]
> **Resumindo:** negar "**p e q**" é afirmar "**não p ou não q**". Negar "**p ou q**" é afirmar "**nem p nem q**".

---

### **Atenção às Palavras**

| Palavra | Equivale a | Exemplo |
| --- | --- | --- |
| **nem** | **e + não** | "Não estudo **nem** trabalho" = "Não estudo **e** não trabalho" |
| **mas** | **e** | "Esfriou, **mas** fui nadar" = "Esfriou **e** fui nadar" |

- O "e" e o "ou" são **comutativos**: a ordem das proposições não altera o resultado.
    - "Não pratico esportes nem estudo." → Negação: "Pratico esportes **ou** estudo." (ou "Estudo **ou** pratico esportes.")
    - "Trabalho muito ou não viajo." → Negação: "Não trabalho muito **e** viajo." (ou "Viajo, **mas** não trabalho muito.")

---

[← Ética e Inteligência Artificial](10-etica-e-inteligencia-artificial.md) | [📚 Ética e Lógica](../README.md) | [O Dilema do Bonde →](12-o-dilema-do-bonde.md)
