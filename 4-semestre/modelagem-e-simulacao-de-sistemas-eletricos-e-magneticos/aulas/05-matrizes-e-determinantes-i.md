# Matrizes e Determinantes I

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 5 de 10  
> 📅 19/09/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-05-matrizes-e-determinantes-i.pdf)

## Matriz

**Definição:** Chamamos de Matriz a todo conjunto de “valores”, dispostos em linhas e colunas. Representamos matrizes com letras maiúsculas do nosso alfabeto.

Dada uma matriz A denotaremos cada elemento da matriz A por $a_{ij}$ onde $i$ é o número
da **linha** e $j$ é o número da **coluna** desse elemento.

![](../imagens/aula-05-01.png)

<u>**Exemplo**</u>: uma matriz retangular 3x2 teria a forma:

$$
A=\begin{bmatrix}
   a_{11} & a_{12} \\
   a_{21} & a_{22} \\
   a_{31} & a_{32}
\end{bmatrix}
$$

**Matrizes-linha e matrizes-coluna (vetores linha e coluna)** são de importância especial e é prática comum denotá-los por letras minúsculas em negrito em vez de letras maiúsculas. Assim um vetor linha **1xN** arbitrário $a$ e um vetor coluna **Mx1** arbitrário $b$ podem ser escritos como:

![](../imagens/aula-05-02.png)

---

### Tipos de Matrizes

**Matriz Quadrada:** é matriz cujo número de linhas é igual ao de colunas.

![](../imagens/aula-05-03.png)

**Matriz Transposta:** é a matriz obtida trocando-se a linha pela coluna e vice-versa da matriz original.

![](../imagens/aula-05-04.png)

**Matriz Identidade:** é a matriz quadrada cujos elementos da diagonal principal são iguais a 1 e os demais elementos iguais a zero.

![](../imagens/aula-05-05.png)

- **Diagonal principal** de uma matriz quadrada é o conjunto de elementos dessa matriz $A=[a_{ij}]_{nxm}$ tais que $i = j$.
- **Diagonal secundária** de uma matriz quadrada é o conjunto de elementos dessa matriz $A=[a_{ij}]_{nxm}$ tais que $i + j = n + 1$.

**Matriz Nula:** Chama-se matriz nula a matriz na qual todos os seus elementos são iguais a zero.

$$
0=\begin{bmatrix}
   0 & 0 & 0 \\
   0 & 0 & 0
\end{bmatrix}
$$

**Matriz Escalar:** Uma matriz escalar é uma matriz diagonal onde todos os elementos da diagonal são iguais ao escalar k.

$$
A=\begin{bmatrix}
   k & 0 & 0\\
   0 & k & 0\\
   0 & 0 & k
\end{bmatrix}
$$

**Matriz Triangular:** é matriz cujos elementos localizados acima ou abaixo da diagonal principal são iguais a zero.

![](../imagens/aula-05-06.png)

**Matriz Diagonal:** é a matriz cujos elementos localizados acima e abaixo da diagonal principal são iguais a zero.

![](../imagens/aula-05-07.png)

**Matriz Simétrica:** Os elementos opostos em relação à diagonal principal são iguais.

![](../imagens/aula-05-08.png)

**Matriz Antissimétrica:** Os elementos opostos em relação à diagonal principal são simétricos com o sinal trocado.

![](../imagens/aula-05-09.png)

**Matriz Inversa:** Uma matriz quadrada A, de ordem n, se diz **inversível** se existir uma matriz B, tal que $A\cdot B=B\cdot A=I_n$ . A matriz B é dita inversa de A. Uma matriz não inversível é denomi-nada singular.

- Notação: $B=A^{-1}$
- O produto de uma matriz pela sua inversa é igual à matriz identidade $A\cdot A^{-1}=I$.

<u>**Exemplo**</u>: Sendo $A=\begin{bmatrix}
2 & 1 \\
-1 & 3
\end{bmatrix}$, determine $A^{-1}$.

$det \space A = 6 + 1$

$det \space A = 7$

![](../imagens/aula-05-10.png)

Inversão de uma Matriz por meio de Operações Elementares:

![](../imagens/aula-05-11.png)

---

### Traço de uma matriz

- Se A é uma matriz quadrada então o **traço de A**, denotado por $tr(A)$, é definido pela soma das entradas na diagonal principal de A. O traço de A não é definido se A não é uma matriz quadrada.
- <u>**Exemplo**</u>:

![](../imagens/aula-05-12.png)

---

### Operações com Matrizes

**Igualdade de matrizes:** Dadas duas matrizes A e B do mesmo tamanho (ou seja, de mesma ordem), dizemos que A = B, se somente se, os seus elementos são respectivamente iguais. Simbolicamente, sendo A e B matrizes **MxN**, temos:

$$
A=B <=>a_{ij}=b_{ij}
$$

**Adição e Subtração:** Para adicionarmos ou subtrairmos duas matrizes A e B basta que elas sejam de mesma ordem. Isto é, elas devem ter o mesmo número de linhas e o mesmo número de colu-nas.

