# Movimento Uniforme

> ⚛️ **Análise dos Fenômenos Físicos da Natureza** · Aula 6 de 27  
> 📅 20/03/2023 · 👤 Carlos Lauand

## Movimento Uniforme

Um ponto material com movimento uniforme percorre distâncias iguais em intervalos de tempos iguais.

A posição do ponto em movimento uniforme é dada pela equação abaixo.

> [!NOTE]
> **Fórmula**:
>
> $$
> S(t)=So+V\centerdot t
> $$

$V$ = constante (cte)

$So$ = posição inicial

---

## Exercícios

**1 -** Duas estações A e B estão separadas por 200km. Pela estação A passa um trem P, em sentido a B, e simultaneamente passa por B um trem Q, em sentido a A. Os trens P e Q tem movimento uniforme com velocidades constantes e iguais a 70km/h e 30km/h, respectivamente.

**a)** Determine o instante do encontro.

**b)** Qual a posição do encontro?

$$
P \rightarrow \space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space \leftarrow Q \\ 0 \space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space 200 \\ |--------------| \\ A \space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space B
$$

$$
So_P=0km \\ So_Q=200km \\ V_P=70km/h \\ V_Q=-30km/h
$$

$$
S_p=So_p+V_P \centerdot t \\ S_P=0+70t \\ S_P=70t
$$

$$
S_Q=So_Q+V_Q \centerdot t \\ S_Q=200-30t
$$

*a) no encontro, $S_Q=S_P$.*

$$
70t=200-30t \\ 100t=200 \\ t=2h
$$

*b) substituir o $t$ por 2, o resultado tem que ser o mesmo.*

$$
S_P=70t \\ S_P=70 \centerdot 2 \\ S_P=140h
$$

$$
S_Q=200-30t \\ S_Q=200-30 \centerdot 2 \\ S_Q=140h
$$

---

**2 -** Dois trens, cada um com velocidade de 30km/h, trafegam em sentidos opostos na mesma linha. Um pássaro, a 60km/h parte da frente de um dos trens, quando eles estão separados por 60km, e se dirige em linha reta para o outro trem. Ao chegar ao outro trem, o pássaro faz meia-volta e se dirige para o primeiro trem, e assim por diante. Qual é a distância total que o pássaro percorre até os trens colidirem?

$$
 0 \space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space \\ |--------------| \\ A \space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space60km\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space\space B
$$

$$
S=So+V \centerdot t \\ S_A=30t \\ S_B=60-30t
$$

*Quanto tempo para colidirem?*

$$
S_A=S_B \\ 30t=60-30t \\ t=1h
$$

*Como a velocidade do pássaro é 60km/h, ele voou 60km até os trens colidirem.*

---

**3 -** As equações fornecem a posição de uma partícula em quatro casos. Em quais casos a velocidade é constante?

**a)** $S=3t-2$ → *V=3*

**b)** $S=4t^2-2$

**c)** $S=\frac{2}{t^2}$

**d)** $S=-2$ → *V=0*

Velocidade constante (cte):

$$
S=So+V \centerdot t
$$

*para que a velocidade seja constante, o gráfico da posição deve ser uma reta.*

---

## Velocidade Variável

A velocidade instantânea é o limite de $\Delta S$ sobre $\Delta t$, quando $\Delta t$ tende a zero ($\Delta t \rightarrow 0$).

$$
V=\lim\limits_{\Delta t \space \rightarrow \space 0} = \frac{\Delta S}{\Delta t}
$$

**Exemplos:**

- $f(x)=x+3$
    
    ![](../imagens/aula-06-01.jpg)
    
- $f(x)= \frac {x^2-9}{x-3}=\frac {\bcancel{(x-3)}(x+3)}{\bcancel{(x-3)}}=x+3 \space \rightarrow \space \lim\limits_{x \space \rightarrow \space 3}=\frac{x^2-9}{x-3}=6$
    
    ![](../imagens/aula-06-02.jpg)
    

---

---

[← Função do 2º Grau e Derivadas](05-funcao-do-2o-grau-e-derivadas.md) | [📚 Análise dos Fenômenos Físicos da Natureza](../README.md) | [Cálculo 1 - Derivadas →](07-calculo-1-derivadas.md)
