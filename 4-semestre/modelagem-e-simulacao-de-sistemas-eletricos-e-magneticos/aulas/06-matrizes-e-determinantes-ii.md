# Matrizes e Determinantes II

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 6 de 10  
> 📅 26/09/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-06-matrizes-e-determinantes-ii.pdf)

## Regra de Sarrus

A Regra de Sarrus é utilizada, unicamente, para determinantes de matrizes de 3ª ordem.

![](../imagens/aula-06-01.png)

![](../imagens/aula-06-02.png)

---

## Menor Complementar $𝐷_{ij}$

É o determinante da matriz obtida após ser eliminada a linha e a coluna do elemento $a_{ij}$ conside-rado.

<u>**Exemplo**</u>: Sendo $A=\begin{bmatrix}
0 & -1 & 2 \\
3 & 4 & 5 \\
-2 & 7 & 1
\end{bmatrix}$, calcule $D_{12}$.

![](../imagens/aula-06-03.png)

---

## Cofator

$$
C_{ij}=(-1)^{i+j}
$$

<u>**Exemplo**</u>: Dada a matriz $A=\begin{bmatrix}
0 & -1 & 2 \\
3 & 4 & 5 \\
-2 & 7 & 1
\end{bmatrix}$, calcule $C_{21}$.

$$
𝐶_{21} = (−1)^{2+1} \cdot 𝐷_{21} \rightarrow 𝐶_{21} = (−1)^3
\cdot \begin{bmatrix}
-1 & 2 \\
7 & 1
\end{bmatrix} \\
𝐶_{21} = (−1)\cdot[−1 − 14] ⇒ 𝐶_{21} = 15
$$

---

## Teorema Fundamental de Laplace

O determinante é a soma dos produtos dos elementos de uma fileira (linha ou coluna) pelos seus respectivos cofatores.

![](../imagens/aula-06-04.png)

![](../imagens/aula-06-05.png)

![](../imagens/aula-06-06.png)

---

## Propriedades de Determinantes

- Casos em que um determinante é igual a ZERO:

![](../imagens/aula-06-07.png)

![](../imagens/aula-06-08.png)

                                     *Quando todos os elementos de uma fila são nulos.* 

![](../imagens/aula-06-09.png)

![](../imagens/aula-06-10.png)

                                *Quando possui duas filas paralelas iguais ou proporcionais.*

![](../imagens/aula-06-11.png)

![](../imagens/aula-06-12.png)

                        *Quando uma das filas é a combinação linear de outras filas paralelas.*

![](../imagens/aula-06-13.png)

![](../imagens/aula-06-14.png)

                                                              $det(𝐴) = det( 𝐴^𝑡)$

![](../imagens/aula-06-15.png)

![](../imagens/aula-06-16.png)

  *O determinante de uma matriz triangular é igual ao produto dos elementos da diagonal principal.*

![](../imagens/aula-06-17.png)

![](../imagens/aula-06-18.png)

             *Quando trocamos a posição de duas filas paralelas, o determinante troca de sinal.*

![](../imagens/aula-06-19.png)

![](../imagens/aula-06-20.png)

 *Se uma fila for multiplicada por um no, então o determinante também fica multiplicado por esse nº.*

![](../imagens/aula-06-21.png)

![](../imagens/aula-06-22.png)

                                         $det( 𝑘𝐴) = 𝑘^𝑛 det( 𝐴)$, onde $n$ é a ordem de $A$.

---

---

[← Matrizes e Determinantes I](05-matrizes-e-determinantes-i.md) | [📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md) | [Trigonometria →](07-trigonometria.md)
