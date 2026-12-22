# Capacitores

> ⚡ **Fenômenos Elétricos, Magnéticos e Oscilatórios** · Aula 14 de 18  
> 📅 14/10/2024 · 👤 George Yabusaki  
> 📎 [Material da aula (PDF)](../materiais/aula-14-capacitores.pdf)

## Capacitor

- É um componente capaz de armazenar cargas elétricas, sendo amplamente utilizado em circuitos eletrônicos.
- Um capacitor é composto basicamente de duas placas de material condutor isoladas eletricamente.

![](../imagens/aula-14-01.png)

![](../imagens/aula-14-02.png)

---

### Capacitância

- Um capacitor é formado por dois condu-tores isolados (as placas) com cargas +q e –q. A capacitância C de um capacitor é definida pela equação:

$$
 𝑞 = 𝐶𝑉
$$

- em que $V$ é a diferença de potencial entre as placas.
- $C$ é chamada capacitância do capacitor; o valor de $C$ depende da geometria das placas.
- A unidade de medida é o **Farad - F.**

![](../imagens/aula-14-03.png)

Capacitor de placas paralelas, for-mado por duas placas paralelas condutoras de área A separadas por uma distância d. O símbolo usado para representar um capa-citor (⊣⊢)

---

### Cálculo da Capacitância

Podemos calcular a capacitância de um capacitor.

$$
\varepsilon_0=8,854\cdot10^{-12}F/m
$$

**I.** supondo que uma carga q foi colocada nas placas.

$$
C=\frac{\varepsilon_0A}{d}
$$

A capacitância de um **capacitor de
placas paralelas** de área A separa-das por uma distância $d$.

**II.** calculando o campo elé-trico $\vec{E}$ produzido por essa carga.

$$
C=2\pi\varepsilon_0\frac{L}{ln(b/a)}
$$

A capacitância de um **capacitor cilíndrico** formado por dois cilin-dros longos coaxiais de compri-mento $L$ e raios a e b.

**III.** calculando a diferença de potencial V entre as placas e.

$$
C=4\pi\varepsilon_0\frac{ab}{b-a}
$$

A capacitância de um **capacitor es-férico** formado por duas cascas es-féricas concêntricas de raios a e b.

**IV.** calculando o valor de $C$ com o auxílio da equação $q=CV$.

$$
C=4\pi\varepsilon_0R
$$

A capacitância de uma **esfera isola-da** de raio $R$.

---

### Capacitor

O valores mais usuais para capacitores utilizamos submúltiplos:

- $\mu$ - **micro** = EXP -6 = x10$^{-6}$
- $n$ - **nano** = EXP -9 = x10$^9$
- $p$ - **pico** = EXP -12 = x10$^{12}$

<u>**Exemplos</u>:** 1500$\mu$F, 100nF, 56pF, etc.

---

### Capacitores em Paralelo

- Quando uma diferença de potencial V é aplicada a vários capacitores ligados em paralelo, a diferença de potencial V é a mesma entre as placas de todos os capa-citores, e a carga total q armazenada nos capacitores é a soma das cargas armaze-nadas individualmente nos ca-pacitores.
- Capacitores ligados em paralelo podem ser substituídos por um capacitor equiva-lente com a mesma carga total q e a mes-ma diferença de potencial V que os capa-citores originais.

![](../imagens/aula-14-04.png)

Para a associação em paralelo basta somar o valor dos capacitores.

$$
C_{EQ}=C_1+C_2...C_N
$$

$$
C_{EQ}=\sum^n_{j=1}Cj
$$

              ($n$ capacitores em paralelo)

![](../imagens/aula-14-05.png)

---

### Capacitores em série

- Quando uma diferença de potencial V é aplicada a vários capacitores ligados em série, a carga q armazenada é a mesma em todos os capacitores, e a soma das diferenças de potencial entre as placas dos capacitores é igual à diferença de potencial aplicada V.

- Capacitores ligados em série podem ser substituídos por um capacitor equivalente com a mesma carga q e a mesma diferença de potencial total V que os capacitores originais.

![](../imagens/aula-14-06.png)

Diferentemente dos resistores, quando se as-sociam capacitores em série as equações são aquelas empregadas para resistores em para-lelo.

$$
C_{EQ}=\frac{1}{\frac{1}{C_1}+\frac{1}{C_2}+...\frac{1}{C_N}}
$$

$$
\frac{1}{C_{EQ}}=\sum^n_{j=1} \frac{1}{Cj}
$$

![](../imagens/aula-14-07.png)

---

## Energia Armazenada em um Campo Elétrico

- Para que um capacitor se carregue, é preciso que um agente externo execute um trabalho.
- O trabalho é executado por uma bateria, à custa de uma reserva de energia química.
- Como esse trabalho é convertido em energia potencial $U$ do capacitor, temos $U=\frac{q^2}{2C}$ (energia potencial).
- Pode ser escrita na forma $U=\frac 1 2 CV^2$.

A energia potencial armazenada em um capacitor carregado está associada ao campo elétrico que existe entre as placas.

---

## Densidade de energia

Em um capacitor de placas paralelas, desprezando o efeito das bordas, o campo elétrico tem o mesmo valor em todos os pontos situados entre as placas. Assim, a densidade de energia $U$, ou seja, a energia potencial por unidade de volume no espaço entre as placas, também é uniforme.
Podemos calcular $U$ dividindo a energia potencial total pelo volume $Ad$ do espaço entre as placas.

$$
u=\frac{U}{Ad}=\frac{CV^2}{2Ad}\rightarrow(C=\varepsilon_0A/d) \rightarrow u=\frac 1 2\varepsilon_0 \left( \frac V d \right)^2 \rightarrow E=-\frac{\Delta V}{\Delta s}
$$

$$
u=\frac 1 2 \varepsilon_0E^2 \quad (densidade \space de \space energia)
$$

---

---

[← Cálculo Integral](13-calculo-integral.md) | [📚 Fenômenos Elétricos, Magnéticos e Oscilatórios](../README.md) | [Resistividade Elétrica →](15-resistividade-eletrica.md)
