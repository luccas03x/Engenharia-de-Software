# Trigonometria II

> ⚡ **Fenômenos Elétricos, Magnéticos e Oscilatórios** · Aula 2 de 18  
> 📅 19/08/2024 · 👤 George Yabusaki  
> 📎 [Material da aula (PDF)](../materiais/aula-02-trigonometria-ii.pdf)

## Trigonometria

Trigonometria, palavra de raízes gregas que significam “**triângulo**” e “**medida**”, é o estudo de algumas importantes funções matemáticas, chamadas de funções trigonométricas.

---

### Ângulos e sua Medida: Graus e Radianos

- **Graus:** 0°, 45°, 180°…
- **Radianos:** 0 rad, $\frac \pi 2$ rad, $\pi$  rad...
- Para converter entre as unidades é possível empregar regra de 3 usando a seguinte relação:
    - 360° = 2$\pi$ rad

![O ângulo $\theta$ em radianos é definido como a razão $s$/$r$, onde $s$ é o comprimento do arco interceptado em um círculo de raio $r$.](../imagens/aula-02-01.png)

O ângulo $\theta$ em radianos é definido como a razão $s$/$r$, onde $s$ é o comprimento do arco interceptado em um círculo de raio $r$.

- Usando a **calculadora** para converter**:**

1. `SHIFT` 
2. `DRG` 
3. Aparece menu `Convert Angle` .
4. Selecione uma opção, por exemplo:
    - `DEG` → `RAD` (converte de graus para radianos).
5. Aparece na tela o comando:
    - `degToRad()`
6. Como exemplo, insira 30° para converter para radianos:
    - `degToRad(30)`
7. O resultado será: 0,523598 rad.

![](../imagens/aula-02-02.png)

1. para ver o resultado em fração, clique em `More` no canto direito superior: $\frac \pi 6$.

---

### Relações Úteis com Ângulos

![](../imagens/aula-02-03.png)

---

### Funções Trigonométricas

$$
sen \space \theta = \frac{a}{c}=\frac{Cateto \space Oposto}{Hipotenusa}
$$

$$
cos \space \theta =\frac{b}{c}=\frac{Cateto \space Adjacente}{Hipotenusa}
$$

$$
tan \space \theta = \frac{a}{b}=\frac{Cateto \space Oposto}{Cateto \space Adjacente}=\frac{sen \space \theta}{cos \space \theta}
$$

![Um triângulo retângulo com lados de compri-mentos a e b e hipotenusa de comprimento c.](../imagens/aula-02-04.png)

Um triângulo retângulo com lados de compri-mentos a e b e hipotenusa de comprimento c.

---

### Identidades Trigonométricas

#### Triângulo Retângulo

> [!NOTE]
>
>
> **Teorema de Pitágoras:**
>
> ---
>
> $$
> a^2+b^2=c^2
> $$

A soma dos quadrado dos catetos é igual a hipotenusa ao quadrado.

$$
\sqrt{a^2+b^2}=c
$$

![](../imagens/aula-02-05.png)

A soma dos ângulos de um triângulo retângulo é igual a 180°.

$$
\theta+\alpha+90°=180°
$$

---

#### Triângulo Retângulo Isósceles

Se os catetos tiverem a mesma medida, então o ângulo será 45°.

![](../imagens/aula-02-06.png)

#### Triângulo Equilátero

Possui a mesma medida de todos os lados iguais e por isso todos os seus ângulos são de 60°.

![](../imagens/aula-02-07.png)

---

### Aplicações

#### Vetores

Um vetor é representado por um módulo e um ângulo: $\vec{R}\phase{\theta}$.

Neste exemplo, os valores nos eixos x e y são iguais e valem 4, então tem-se um triângulo isósceles, ou seja, $\theta$ = 45°.

O módulo  $\vec{R}$ é a hipotenusa e seu valor pode ser calculado por Pitágoras $\sqrt{a^2+b^2}=R$ ou usando a relação da tangente:

  $tan \space \theta=\frac{Cateto \space Oposto}{Cateto \space Adjacente}$

![](../imagens/aula-02-08.png)

![](../imagens/aula-02-09.png)

Note que o valor dos catetos são as projeções do vetor R nos eixos x e y.

Os valores destas projeções são chamadas de componentes do vetor $\vec{R}$.

Movendo-se a componente de y formamos um triângulo retângulo e, desta forma podemos empregar o teorema de Pitágoras para os cálculos.

---

#### Soma de Vetores

- Na física as forças são representadas por vetores $\vec{F}\phase{\theta}$.
- Para se fazer a soma de diferentes valores de forças, é preciso decompô-las em suas componentes x e y.
- Realiza-se a soma das diferentes componentes de x e de y, encontrando-se as componentes da força resultante.

![](../imagens/aula-02-10.png)

Na calculadora, sabendo-se o valor do módulo e do ângulo, você consegue obter as componentes.

![](../imagens/aula-02-11.png)

Esses valores são também chamados de números complexos que são apresentados no formato $x + yi$ ou $x + yj$.

- Para $\vec{F1}\phase{\theta}$ tem-se:
    - $x + yi = +4 +4i$
- Para $\vec{F2}\phase{\theta}$ tem-se:
    - $x + yi = -3 -2i$

