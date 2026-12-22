# Resistividade Elétrica

> ⚡ **Fenômenos Elétricos, Magnéticos e Oscilatórios** · Aula 15 de 18  
> 📅 21/10/2024 · 👤 George Yabusaki  
> 📎 [Material da aula (PDF)](../materiais/aula-15-resistividade-eletrica.pdf)

## Corrente elétrica

A corrente elétrica $i$ em um condutor é definida pela equação:

$$
i=\frac{dq}{dt},
$$

![](../imagens/aula-15-01.png)

- em que $dq$ é a carga (positiva) que passa durante um intervalo de tempo $dt$ por um plano hi-potético que corta o condutor.
- Por convenção, o sentido da corrente elétrica é tomado como o sentido no qual cargas positi-vas se moveriam.
- A unidade de corrente no SI é o ampère ($A$): 1 A = 1 C/s.

---

## Densidade de corrente

A corrente (uma grandeza escalar) está relacionada à densidade de corrente $\vec{J}$ (uma grandeza vetorial) pela equação:

$$
i=\int \vec{J}\cdot d \vec{A},
$$

- em que $d\vec{A}$ é um vetor perpendicular a um elemento de superfície de área $d\vec{A}$ e a integral é calculada ao longo de uma superfície que intercepta o condutor.
- $\vec{J}$ tem o mesmo sentido que a velocidade dos portadores de carga, se estes são positivos, e o sentido oposto, se são negativos.

---

## Velocidade de Deriva dos Portadores de Carga

- Quando um campo elétrico $\vec{E}$ é estabelecido em um condutor, os portadores de carga (consi-derados positivos) adquirem uma **velocidade de deriva** $v_d$ na direção de $\vec{E}$.
- A velocidade $v_d$ está relacionada à densidade de corrente $\vec{J}$ pela equação:

$$
\vec{J}=(ne)\vec{v}_d,
$$

- em que $ne$ é a densidade de carga dos portadores.
    - $n$ = número de átomos por volume.
    - $e$ = 1,6 x 10$^{-19}$ C (carga do elétron).

---

## Resistência de um Condutor

A resistência R de um condutor é definida pela equação:

$$
R=\frac V i \quad (definicão \space de \space R),
$$

- em que $V$ é a diferença de potencial entre as extremidades do condutor e $i$ é a corrente.
- A unidade de resistência do SI é o ohm ($\Omega$): 1 $\Omega$ = 1 $\frac V A$. Equações semelhantes definem a resistividade $\rho$ e a condutividade $\sigma$ de um material.
- Equações semelhantes definem a resistividade $\rho$ e a condutividade $\sigma$ de um material:

$$
p=\frac i \theta= \frac E J \quad (definicao \space de \space \rho \space e \space \sigma)
$$

- em que $E$ é o módulo do campo elétrico aplicado.
- A unidade de resistividade do SI é o ohm-metro ($\Omega$ · $m$).
- A equação acima corresponde à equação vetorial:

$$
\vec{E}=p\vec{J}.
$$

- Quando conhecemos a resistividade de um material, co-mo o cobre, por exemplo, não é difícil calcular a resistên-cia de um fio feito desse material.
- Sejam A a área da seção reta, $L$ o comprimento e $V$ a diferença de potencial entre as extremidades do fio.
- Se as linhas de corrente que representam a densida-de de corrente são uniformes ao longo de toda a seção reta, **o campo elétrico e a densidade de cor-rente são iguais em todos os pontos do fio** e, de acordo com as equações 24.6.5 e 26.2.2, têm os valores.

![A corrente está relacionada à diferença de potencial.](../imagens/aula-15-02.png)

A corrente está relacionada à diferença de potencial.

$$
E=\frac V L
$$

$$
J=\frac i A
$$

- A resistência $R$ de um fio condutor de comprimento $L$ e seção reta uniforme é dada por:

$$
R=p\frac L A,
$$

Em que $A$ é a área da seção reta.

---

## Variação de $\rho$ com a Temperatura

A resistividade $\rho$ da maioria dos materiais varia com a temperatura. Em muitos metais, a relação entre $\rho$ e a temperatura $T$ é dada aproximadamente pela equação.

$$
\rho-\rho_0=\rho_0\alpha(T-T_0),
$$

- $T_0$ é uma temperatura de referência.
- $\rho_0$ é a resistividade na temperatura $T_0$.
- $\alpha$ é o coeficiente de temperatura da resistividade do material.

---

## Lei de Ohm

- Dizemos que um dispositivo (condutor, resistor ou qualquer outro componente de um circuito) obedece à lei de Ohm se a resistência R do dispositivo, definida pela equação $R=\frac V i$ como $\frac V i$ não depende da diferença de potencial aplicada $V$.
- Um material obedece à lei de Ohm se a resistividade $\rho$, definida pela equação $\rho=\frac 1 \sigma= \frac E J$, não depende do módulo e do sentido do campo aplicado $\vec{E}$.

![](../imagens/aula-15-03.png)

> [!NOTE]
>
>
> Um componente obedece à lei de Ohm se a corrente que o atravessa varia linearmente com a diferença de potencial aplicada ao componente para qualquer valor da diferença de potencial.

---

## Resistividade de um Metal

Supondo que os elétrons de condução de um metal estão livres para se mover como as moléculas de um gás, é possível escrever uma expressão para a resistividade de um metal, como:

$$
p=\frac{m}{e^2n\tau},
$$

em que:

- $n$ é o número de elétrons livres por unidade de volume $e$.
- $\tau$ é o tempo médio entre colisões dos elétrons de condução com os átomos do metal.
- Podemos entender por que os metais obedecem à lei de Ohm observando que $\tau$ praticamente não depende da intensidade do campo elétrico aplicado ao metal.

---

## Potência e Dissipação Resistiva

- A potência $P$, ou taxa de transferência de energia, em um componente submetido a uma diferença de potencial $V$ é dada por:

$$
P=iV \quad (taxa \space de \space transferência \space de \space energia \space elétrica)
$$

- No caso de um resistor, a equação acima pode ser escrita na forma:

$$
P=i^2R=\frac{V^2}{R} \quad (dissipacao \space resistiva)
$$

- Nos resistores, a energia potencial elétrica é convertida em energia térmica por meio de colisões entre os portadores de carga e os átomos da rede cristalina.

---

---

[← Capacitores](14-capacitores.md) | [📚 Fenômenos Elétricos, Magnéticos e Oscilatórios](../README.md) | [Campo Magnético →](16-campo-magnetico.md)
