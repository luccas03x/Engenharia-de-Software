# Energia Cinética e Trabalho

> ⚛️ **Análise dos Fenômenos Físicos da Natureza** · Aula 23 de 27  
> 📅 30/05/2023 · 👤 George Hiroyosi  
> 📎 [Material da aula (PDF)](../materiais/aula-23-energia-cinetica-e-trabalho.pdf)

## O que é energia?

Energia é uma **grandeza escalar** associada ao estado de um ou mais objetos.

Algumas características:

1. A energia pode ser transformada de um tipo para outro e transferida de um objeto para outro.
2. A quantidade total de energia não varia (a energia é conservada).

---

## Energia Cinética

Energia cinética ($k$ → $E_C$) é a energia associada ao estado de movimento de um objeto. Quanto maior a velocidade com a qual um objeto se move, maior a energia cinética.

![](../imagens/aula-23-01.png)

> [!NOTE]
> Para um objeto de massa $m$ que se move com uma velocidade $v$ muito menor que a velocidade da luz:
>
> $$
> K=\frac{m\centerdot v^2}{2}
> $$

A unidade de energia cinética (e de qualquer outro tipo de energia) no SI é o joule ($J$).

$$
1 \space joule=1J=1kg\centerdot\frac{m^2}{s^2}
$$

---

## Exemplo

Em 1896, em Waco, Texas, William Crush po-sicionou duas locomotivas em extremidades opostas de uma linha férrea com 6,4 km de extensão, acendeu as caldeiras, amar-rou os aceleradores para que permanecessem acio-nados e fez com que as locomotivas sofres-sem uma colisão frontal, em alta velocidade, diante de 30.000 espectadores (Fig.7-1). Cen-tenas de pessoas foram feridas pelos destro-ços; várias morreram. Supondo que cada lo-comotiva pesava 1,2 X 10$^6$ N e tinha uma aceleração constante de 0,26 m/s², qual era a energia cinética das duas locomotivas imedia-tamente antes da colisão?

**Cálculos -** Escolhemos a equação porque conhecemos os valores de todos os parâmetros, exceto $v$:

$$
v^2=v_0+2a(x-x_0)
$$

Com $v_0=0$ e $x-x_0=3,2x10^3m$ (metade da distância inicial), temos:

$$
v^2=0+2(0,26m/s^2)(3,2x10^3m)\\ v=40,8m/s \space \space ou \space \space v=150km/h
$$

*Essa colisão foi como a explosão de uma bomba.*

![O resultado de uma colisão entre duas locomotivas.](../imagens/aula-23-02.png)

O resultado de uma colisão entre duas locomotivas.

Podemos calcular a massa de cada locomotiva dividindo o peso por $g$:

$$
P=m\centerdot g \rightarrow m=\frac{P}{g}\\m=\frac{1,2x10^6}{9,8m/s^2}=1,22x10^5kg
$$

Em seguida, usando a equação, calculamos a energia cinética total das duas locomotivas imediatamente antes da colisão:

$$
K=\bcancel2(\frac{1}{\bcancel2}mv^2)=(1,22x10^5kg)(40,8m/s)^2 \\ K=2,0x10^8J
$$

---

## Trabalho

Trabalho é a energia transferida para um objeto ou de um objeto através de uma força que age sobre o objeto.

- Quando a energia é transferida **para o objeto**, o trabalho é **positivo**.
- Quando a energia é transferida **do objeto**, o trabalho é **negativo**.

Para calcular o trabalho que uma força $F$ realiza sobre um objeto enquanto o objeto sofre um deslocamento $d$, usamos apenas as componentes da força na direção do deslocamento. A componente da força perpendicular à direção do deslocamento não realiza trabalho. No caso de uma força constante $F$, o trabalho é dado por:

$$
W=\vec{F} \centerdot \vec{d}=Fd \space cos \space\phi
$$

![](../imagens/aula-23-03.png)

Uma força constante que faz um ângulo $\phi$ com o deslocamento (na direção x) de uma conta executa trabalho sobre a conta. A única componente que executa trabalho é a componente $x$ da força.

Quando duas ou mais forças agem sobre um objeto, o trabalho total é igual à soma dos trabalhos realizados individualmente pelas forças.

---

## Teorema do Trabalho e Energia Cinética (TEC)

De acordo com este teorema, a variação da energia cinética de uma partícula é igual ao trabalho total realizado pela partícula.

*variação da energia cinética de uma partícula = trabalho total executado sobre a partícula*

$$
\Delta K=W \rightarrow K_f-K_i=W
$$

O teorema vale tanto para um trabalho positivo como para um trabalho negativo. Se o trabalho é positivo, a energia cinética da partícula aumenta;  se o trabalho é negativo, a energia cinética da partícula diminui.

---

## Exemplo: espiões industriais

![](../imagens/aula-23-04.png)

---

## Exemplo: força constante na notação de vetores unitários

![](../imagens/aula-23-05.png)

---

## Trabalho realizado pela força gravitacional

$W_g=mgd \space cos \phi$ (trabalho executado por uma força gravitacional).

![](../imagens/aula-23-06.png)

**(a)** A força aplicada é maior que a força gravitacional. O deslocamento do objeto faz um ângulo $\phi$=180° com a força gravitacional. A força gravitacional realiza um **trabalho negativo** $cos \space \pi=-1$

