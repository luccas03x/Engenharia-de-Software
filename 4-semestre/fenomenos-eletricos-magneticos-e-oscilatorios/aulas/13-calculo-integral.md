# Cálculo Integral

> ⚡ **Fenômenos Elétricos, Magnéticos e Oscilatórios** · Aula 13 de 18  
> 📅 30/09/2024 · 👤 George Yabusaki  
> 📎 [Material da aula (PDF)](../materiais/aula-13-calculo-integral.pdf)

A integração pode ser considerada como o inverso da derivação. Se uma função $f(t)$ é *integrada*, uma função $F(t)$ é encontrada tal que $f(t)$ seja a derivada de $F(t)$ em relação a $t$.

**A integral como uma área sob uma curva; Análise Dimensional.**

O processo de determinação da área sob uma curva em um gráfico ilustra a integração. A figura mostra uma função $f(t)$. A área do elemento sombreado é, aproximadamente, $f_i\Delta t_i$, onde $f_i$ é calculado não importando em que ponto do intervalo $\Delta t_i$. Esta aproxi-mação é muito boa, se $\Delta t_i$ é muito pequeno. A área total sob um trecho da curva é deter-minada somando todos os elementos de área que ela cobre, e tomando o limite quando $\Delta t_i$ tende a zero. Este limite é chamado de integral de f em relação a t e é escrito como:

![](../imagens/aula-13-01.png)

$$
\int f\space dt=área_i=\lim\limits_{\Delta t \rightarrow 0}\sum_i f_i\Delta t_i
$$

---

## Integral

Por exemplo, se quiséssemos calcular a área demarcada no gráfico a seguir, teríamos um problema, já que a linha que define sua parte superior não é uma reta, possuindo uma cur-vatura.

![](../imagens/aula-13-02.png)

Para calcular a área por aproximação, seria possível preencher o espaço com inúmeros retângulos, calcular a área de cada um sepa-radamente e então somar todas as áreas.

![](../imagens/aula-13-03.png)

Pois essa é a ideia da integral, uma soma de mínimos “pedacinhos” de forma a encontrar a área de qualquer função.

---

### Integral Definida

Uma integral definida é dada pela equação a seguir:

$$
\int_a^bf(x)dx
$$

                                            *(integral da função $f$ entre os pontos [a, b])*

Então, pode-se dizer que:

**Área** = $\int_a^bf(x)dx$ se $f(x) \ge0$ em [a, b].

---

### Integral

A integral é como se fosse a equação antes de se realizar a derivada.

<u>**Exemplo 1:**</u>

- Seja $y = 5$, x ∈ R pergunta-se: fiz uma derivada em uma equação e o resultado foi $y = 5$, qual é a equação original?
- Na verdade chama-se de equação primitiva aquela que deu origem a $y = 5$ então teríamos várias opções:
    - $Fx=5x$ é uma primitiva de $f$, pois $Fx'= 5x'= 5$.
    - $𝐹 𝑥 = 5𝑥 + 10$ é uma primitiva de $f$, pois $Fx'= 5x' + 10'= 5$.
- Na verdade, poderia ser qualquer equação que somasse 5x mais um valor constante → $Fx = 5x + C$.

<u>**Exemplo 2:**</u>

- Seja $y=3x^2+5$.
- A função $𝐹 𝑥 = 𝑥^3 + 5𝑥 + 𝐶$ é uma primitiva de $f$, pois:
    - $𝐹 𝑥'= 𝑥^3 + 5𝑥' + 𝐶'= 3𝑥2 + 5$

---

### Integral Indefinida

Integral Indefinida de $y=f(x)$ significa que não há um intervalo com pontos [a, b] definidos.

$$
\int f(x)dx=F(x)+C
$$

<u>**Exemplo:**</u> Calcule a integral de $𝑦 = 4𝑥 + 5$, $x ∈ \Reals$.

$$
\int(4x+5)d=2x^2+5x+C
$$

pois se fizermos a derivada de $2𝑥^2 + 5𝑥 + 𝐶$ deve-se chegar a $4𝑥 + 5$.

$𝐹 𝑥 = 2𝑥^2 + 5𝑥 + 𝐶$ → $F(x)'= (2𝑥^2)' + (5𝑥)' + 𝐶'$→ $F(x)'= 4𝑥 + 5 + 0$

---

### Integrais - Propriedades e Regras

<u>**Propriedade P1:**</u> A soma ou subtração de funções $f$ e $g$ pode ser separadas para serem resolvidas.

$$
\int(f\pm g)(x)dx=\int f(x)dx\pm \int g(x)dx
$$

<u>**Propriedade P2:**</u> Na multiplicação de uma função $f$ por uma constante $k$, pode-se retirar a constante para “fora” da integral.

$$
\int k\cdot f(x)dx=k \cdot \int f(x) dx
$$

<u>**Regra 1:**</u> A integral de uma constante $y=k$.

$$
\int k \space dx=k \cdot x +C
$$

<u>**Regra 2:**</u> A integral da potência $y=x^\alpha$, $\alpha \ne -1$.

