# Função Linear, Exponencial e Qua-drática

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 2 de 10  
> 📅 29/08/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-02-funcao-linear-exponencial-e-qua-dratica.pdf)

## Função Polinomial do 1º grau

Toda função polinomial de grau 1 representada por $f(x)=ax+b$ ou $y=ax+b$, com $a$ e $b$ $\in$ $\Reals$, e $a$ $\ne$ 0, definida para todo 𝑥 ****real, é denominada função do 1º grau.

![](../imagens/aula-02-01.png)

---

### Função do 1° Grau

![](../imagens/aula-02-02.png)

- Se $a$ é positivo (a > 0), a reta é crescente.
- se $a$ é negativo (a < 0), a reta é decrescente.
- **Obs.**: A intersecção da reta com o eixo 𝑥 (quando 𝑦 = 0) é dada pela raiz da função de 1º grau.

---

### Gráficos de funções do 1º grau

![](../imagens/aula-02-03.png)

---

### Aplicação

Em uma residência foi instalado um aparelho de ar condicionado com uma potência de 1,20 $kW$.

Podemos expressar o consumo deste aparelho por meio de uma tabela. Como a quantidade de energia gasta ($Q$) é calculada pelo produto entre a potência ($P$) e o tempo ($t$), temos que a quan-tidade de energia é a variável dependente e o tempo, a variável independente. A convenção em uma tabela é colocar a variável independente à esquerda. Desse modo, um exemplo de tabela seria:

![](../imagens/aula-02-04.png)

Considere as seguintes unidades de medida:

- Tempo ($t$) em horas ($h$).
- A potência ($P$) em quilowatts ($kW$)
- A quantidade de energia gasta ($Q$) em quilowatts hora ($kWh$)

A lei matemática que descreve a quantidade de energia elétrica utilizada por esse aparelho ($Q$) em um determinado período de tempo    ($t$), medido em horas, é dada, portanto, por:

Essa expressão representa uma função de 1º Grau, do tipo:

$$
y = a \cdot x
$$

$$
Q = 1,20 \cdot t
$$

onde $y$ é a variável dependente, representada pela quantidade de energia consumida $Q$ e $x$ é a variável independente representada pelo tempo $t$.

A constante 1,20 representa a potência ou o quanto é consumido no período de 1 hora. A essa constante, damos o nome de coeficiente angular da função.

Outra maneira de representar essa função é por meio de um gráfico:

![](../imagens/aula-02-05.png)

![](../imagens/aula-02-06.png)

![](../imagens/aula-02-07.png)

O coeficiente angular pode ser visualizado no gráfi-co pela tangente do ângulo que a reta forma com o eixo x. Como:

$$
tg \space \alpha=\frac{\Delta y}{\Delta x}
$$

se tomarmos um segmento de 1 unidade, partindo da origem, sobre o eixo x, o valor y correspondente ao ponto final (1,0) será 1,20. Portanto, a tangente será:

$$
tg \space \alpha=\frac{1,20}{1,20}=1,20
$$

Acharíamos o mesmo valor para o coeficiente angular se movêssemos, por exemplo, 2 unidades para a direita no eixo x, a partir de qualquer ponto da reta. Neste caso, deveríamos “subir” 2,40 e o coeficiente seria dado por:

$$
tg \space\alpha = \frac{2,40}{2}=1,20
$$

Agora vamos calcular qual seria o gasto (em reais) do mesmo aparelho de ar condicionado, saben-do que a empresa de distribuição de energia cobra R$ 0,39744 por $kWh$.

A lei matemática que representa, neste caso, o valor a ser pago ($v$) pelo consumo de energia elétri-ca desse aparelho num determinado período de tempo ($t$) é dada por:

$$
v = 1,20 \cdot 0,39744 \cdot t
$$

Multiplicando as constantes, teremos:

$$
1,20 \cdot 0,39744 = 0,476928
$$

Portanto:

$$
v = 0,476928 \cdot t
$$

é a função que representa a despesa com o ar-condicionado.

Ainda há a despesa com a instalação do aparelho. Este custo, incluindo pedreiro, eletricista, fiação e outros, gira em torno de R$ 400,00. Portanto, a função v(t) que exprime o custo total com o ar-con-dicionado será:

$$
v(t) = 400 + 0,476928 \cdot t
$$

