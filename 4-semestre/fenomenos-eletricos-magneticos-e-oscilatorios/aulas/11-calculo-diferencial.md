# Cálculo Diferencial

> ⚡ **Fenômenos Elétricos, Magnéticos e Oscilatórios** · Aula 11 de 18  
> 📅 23/09/2024 · 👤 George Yabusaki  
> 📎 [Material da aula (PDF)](../materiais/aula-11-calculo-diferencial.pdf)

## Noção Intuitiva de Limites

- Limite (conceito intuitivo).
- Se pensarmos no sentido da palavra, limite pode ser um ponto máximo ou mínimo que definem um espaço ou que restringe algum aspecto em sociedade.
- Em matemática o limite define o valor de uma função matemática quando ela tende ou se aproxima de um valor estabelecido.
- Lê-se a equação a seguir da seguinte forma: y igual a f de x, ou seja, o valor de y será igual ao resultado de uma equação matemática que depende de x.
- $y=f(x)$
- Por exemplo: $f(x)=x^2+3$.
- O limite de uma função é descrito a seguir:
    - $\lim\limits_{x\rightarrow p}f(x)=L$
    - onde $p$ pode ser um valor real, ou um valor infinito (∞) e $L$ será o resultado desta função.

<u>**Exemplo 1:**</u> $\lim\limits_{x \rightarrow 4}(3x + 5) = ?$

neste exemplo, substituísse em x o valor 4 → $\lim\limits_{x\rightarrow4}(3\cdot4+5)=12+5=17$

<u>**Exemplo 2**</u>, qual o limite de $y=x^2-2x+1$ quando x tende a 3?

$\lim\limits_{x\rightarrow3}(x^2-2x+1)=3^2-2\cdot3+1=9-6+1=4$

<u>**Exemplo 3:**</u>

$\lim\limits_{x\rightarrow2}(\frac{x-2}{x+1})=\frac{2-2}{2+1}=\frac 0 3=0$

<u>**Exemplo 4:**</u>

$\lim\limits_{x\rightarrow8}(\frac{x^2-10x+16}{x-8})=\frac{8^2-10\cdot8+16}{8-8}=\frac{64-80+16}{8-8}=\frac 0 0$

Quando encontra-se uma fração do tipo $\frac 0 0$ é preciso avaliar melhor, trabalhando com valores bem próximos de 8 como demonstram as tabelas a seguir:

|             x |      $\frac{x^2-10x+16}{x-8}$ |
| --- | --- |
|             7 |          5,000 |
|           7,9 |          5,900 |
|          7,99 |          5,990 |
|          7,99 |          5,999 |

           $\downarrow$

           8

|             x |      $\frac{x^2-10x+16}{x-8}$ |
| --- | --- |
|             9 |          7,000 |
|            8,1 |          6,110 |
|           8,01 |          6,010 |
|          8,001 |          6,001 |

           $\downarrow$

           8

Avaliando-se as tabelas observa-se que a medida que o x se aproxima de 8 o resultado tende a ser 6 (5,999 e 6,001), desta forma pode-se dizer que $\lim\limits_{x\rightarrow8}(\frac{x^2-10x+16}{x-8})=6$

- **Limites infinitos** (usando a tabela de valores a direita e a esquerda)
- São aqueles que à medida que x se aproxima de determinado valor, o resultado tende a mais infinito +∞ ou menos infinito -∞.

<u>**Exemplo 1:**</u>

$$
\lim\limits_{x\rightarrow0}\left(\frac{5+0}{0^2}\right)=\frac 5 0 = +\infin
$$

|             x |           $\frac{5+x}{x^2}$ |
| --- | --- |
|            -1 |             4 |
|          -0,1 |           490 |
|         -0,01 |        49.000 |
|        -0,001 |      4.999.000 |

           $\downarrow$                          $\downarrow$

           0                        +∞

|             x |           $\frac{5+x}{x^2}$ |
| --- | --- |
|             1 |             6 |
|            0,1 |           510 |
|           0,01 |         50.100 |
|          0,001 |       5.001.000 |

            $\downarrow$                         $\downarrow$

            0                       +∞

Faça um teste na calculadora, divida 5 por um número qualquer, e vá diminuindo este valor e você irá perceber que o resultado vai ir aumentando progressivamente, de forma que pode-se dizer que o resultado de $\frac 5 0$ tende a infinito.

<u>**Exemplo 2:**</u>

$$
\lim\limits_{x\rightarrow3}\left(\frac{x^2+1}{x-3}\right)
$$

|             x |          $\frac{x^2+1}{x-3}$ |
| --- | --- |
|             2 |            -5 |
|            2,9 |         -94,1 |
|           2,99 |       -994,01 |
|          2,999 |     -9.994,001 |

           $\downarrow$                         $\downarrow$

           3                        -∞

|             x |          $\frac{x^2+1}{x-3}$ |
| --- | --- |
|             4 |            17 |
|            3,1 |          106,1 |
|           3,01 |       1.006,01 |
|          3,001 |     10.006,001 |

            $\downarrow$                        $\downarrow$

            3                       +∞

