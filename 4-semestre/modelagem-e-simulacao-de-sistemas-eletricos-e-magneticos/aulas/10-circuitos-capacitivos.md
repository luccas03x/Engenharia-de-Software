# Circuitos Capacitivos

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 10 de 10  
> 📅 21/11/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-10-circuitos-capacitivos.pdf)

## Relembrando: Capacitância

A relação que conecta a tensão aplicada, a carga nas placas e o nível de capacitância é definida pela equação:

$$
C=\frac QV
$$

$C$ = *farads* ($F$)
$Q$ = *coulombs* ($C$)
$V$ = *volts* ($V$)

---

## Equacionamento de um Circuito RC com fonte de tensão const.

![](../imagens/aula-10-01.png)

**Resistor:** $v_r(t)=R\cdot i(t)$

**Capacitor:** $v_c(t)=\frac 1C\cdot\int i(t) dt$

$i_c(t)=C\cdot \frac{dv}{dt}$

**Lei de Kirchhoff:** A soma de todas as tensões em uma malha é zero.

Se $i_C$ → ∞, ou seja, o capacitor não oferece resistência a passagem da corrente neste instante. Em $t_0^+$, o capacitor se comporta como um “curto”.

![](../imagens/aula-10-02.png)

$$
i(0^+)=\frac VR
$$

Então $i(t)=\frac vR\cdot e^{-\frac{t}{R\cdot C}}$

Fazendo $R.𝐶 = 𝜏$ (constante de tempo).

![](../imagens/aula-10-03.png)

---

## Conclusões

1.  A tensão através de um capacitor em um circuito CC é essencialmente igual
à tensão aplicada após cinco constantes de tempo da fase de carga.
2. A fase transitória (ou de carga) de um capacitor essencialmente terminou após cinco constantes de tempo.

![](../imagens/aula-10-04.png)

1. Um capacitor pode ser substituído por um **circuito aberto** equivalente assim que a fase de carga em um circuito CC tiver passado.
2. Um capacitor tem as características de um **curto-circuito** equivalente no instante em que a chave é fechada em um circuito RC em série sem carga.

---

---

[← Lei de Kirchhoff](09-lei-de-kirchhoff.md) | [📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md)
