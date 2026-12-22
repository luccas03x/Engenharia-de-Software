# Movimento Acelerado

> ⚛️ **Análise dos Fenômenos Físicos da Natureza** · Aula 8 de 27  
> 📅 27/03/2023 · 👤 Carlos Lauand

## Movimento Acelerado

- **Exemplo de Movimento Acelerado**.
    
    ![](../imagens/aula-08-01.jpg)
    

A figura mostra o gráfico $S$($t$) de um elevador que, depois de passar algum tempo parado, começa a se mover para cima (sentido positivo) e depois para novamente. Trace os gráficos $V$($t$) e $a$($t$).

Sabe-se que, no gráfico dado $S$($t$):

- **0-1s:** reta → elevador parado.
- **1-3s:** parábola → subiu com aceleração.
- **3-8s:** reta → velocidade constante.
- **8-9s:** parábola → aceleração.
- **9-10s:** reta → elevador parado.

> [!NOTE]
> A velocidade $V$($t$) é a derivada da posição $S$($t$).
>
> ---
>
> $$
> V(t)=\frac{dS(t)}{dt}\quad ou \quad V=\frac{dS}{dt}
> $$

> [!NOTE]
> Notação de **Leibniz**.
>
> ---
>
> $$
> \frac{d}{dt}t^n=n \centerdot t^{n-1}
> $$

---

- **O gráfico de $V$($t$)**.
    
    ![](../imagens/aula-08-02.jpg)
    
- De 3 à 8s, ele andou 20m. Portando, sua velocidade foi:
    
    $$
    \frac{\Delta S}{\Delta t}=\frac{20}{5}=4m/s
    $$
    
- **0-1s**: parado → $V$= 0

- **1-3s**: velocidade aumenta.
    
    $$
    t=3s-S=4m \\ t=8s-S=24m
    $$
    

$$
Vm=\frac{\Delta S}{\Delta t}=\frac{24-4}{8-3}=4m/s
$$

> A velocidade foi de 0 à 4m/s em 2s:
> 

$$
a=\frac{\Delta V}{\Delta t}=\frac{Vf-Vi}{tf-ti}=\frac{4-0}{3-1}=2m/s^2
$$

- **3-8s:** velocidade constante.

- **8-9s**: velocidade diminui.
    
    $$
    t=8s-V=4m/s \\ t=9s-V=0
    $$
    

$$
a=\frac{\Delta V}{\Delta t}=\frac{Vf-Vi}{tf-ti}=\frac{0-4}{1}=-4m/s^2
$$

- **9-10s**: parado → $V$= 0

---

- **Gráfico de $a$($t$)**.
    
    ![](../imagens/aula-08-03.jpg)
    

> [!NOTE]
> Unidade de medida da **aceleração**: $m/s^2$.

---

## Exercício

A posição de uma partícula é que se move em linha reta, com 5 em metros e $t$ em segundos, é dada por:

$$
S=7,8+9,2t-2,1t^3
$$

---

**a)** Calcule a posição da partícula em  $t=2s$.

$$
S=7,8+9,2t-2,1t^3 \\ para  \space t=2s,\space S = 7,8+9,2 \centerdot 2-2,1 \centerdot2^3 \\ S=9,4m
$$

---

**b)** Calcule a sua velocidade em $t=3,5s$.

$$
V=? \quad \quad V=\frac{ds}{dt}=0\pm9,2-2,1 \centerdot 2^3 \\ V=9,2-6,3t^2 \\ para \space t=3,5s, \space V=9,2-6,3 \centerdot 3,5^2 \\ V=67,975m/s
$$

---

**c)** Em quais instantes a sua velocidade é zero?

$V=9,2-6,3t^2$

para $V=0$:

$$
9,2-6,3t^2=0 \\ -6,3t^2=-9,2 \\ t^2=\frac{-9,2}{-6,3} \\ t^2=1,46 \\ t^2= \pm \sqrt{1,46} \\ t=\pm1,208s
$$

---

---

[← Cálculo 1 - Derivadas](07-calculo-1-derivadas.md) | [📚 Análise dos Fenômenos Físicos da Natureza](../README.md) | [Integrais →](09-integrais.md)
