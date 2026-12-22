# Queda Livre

> ⚛️ **Análise dos Fenômenos Físicos da Natureza** · Aula 10 de 27  
> 📅 03/04/2023 · 👤 Carlos Lauand

## Caso de Aceleração Constante

Para encontrar o espaço em um movimento onde existe mudança de velocidade, a posição será definida por:

> [!NOTE]
> Fórmula do **Movimento Retilíneo Uniformemente Variado (MRUV)**:
>
> $$
> S=So+Vo \centerdot t + \frac{a \centerdot t^2}{2}
> $$

$S$ = posição atual

$So$ = posição inicial (constante)

$Vo$= velocidade inicial (constante)

$a$ = aceleração (constante)

$t$ = tempo; é a variável

- A velocidade será a derivada da posição.
- A derivada de uma constante é 0.

$$
V=\frac{dS}{dt} \\ V = 0 + Vo + \frac{2at^{2-1}}{2} \\ V = Vo+a \centerdot t
$$

$$
f(x)=3x \\ \frac{df(x)}{dx}=3 \\ \frac{dx^n}{dx}=n \centerdot x^{n-1}
$$

---

### Exercício

Um elétrom possui uma aceleração constante de 3,2m/s². Em um certo instante, sua velocidade é 9,6m/s. Qual é a sua velocidade:

**a)** 2,5s antes do instante considerado?

**b)** 2,5s depois do instante considerado?

**R:** *Sabemos que $V = a \centerdot t$, e que $a$ = 3,2m/s² para um determinado $t$, $V$ = 9,6m/s, portanto $9,6=3,2t$ → $t$ = 3s*

*a) 2,5s antes, temos $t$ = 0,5s*

$$
V=a \centerdot t \\ V=3,2 \centerdot 0,5 \\ V= 1,6m/s
$$

*b) 2,5 depois, $t$ = 5,5s*

$$
V = a \centerdot t \\ V=3,2 \centerdot 5,5 \\ V=17,6m/s
$$

---

## Queda Livre

> [!NOTE]
> Aceleração da gravidade: $g$ = 9,81m/s².

Uma bolinha de gude é lançada com 5m/s do topo de um prédio de 50m de altura em direção ao solo. Calcule a velocidade da bolinha na iminência de tocar o solo.

$*S$ = 0, $So$ = 50m, $Vo$ = -5m/s, $a$=-9,81m/s²*

$$
S=So+Vot+\frac{at^2}{2} \\ 0=50-5t-\frac{9,8t^2}{2} \\ 0=50-5t-4,905t^2
$$

*Resolvendo por Báskara:*

$$
\Delta = 25+981=1006 \\ t=\frac{-b\pm \sqrt{\Delta}}{2a}=\frac{5\pm 31,72}{-9,81} \\ t=-8,23s
$$

*Desprezando o valor negativo de $t$, $t$ = 8,23s*

*A velocidade será:*

$$
V=Vo+at \\ V=-5-9,81 \centerdot 2,72 \\ V=-31,68m/s
$$

---

---

[← Integrais](09-integrais.md) | [📚 Análise dos Fenômenos Físicos da Natureza](../README.md) | [Vetores →](11-vetores.md)