$$
\int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C
$$

<u>**Exemplo 1:**</u> integral de uma constante: $y=k$ → $\int k \space dx = k \cdot x + C$

$$
\int-3dx=-3x+C
$$

<u>**Exemplo 2:**</u> integral de uma potência: $y=x^\alpha \rightarrow \int x^\alpha dx = \frac{x^{\alpha+1}}{\alpha+1}+C$

$$
\int x^{-3}dx=\frac{x^{-3+1}}{-3+1} + C=\frac{x^{-2}}{-2}+C=-\frac{1}{2x^2}+C
$$

<u>**Exemplo 3:**</u> integral de uma potência: integrais  $y=x^\alpha \rightarrow \int x^\alpha dx = \frac{x^{\alpha+1}}{\alpha+1}+C$ e soma e subtrações de funções: $\int(f\pm g)(x)dx=\int f(x)dx\pm \int g(x) dx$.

$$
\int(x^3+x^2)dx=\int x^3dx+ \int x^2dx=\frac{x^{3+1}}{3+1}+\frac{x^{2+1}}{2+1}+C=\frac{x^4}{4}+\frac{x^3}{3}+C
$$

---

### Integral Definida

Para calcular a integral definida:

1. Encontra-se a integral primitiva.
2. Calcula-se o valor no ponto **b**.
3. Menos o resultado no ponto **a**.

$$
\int_a^b f(x)dx=F(b)-F(a)
$$

---

<u>**Exemplos:**</u>

**a)** $\int_1^3 3 \space dx$

**Primitiva:** $\int 3 \space dx=3x + C$ ou seja, $F(x) =3x+C$.

$$
\int_1^3 3\space dx = F(b)-F(a) \\ F(b) = F(3) = (3\cdot3+C)=(9+C) \\ F(a) = F(1) = (3\cdot 1+C)=(3+C) \\ \int_1^3 3\space dx = F(b)-F(a)=(9+C)-(3+C)=6
$$

então, $\int_1^3 3 \space dx=6$.

**b)**  $\int_2^{10}x \space dx=F(b)-F(a) → \int x \space dx = \frac{x^{1+1}}{1+1}+C=\frac{x^2}{2}+C$

    *Outra forma de escrever:*

$$
\int_2^{10}x\space dx=\left[ \frac{x^2}{2}+C \right]_2^{10}
$$

$$
F(b)=F(10)=\left( \frac{x^2}{2}+C \right) = \left( \frac{10^2}{2}+C \right) = 50+C \\ F(a)=F(2)=\left( \frac{2^2}{2}+C \right) = 2+C \\ \int_2^{10} x \space dx=F(b)-F(a)=(50+C)-(2+C)=48
$$

então, $\int_2^{10} x \space dx=48$.

**c)** Qual o valor da área da figura a seguir, dada equação é $y=f(x)=2x$ definida entre os pontos 0 e 4 de x.

Neste caso, como temos um triângulo, seria mais fácil calcular a sua área (considere que as medidas estão em cm):

$$
A=\frac{base\cdot altura}{2}=\frac{4\cdot8}{2}=\frac {32}{2}=16cm^2
$$

![](../imagens/aula-13-04.png)

Vamos realizar um teste e verificar se vai dar certo calcular a área através da integral:

$$
\int_0^4 2x \space dx=F(b)-F(a) \\ \int 2x \space dx = 2\cdot \frac{x^{1+1}}{1+1}+C=2\cdot \frac{x^2}{2}+C=x^2+C \\ F(x)=x^2+C \\
F(4)=x^2+C=16+C \\
F(0)=x^2+C=0+C \\
\int_0^4 2x \space dx=(16+C)-(C)=16cm^2

$$

---

## Definição de Fluxo Elétrico

![](../imagens/aula-13-05.png)

$$
\phi=\int_s \vec{E}\cdot \hat{n}
 \space d A
$$

$\phi$ = fluxo elétrico

$\vec{E}$ = campo elétrico

$\hat{n}$
  = vetor unitário

$S$ = superfície

Quando o número de elementos $\Delta Ai$ se aproxima do infinito e a área de cada elemento se aproxima de zero, esta soma se transforma em uma integral.

O fluxo resultante ou total sobre uma super-fície fechada S é, então, escrito como:

$$
\phi_{res}=\oint_S
 \space E_n \space dA
$$

$\phi_{res}$ = fluxo elétrico resultante

$E$ = campo elétrico

$S$ = superfície

$\oint_S$= integral em uma superfície fechada

![](../imagens/aula-13-06.png)

O fluxo resultante para fora de qualquer superfície fechada é igual à carga resultante no interior da superfície dividida por $\in_0$.

$$
\phi_{res}=\frac{Q_{dentro}}{\in_0}
$$

---

---

[← Tabela de Derivadas e Integrais](12-tabela-de-derivadas-e-integrais.md) | [📚 Fenômenos Elétricos, Magnéticos e Oscilatórios](../README.md) | [Capacitores →](14-capacitores.md)