---

#### Vetores - Exemplo 1

![](../imagens/aula-02-12.png)

$$
a^2+b^2=c^2 \\ \vec{F1}=\sqrt{4^2+4^2} \\ \vec{F1}=5,656N
$$

![](../imagens/aula-02-13.png)

$$
\vec{F1}=5,656\phase{45°}
$$

Ou, sabendo-se que um triângulo isósceles (2 lados iguais) sempre terá ângulo de 45°.

$$
tan \space \theta = \frac{Cateto \space Oposto}{Cateto \space Adjacente} \rightarrow tan \space \theta =\frac{4}{4} \rightarrow \theta=tan^{-1}\left(\frac{4}{4}\right)\rightarrow \theta=45°
$$

---

#### Vetores - Exemplo 2

![](../imagens/aula-02-14.png)

$$
a^2+b^2=c^2 \\ \vec{F2}=\sqrt{(-3)^2+(-2)^2} \\ \vec{F2}=3,6N 
$$

$$
\vec{F2}=3,6N\phase{-146,3°}
$$

![](../imagens/aula-02-15.png)

Note que $\theta$’ não é o $\theta$!

A indicação do $\theta$ demonstra que tem-se um ângulo negativo.

-180°+$\theta$’= $\theta$

$\theta$ = -180 + 33,7° = -146,3°

$$
tan \space \theta = \frac{Cateto \space Oposto}{Cateto \space Adjacente} \rightarrow tan \space \theta =\frac{-2}{-3} \rightarrow \theta=tan^{-1}\left(\frac{-2}{-3}\right) \rightarrow \theta=33,7°
$$

---

#### Soma de Vetores

![](../imagens/aula-02-16.png)

**Vetor a** → ax = 8 e ay = 8

**Vetor b** → bx = -5 e by = 7

**Vetor s** = a + b

Componente de **x** do **vetor s** → sx = ax + bx

**sx** = 8 + (-5) = 3

Componente de **y** do **vetor s** → sy = ay + by

**sy** = 8 + 7 = 15

**Vetor s** → sx = 3 e sy = 15

![](../imagens/aula-02-17.png)

---

#### Formas de Representar um Valor:

**Forma Polar:**

Vetor a → ax = 8 e ay = 8 → Forma Polar → 8 + 8i

Vetor b → bx = -5 e by = 7 → Forma Polar → -5 +7i

Vetor s → sx = 3 e sy = 15 → Forma Polar → 3 + 15i

**Forma Retangular** é representada por um módulo e um ângulo:

- Módulo: $\vec{s}=\sqrt{sx^2+sy^2}$
- Ângulo: $\alpha=cos^{-1}\frac{sx}{s} ou \alpha=sen^{-1}\frac{sy}{s} ou \alpha=tg^{-1}\frac{sy}{sx}$

Valores relacionados ao triângulo retângulo formado pelas componentes do vetor.

![](../imagens/aula-02-18.png)

---

### Lei dos Senos

- $R$: intensidade do vetor resultante.
- $sen \space \theta$: seno do ângulo formado entre os vetores B e R.
- $A$: intensidade do vetor A.
- $B$: intensidade do vetor B.
- $sen \space \gamma$: seno do ângulo formado entre os vetores A e R.
- $sen \space \beta$: seno do ângulo formado entre os vetores A e B.

A lei dos senos é muito utilizada no estudo da estática do ponto material ou quando não se conhece a intensidade de um dos vetores somados.

![](../imagens/aula-02-19.png)

Quando aplica-se a regra do polígono é possível obter o vetor resultante por meio da lei dos cossenos, a qual, matematicamente é da forma:

$$
\frac{\vec{R}}{sen(\beta)}=\frac{\vec{A}}{sen(\theta)}=\frac{\vec{B}}{sen(\gamma)}
$$

---

### Lei dos Cossenos

![](../imagens/aula-02-20.png)

- $R$: intensidade do vetor resultante.
- $A$: módulo do vetor A.
- $B$: módulo do vetor B.
- $cos \space \theta$: cosseno do ângulo formado entre os vetores A e B.

Conhecendo o valor do ângulo formado entre os vetores somados, torna-se válida a lei dos cossenos, a qual, matematicamente é da forma:

$$
R^2=A^2+B^2+2A\cdot B\cdot cos(\theta)
$$

Note que, caso o ângulo formado entre os vetores for 90°, a lei dos cossenos será igual ao teorema de Pitágoras, porque cos 90° = 0.

---

### Adição Gráfica de Vetores

#### Regra do Paralelogramo

![](../imagens/aula-02-21.png)

Onde:

- $A$: vetor A.
- $B$: vetor B.
- $R=A+B$: módulo da soma dos vetores **A** e **B**.

#### Regra do Polígono

![](../imagens/aula-02-22.png)

Onde:

- $A$: vetor A.
- $B$: vetor B.
- $R=A+B$: módulo da soma dos vetores **A** e **B**.

---

---

[← Trigonometria I](01-trigonometria-i.md) | [📚 Fenômenos Elétricos, Magnéticos e Oscilatórios](../README.md) | [Eletromagnetismo, Campo Magné-tico e Ímãs →](03-eletromagnetismo-campo-magne-tico-e-imas.md)