![](../imagens/aula-23-07.png)

**(b)** A força aplicada é menor que a força gravitacional. O deslocamento do objeto faz um ângulo $\phi$=0° com a força gravitacional.    A força gravitacional realiza um **trabalho positivo** $cos \space 0°=1$

---

## Exemplo: elevador acelerado

![](../imagens/aula-23-08.png)

---

## Trabalho realizado por uma força elástica

**Lei de Hooke:** Como boa aproximação para muitas molas, a força da mola é proporcional ao deslocamento da extremidade livre a partir da posição que ocupa no estado relaxado. 

> [!NOTE]
> A força elástica é dada por:
>
> $$
> F_s=-kx
> $$

O sinal negativo mostra que o sentido da força da mola é sempre contrário ao do deslocamento da extremidade livre. A constante $k$ recebe o nome de constante da mola (ou **constante elástica**) e é uma medida da rigidez da mola.

O trabalho $W_s$ realizado por uma mola ao sofrer de uma deformação  de $x_i$ para $x_f$ é dado por:

![](../imagens/aula-23-09.png)

O trabalho $W_s$ é positivo, se a extremidade livre da mola se aproxima da posição relaxada (x=0), e negativo se a mola se afsta da posição relaxada.

---

## Exemplo: trabalho realizado por uma mola

![](../imagens/aula-23-10.png)

---

## Trabalho realizado por uma força variável genérica

### Força unidimensional, análise gráfica

- Podemos dividir área sob curva de $F(x)$ em faixas estreitas de largura $x$.
- Usamos um valor de $x$ suficientemente pequeno para que a força $F(x)$ possa ser considerada aproximadamente constante nesse intervalo.
- Chamamos de $F_{Jméd}$ o valor médio de $F(x)$ no intervalo de ordem $J$.
- O trabalho executado pela força no intervalo de ordem $J$ é, aproximadamente:

![](../imagens/aula-23-11.png)

$$
\Delta W_J=F_{Jméd}\Delta x \rightarrow W=\Sigma \Delta W_J= \Sigma F_{Jméd} \Delta x
$$

- $W_J$, portanto, é igual à área do retângulo de ordem $J$.

Podemos melhorar a aproximação reduzindo a largura $\Delta x$ e usando mais faixas. No limite , a largura tende a zero, o número de tiras tende a infinito, e obtemos um resultado exato,

![](../imagens/aula-23-12.png)

$$
\Delta W=\lim\limits_{\Delta x \rightarrow 0} \Sigma F_{Jméd} \Delta x=\int^{x_f}_{x_i}F(x)dx
$$

---

### Força tridimensional

- Se $\vec{F}=F_xî+F_yĵ+F_zk$, onde  $F_x$ é a componente $x$ de $F$ etc, e $d\vec{r}=dxî+dyĵ+dzk$
- Aqui, $dx$ é a componente $x$ do vetor deslocamento $dr$ etc, então $dW=\vec{F}\centerdot d\vec{r}=F_xdx+F_ydy+F_zdz$
- Finalmente, $W=\int^{r_f}_{r_i}dW=\int^{x_f}_{x_i}F_xdx+\int^{y_f}_{y_i}F_ydy+\int^{z_f}_{z_i}F_zdz$
- Uma partícula de massa $m$ está se movendo no eixo $x$ sob a ação de uma força $F(x)$ na direção do eixo $x$.
- O trabalho realizado pela força sobre a partícula quando a partícula se desloca da posição $x_i$ para a posição $x_f$ é:

![](../imagens/aula-23-13.png)

---

## Exemplo: cálculo do trabalho pelo método gráfico

![](../imagens/aula-23-14.png)

---

## Exemplo: cálculo do trabalho por integração

![](../imagens/aula-23-15.png)

---

## Potência

Potência é a taxa de variação do trabalho com o tempo. Se uma força realiza um trabalho $W$ em um intervalo de tempo $t$, a potência média produzida pela força durante esse intervalo de tempo é:

> [!NOTE]
> **Potência média:**
>
> $$
> P_{méd}=\frac{W}{\Delta t}
> $$

A potência instantânea $P$ é a taxa de variação instantânea do trabalho com o tempo, que pode ser escrita na forma:

> [!NOTE]
> **Potência instantânea:**
>
> $$
> P=\frac{dW}{dt}
> $$

- A unidade de potência no SI é o *watt* ($W$).
- Outras unidades de potência são o pé-libra por segundo e *horsepower*.
    
    $$
    1 \space watt=1W=1J/s=0,738ft\centerdot lb/s \\ 1 \space horsepower=1hp=550ft\centerdot lb/s=746W
    $$
    

---

$$
P=\frac{dW}{dt}=\frac{F \space cos \space\phi dx}{dt}=F \space cos \space \phi(\frac{dx}{dt}) \\ P=Fv \space cos \space \phi
$$

$$
P=\vec{F}\centerdot{v} \space (potência \space instantânea)
$$

---

## Exemplo: potência, força, velocidade

![](../imagens/aula-23-16.png)

---

---

[← Plano Inclinado](22-plano-inclinado.md) | [📚 Análise dos Fenômenos Físicos da Natureza](../README.md) | [Trabalho e Conservação de Energia →](24-trabalho-e-conservacao-de-energia.md)