Essa expressão representa uma função de 1º Grau, do tipo:

$$
y = a . x + b
$$

onde a é o coeficiente angular e b o coeficiente linear.

O gráfico que representa a função é:

Observe que o valor de b é o valor da orde-nada do ponto em que a reta corta o eixo y.

O consumo de energia elétrica está relacio-nado com o coeficiente angular.

![](../imagens/aula-02-08.png)

![](../imagens/aula-02-09.png)

Sabendo-se que a potência ($p$) é dada por:

$$
p=\frac C t
$$

Tomemos, por exemplo, o gráfico que repre-senta o consumo de energia elétrica do chu-veiro em relação ao tempo ($y=4x$).

![](../imagens/aula-02-10.png)

Para encontrarmos a potência do chuveiro elétrico, teríamos que obter a tangente do ângulo que a reta do gráfico anterior forma com o eixo x.

Para isso, podemos tomar dois pontos dessa reta, como mostrado anteriormente, $O=(0,0)$ e $A=(1,4)$, para obter:

$$
tg \alpha = \frac{\Delta y}{\Delta x}=\frac{4-0}{1-0}=4
$$

Este número é chamado de inclinação ou coeficiente angular da reta e pode ser obtido por meio de dois pontos quaisquer da reta, por exemplo, $P1 = (1,4)$ e $P2 = (2,8)$.

$$
a=\frac{\Delta y}{\Delta x}=\frac{y1-y2}{x1-x2}=tg \space \alpha
$$

![](../imagens/aula-02-11.png)

Perceba que a inclinação da reta que repre-senta a potência do chuveiro é maior que a inclinação da reta que representa a potência do ar-condicionado, pois o coeficiente angu-lar da função que representa o consumo do chuveiro é maior.

![](../imagens/aula-02-12.png)

---

## Função Exponencial

Dado um número real $a$, tal que $a$ > 0 e $a$ $\ne$ 1, chamamos de função exponencial de base $a$, a função $f$ de $\Reals$ em $\Reals$ que associa a cada x real o número a x.

Exemplos de funções exponenciais

1. $f(x)=2^x$
2. $f(x)=\left( \frac 1 2 \right)^x$
3. $f(x)=(\sqrt{5})^2$
4. $f(x)=13^x$

<u>**Propriedade:**</u>

Na função exponencial $f(x)=a^x$, temos:

$$
𝑥 = 0 \quad \rightarrow \quad f(0)=a^0=1
$$

Isto é, o par ordenado (0,1) pertence à função para todo $a \in \reals_+^*-(1)$ .Isto significa que o gráfico cartesiano de toda função exponencial corta o eixo 𝑦 no ponto de ordenada 1.

<u>**Gráfico:**</u>

- Com relação ao gráfico cartesiano da função $f(x)=a^x$, podemos dizer:
    - a curva representativa está toda acima do eixo dos 𝑥, pois $y=a^x>0$ para todo $x\in\Reals$.
    - corta o eixo 𝑦 no ponto de ordenada 1.
    - se $a$ > 1 é o de uma função **crescente** e se 0 < $a$ < 1 é o de uma função **decrescente**.

![](../imagens/aula-02-13.png)

---

## Função do 2º grau

Toda função polinomial de grau 2 representada por $f(x)=ax^2+bx+c$ , onde $a$, $b$ e $c$ são constantes reais e $a$ $\ne$ 0, é denominada função do 2º grau, ou função quadrática.

![](../imagens/aula-02-14.png)

$$
f(x)=ax^2+bx+c
$$

- O vértice de uma parábola (ponto mais alto ou ponto mais baixo dependendo da concavidade) é dado pela coordenada $\left( -\frac{b}{2a}-\frac{\Delta}{4a} \right)$, em que $\Delta=b^2-4ac$.
- As intersecções da parábola com o eixo 𝑥 (quando 𝑦 = 0) são dadas pelas raízes da função de 2º grau. Se não existem raízes reais é porque a parábola não intercepta o eixo 𝑥.

---

### Gráfico de funções do 2º grau

![](../imagens/aula-02-15.png)

---

---

[← Potência, Notação Científica, SI e Análise Dimensional](01-potencia-notacao-cientifica-si-e-analise.md) | [📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md) | [Sistemas Lineares I →](03-sistemas-lineares-i.md)
