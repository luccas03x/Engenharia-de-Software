# Lei de Kirchhoff

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 9 de 10  
> 📅 07/11/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-09-lei-de-kirchhoff.pdf)

## Lei de Ohm

![](../imagens/aula-09-01.png)

Georg Simon Ohm fez diversos testes para verificar a relação entre tensão, corrente e resistência.

A primeira lei de Ohm é formulada como:

> “A corrente que flui por um resistor é proporcional à ten-são aplicada e inversamente  proporcional ao valor de sua resistência”.
> 

$$
I=\frac VR \quad \rightarrow \quad Primeira \space Lei \space de \space Ohm
$$

---

### Triângulo da Lei de Ohm

![](../imagens/aula-09-02.png)

---

### Lei de Ohm

- A tensão elétrica é a diferença de potencial entre dois pontos. Sua unidade é o volt ($V$) e é representada nas equações e circuitos geralmente pelas letras $U$ e $V$.
- A unidade de corrente elétrica é o ampère ($A$) e é geralmente representada em equações e circuitos pela letra $i$.
- O fator que relaciona a tensão e a corrente em um circuito é a resistência (temperatura constante) e sua unidade é o ohm ($\Omega$).

**Exemplo:**

Supondo um circuito simples composto de uma fonte e uma resistência apenas. A fonte possui uma tensão de 12 $V$ e a resistência o valor de 4,7 K$\Omega$. Qual o valor da corrente que flui no circuito?

$$
I=\frac VR \quad \rightarrow \quad I=\frac{12}{4,7\cdot10^3} \quad \rightarrow \quad I=2,55mA
$$

---

## Leis de Kirchhoff

São usadas para determinar as intensidades de todas as correntes elétricas de um circuito que não pode ser reduzido a um circuito simples.

- **1ª Lei de Kirchhoff - Lei dos nós**
- **2ª Lei de Kirchhoff - Lei das malhas**

---

### Conceitos Iniciais: Nó, ramo e malha

Considere uma rede elétrica constituída de dois geradores ($E_1$, $r_1$) e ($E_2$, $r_2$), de um receptor ($E_3$, $r_3$) e de três resistências elétricas $R_1$, $R_2$ e $R_3$.

![](../imagens/aula-09-03.png)

**Nó ou junção** é um ponto no qual a corrente elétrica se divide. Na figura os pontos B e E são nós.

![](../imagens/aula-09-04.png)

**Ramo -** Os trechos do circuito entre dois nós consecutivos são denominados ramos. Na figura BE, BCDE e BAFE são ramos.

![](../imagens/aula-09-05.png)

**Malha –** Qualquer conjunto de ramos formando um circuito fechado.  Identificando as malhas: **BAFEB.**

![](../imagens/aula-09-06.png)

**Malha –** Qualquer conjunto de ramos formando um circuito fechado. Identificando as malhas: **BCDEB.**

![](../imagens/aula-09-07.png)

**Malha –** Qualquer conjunto de ramos formando um circuito fechado. Identificando as malhas: **BCDEFAB.**

![](../imagens/aula-09-08.png)

---

### 1ª Lei de Kirchhoff ou Lei dos Nós

Em um nó, a soma das intensidades de corrente que chegam é igual a soma das intensidades de corrente que saem.

![](../imagens/aula-09-09.png)

![](../imagens/aula-09-10.png)

No nó B temos que $i_1 + i_2 = i_3$ **(Lei da conservação das cargas)**. Pegando o nó E obtemos a mesma equação.

![](../imagens/aula-09-11.png)

---

### 2ª Lei de Kirchhoff ou Lei das malhas

Percorrendo-se uma malha num certo sentido, partindo-se e chegando-se ao mesmo ponto, a soma algébrica das ddps é nula.

**Regras para os sinais:** Para os resistores a ddp é $\pm \space R.i$, valendo o sinal **+** se o sentido da corrente coincide com o sentido do percurso adotado e o sinal - no caso contrário.

![](../imagens/aula-09-12.png)

Para os geradores (fem) e receptores (fcem) vale o sinal de entrada no sentido do percurso adotado na malha.

![](../imagens/aula-09-13.png)

                              **Adotamos para E: (-) nos geradores e (+) nos receptores**

![](../imagens/aula-09-14.png)

$E_1$, $E_4$ são geradores.

$E_2$, $E_3$ são receptores.

$R$ são resistores.

$$
\sum(U_{geradores}+U_{receptores}+U_{resistores})=0
$$

---

### Aplicando as Leis de Kirchhoff

![](../imagens/aula-09-15.png)

---

---

[← Números Complexos](08-numeros-complexos.md) | [📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md) | [Circuitos Capacitivos →](10-circuitos-capacitivos.md)
