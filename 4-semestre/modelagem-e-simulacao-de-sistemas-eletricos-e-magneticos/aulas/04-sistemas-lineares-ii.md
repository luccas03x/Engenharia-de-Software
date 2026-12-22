# Sistemas Lineares II

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 4 de 10  
> 📅 12/09/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-04-sistemas-lineares-ii.pdf)

### Regra de Cramer

- Processo de resolução de sistemas lineares por meio de determinantes.

- Suponhamos o sistema linear:

$$
\begin{cases}
a_1x+b_1y=c_1 \\ a_2x+b_2y=c_2
\end{cases}
$$

![](../imagens/aula-04-01.png)

- Analogamente, podemos escrever a matriz incompleta de qualquer sistema linear $n$ x $m$, assim como o seu determinantes $D$ e também os determinantes $D_i$ obtidos através da troca dos coeficientes de uma i-ésima incógnita pelos termos independentes no determinante da matriz incompleta.
- A regra de Cramer pode ser aplicada para resolver um sistema $n$ x $m$, onde $D\ne0$. A solução é dada pelas razões:
    
    $$
    x_1=\frac{D_1}{D}, \space x_2=\frac{D_2}{D}, \space x_3=\frac{D_3}{D}... \space x_n=\frac{D_n}{D}
    $$
    

<u>**Exemplo:**</u>

Resolver o sistema linear 

$$
\begin{cases}
3x+y=5 \\ 5x-2y=12
\end{cases}
$$

utilizando a regra de Cramer.

![](../imagens/aula-04-02.png)

---

### Resolução de Sistemas por Escalonamento

A regra de Cramer pode ser utilizada para discutir e resolver sistemas lineares em que o número de equações ($m$) é igual ao número de incógnitas ($n$). Quando $m$ e $n$ são maiores que três, torna-se muito trabalhoso utilizar essa regra. Por isso, usamos a técnica do *escalonamento*, que facilita a discussão e resolução de quaisquer sistemas lineares.

---

### Escalonamento de Sistemas

- Um sistema está escalonado quando de equação para equação, no sentido de cima para baixo, houver aumento dos coeficientes nulos situados antes dos coeficientes não nulos. Por esse mo-tivo, vamos descrever o **sistema em forma de escada**, ou seja, por **escalonamento**.
- Para escalonar um sistema adotamos o seguinte procedimento:
    - Fixamos como 1ª equação uma das que possuem o coeficiente da 1ª incógnita diferente de zero.
    - Utilizando as propriedades de sistemas equivalentes, anulamos todos os coeficientes da 1ª incógnita das demais equações.
    - Repetimos o processo com as demais incógnitas, até que o sistema se torne escalonado.

<u>**Exemplo 1:**</u>

$$
\begin{cases}
x-2y+z=3 \\ 0x+y-z=2 \\ 0x+0y+0y=3
\end{cases}
$$

*Um sistema escalonado é impossível (SI) só quando apresenta uma equação impossível.*

<u>**Exemplo 2:**</u>

$$
\begin{cases}
x-y+z=4 \\ 0x+y-z=2 \\ 0x+0y+0y=3
\end{cases}
$$

**3ª equação:** $3z = 3$→ $z = 1$

**2ª equação:** $y - z = 2$ → $y - 1 = 2 → y = 3$

**1ª equação:** $x - y + z = 4$ → $x – 3 + 1 = 4$ → $x = 6$

**Solução (6, 3, 1)**

*Um sistema escalonado é possível e determinado (SPD) quando o número de equações é igual ao número de incógnitas.*

---

### Escalonamento na Forma de Matriz

A todo sistema linear podemos associar uma matriz, chamada matriz completa do sistema.

$$
\begin{cases}
x-2y+3z=1 \\ 2y+z=7 \\ -x+z=5
\end{cases}
$$

$$
\begin{cases}
1x-2y+3z=1 \\ 0x+2y+1z=7 \\ -1x+0y+1z=5
\end{cases}
$$

**Matriz completa:**

$$
\begin{pmatrix}
1 & -2 & 3 & 1 \\
0 & 2 & 1 & 7 \\
-1 & 0 & 1 & 5
\end{pmatrix}
$$

<u>**Exemplo:**</u>

Escalonar, discutir e resolver, se possível, o sistema:

$$
\begin{cases}
2x-y=5 \\ x+3y=1 \\ 3x-y=4
\end{cases}
$$

Associando o sistema a uma matriz temos:

$$
\begin{pmatrix}
2 & -1 & 5 \\
1 & 3 & 1 \\
3 & -1 & 4
\end{pmatrix}
$$

![](../imagens/aula-04-03.png)

- A matriz está escalonada.
- A última linha representa a equação $0x + 0y = –23$ → **SI**

---

---

[← Sistemas Lineares I](03-sistemas-lineares-i.md) | [📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md) | [Matrizes e Determinantes I →](05-matrizes-e-determinantes-i.md)