- Define-se a adição $A + B = C$ como sendo formada pelos elementos $c_{ij}= a_{ij} + b_{ij}$
- Define-se a subtração $A - B = C$ como sendo formada pelos elementos $c_{ij}= a_{ij} - b_{ij}$
- <u>**Exemplo**</u>:

![](../imagens/aula-05-13.png)

**Adição e Subtração de Matrizes:** só podemos somar ou subtrair matrizes de mesma ordem.

Dada as matrizes: $A=\begin{bmatrix}
2 & 5 \\
-3 & 4
\end{bmatrix}$, $B=\begin{bmatrix}
-1 & 6 \\
5 & -2
\end{bmatrix}$e $A=\begin{bmatrix}
8 & -4 \\
2 & 6
\end{bmatrix}$, calcule:

![](../imagens/aula-05-14.png)

- **Propriedades da Adição de Matrizes:**
    1. $A + (𝐵 + 𝐶) = (𝐴 + 𝐵) + 𝐶$
    2. $A + B = 𝐵 + 𝐴$
    3. $A + 0 = 0 + 𝐴 = 𝐴$
    4. $−A + A = 𝐴 − 𝐴 = 0$
    5. $(A+B)^T=A^T+B^T$

**Multiplicação de matrizes:** Dada duas matrizes A **(MxN)** e B **(NxP)**, chama-se produto da matriz A pela matriz B que se indica $C = A \cdot B$ a matriz **MxP** definida por:

$$
C_{ij}=a_{i1}
\cdot b_{1j} + a_{i2}
\cdot b_{2j} + a_{i3}
\cdot b_{3j} + ... + a_{in}\cdot b_{nj}
$$

**Observações:**

- O produto de duas matrizes existe, se e somente se, o número de colunas da matriz A for igual ao número de linhas da matriz B.
- Se as matrizes A e B são **MxN** e **NxP** respectivamente, então o produto $C = A \cdot B$ existe e é uma matriz **MxP**.

$$
A_{m\space × \space n}\cdot B_{n \space × \space p}=C_{m \space × \space p}
$$

<u>**Exemplo (Multiplicação)**</u>:

![](../imagens/aula-05-15.png)

- **Propriedades da Multiplicação de Matrizes:**
    1. $𝐴 \cdot (𝐵 \cdot 𝐶) = (𝐴 \cdot B) \cdot 𝐶$
    2. $𝐴 \cdot (𝐵 + 𝐶) = 𝐴 \cdot B + 𝐴 \cdot 𝐶$
    3. $(𝐴 + 𝐵) \cdot 𝐶 = 𝐴 \cdot C + 𝐵 \cdot 𝐶$
    4. $(𝑘A) B = A (𝑘B) = 𝑘 (AB)$
    5. $(AB)^T = B^TA^T$
    
    Em geral $𝐴 \cdot 𝐵 ≠ 𝐵 \cdot 𝐴$
    

**Multiplicação de um Escalar por uma Matriz:** O produto de um escalar (ou número real) $k$ pela matriz  $A=[a_{ij}]_{m×n}$ cuja notação é $𝑘 \cdot 𝐴$, é a matriz obtida multiplicando-se cada elemento de $A$ por $k$.

![](../imagens/aula-05-16.png)

- **Propriedades da Multiplicação de uma Matriz por um Escalar:**

1. $(\lambdaμ) A = λ (μA)$
2. $λ (A + B) = λA + λB$
3. $(λ + μ) A = λA + μA$
4. $(λA)^ T = λA^T$
5. $1A = A$

Onde 1 é matriz identidade de mesma ordem de $A$, $λ$ e μ são escalares (o **produto de uma matriz A por um escalar** $μ$ é a matriz $μA$ obtida pela multiplicação de cada entrada da matriz $A$ por $μ$).

---

### Determinante de uma Matriz

O **determinante** de uma matriz é um escalar obtido dos elementos da matriz, mediante operações específicas. Os determinantes são definidos somente para matrizes quadradas.

**Determinante de 2° ordem**

O determinante da matriz $A=\begin{bmatrix}
a_{11} & a_{12} \\
a_{21} & a_{22}
\end{bmatrix}$é dado por:

$$
A=\begin{bmatrix}
a_{11} & a_{12} \\
a_{21} & a_{22}
\end{bmatrix} =a_{11}\cdot a_{22}-a_{12}\cdot a_{21}
$$

**Determinante de 3° ordem**

O determinante da matriz $A=\begin{bmatrix}
a_{11} & a_{12} & a_{13}\\
a_{21} & a_{22} & a_{23} \\
a_{31} & a_{32} & a_{33}
\end{bmatrix}$é dado por:

![](../imagens/aula-05-17.png)

---

---

[← Sistemas Lineares II](04-sistemas-lineares-ii.md) | [📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md) | [Matrizes e Determinantes II →](06-matrizes-e-determinantes-ii.md)