Ao avaliar a tabela observa-se que o limite à esquerda tende a menos infinito −∞ e que o limite à direita tende o mais infinito +∞. Não é possível ter os dois resultados ao mesmo tempo, então
neste caso não existe um limite $\notni$.

$$
\lim\limits_{x\rightarrow3}\frac{x^2+1}{x-3}=\frac{3^2+1}{3-3}=\frac 10 0=\notni
$$

---

## Função de várias sentenças

### Função crescente, decrescente e constante

![](../imagens/aula-11-01.png)

$$
f(x) = \begin{cases}
   1 &\text{se }\quad x<0 \\
   x+1 &\text{se } \quad0\le x \le 2 \\
   3 &\text{se } \quad x\ge2
\end{cases}
$$

$$
f(x) = \begin{cases}
   -x &\text{se }\quad x<-1 \\
   x^2-1 &\text{se } \quad x\ge-1
\end{cases}
$$

![](../imagens/aula-11-02.png)

![](../imagens/aula-11-03.png)

$$
f(x) = \begin{cases}
   -x+1 &\text{se }\quad x<-2 \\
   x^2-1 &\text{se } \quad-2\le x \le1 \\
   -x+1 &\text{se } \quad x>1
\end{cases}
$$

---

### Limites Unilaterais

O limite como: x → x$_0^+$ $\ne$ x → x$_0^-$. Portanto, o limite como x → x$_0$ não existe. Alternativamente x pode aproximar-se de $p$ por cima (direita) ou por baixo (esquerda), caso no qual os limites podem ser escrito como:

              $\lim\limits_{x\rightarrow p^+}f(x)=L$

                         ou

             $\lim\limits_{x\rightarrow p^-}f(x)=L$

![](../imagens/aula-11-04.png)

Se ambos estes limites forem iguais a $L$ então isto pode ser tratado como **o limite de $f(x)$ em $p$**. Por outro lado, se não forem ambos iguais a $L$ então o limite, como tal, não existe.

---

## Cálculo Diferencial

- O cálculo é um ramo da matemática que nos permite lidar com taxas instantâneas de variação de funções e variáveis.
- Você pode saber onde x possuirá certas propriedades, tais como um valor máximo ou um valor mínimo, sem ter que testar com um enorme número de valores de $t$.
- Você pode determinar, por exemplo:
    - o ponto de máxima tensão em uma viga.
    - a velocidade ou posição de um corpo em queda no instante t.
    - a energia que um corpo em queda adquiriu até o momento do impacto.

A derivada de uma função descreve a taxa de variação instantânea da função em um certo ponto.

Outra interpretação comum é que a derivada nos dá a inclinação da reta tangente ao grá-fico da função em um ponto.

Quando determinamos a derivada de uma função, dizemos que estamos diferenciando ou derivando a função; e os elementos muito pequenos “$dx$” e “$dt$” são as chamadas dife-renciais de $x$ e de $t$, respectivamente.

![](../imagens/aula-11-05.png)

---

## Derivadas

![](../imagens/aula-11-06.png)

![](../imagens/aula-11-07.png)

---

### Propriedades das Derivadas

**Derivada de uma Constante**

Se $x$ é uma constante e não varia, o gráfico de x versus t é uma reta horizontal de inclinação zero. A derivada de uma constante é, então, zero. Na figura x não é constante mas é proporcional a $t$.

A derivada de uma constante $C$ é igual a zero.

$$
\frac{d}{dt}C=0
$$

De outra forma:

$$
y=c\rightarrow y’=0
$$

![](../imagens/aula-11-08.png)

<u>**Exemplos:**</u>

**a)** $\frac{d}{dx}5=0$

**b)** $\frac{d}{dx}-0,49=0$

De outra forma:

**a)** $y=5\rightarrow y’=(5)’=0$

**b)** $y=-0,49\rightarrow y’=(-0,49)’=0$

<u>**Exemplo:**</u> derivada de $f(x)=x^\alpha$

$$
\frac{d}{dx}x^\alpha=\alpha\cdot x^{\alpha-1}
$$

**a)** $\frac{d}{dx}x=\frac{d}{dx}x^1=1\cdot x^{1-1}=1\cdot x^0=1$

**b)** $\frac{d}{dx}x^5=5\cdot x^{5-1}=5\cdot x^4$

**c)** $\frac{d}{dx}x^{-2}=-2\cdot x^{-2-1}=-2\cdot x^{-3}=\frac{-2}{x^3}$

De outra forma:

$$
y=x^\alpha \rightarrow y’=\alpha\cdot x^{\alpha-1}
$$

**a)** $y=x \rightarrow y’=1\cdot x^{-1-1}=1\cdot x^0=1$

**b)** $y=x^5\rightarrow y’=5\cdot x^{5-1}=5\cdot x^4$

**c)** $y=x^{-2} \rightarrow y’=-2\cdot x^{-2-1}=-2 \cdot x^{-3}=\frac{-2}{x^3}$

---

---

[← Vetores Aplicados: Campo Elétrico](10-vetores-aplicados-campo-eletrico.md) | [📚 Fenômenos Elétricos, Magnéticos e Oscilatórios](../README.md) | [Tabela de Derivadas e Integrais →](12-tabela-de-derivadas-e-integrais.md)
