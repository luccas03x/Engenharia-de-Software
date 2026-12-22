# Vetores: Produto Escalar e Produto Vetorial

> ⚡ **Fenômenos Elétricos, Magnéticos e Oscilatórios** · Aula 5 de 18  
> 📅 26/08/2024 · 👤 George Yabusaki  
> 📎 [Material da aula (PDF)](../materiais/aula-05-vetores-produto-escalar-e-produto-vetorial.pdf)

### Vetores

Um vetor é representado por um módulo e um ângulo: $\vec{V}\phase{\theta}$.

![](../imagens/aula-05-01.png)

---

### Escalar

É definido como sendo apenas um número, sem indicação de direção ou sentido.

- a = 10.
- b = 35.

---

## Multiplicação de um Vetor por um Escalar

> [!NOTE]
>
>
> Ao se multiplicar um vetor por um escalar, mantêm-se o ân-gulo do vetor e multiplica-se apenas os números.
>
> ---
>
> $$
> \vec{R}=\vec{V}\phase{\theta} \cdot a
> $$

![](../imagens/aula-05-02.png)

![](../imagens/aula-05-03.png)

$$
\vec{R}=\vec{V}\phase{\theta} \cdot a
$$

$$
\vec{V}=12\phase{37°} \\ a=5
$$

$$
\vec{R}=5\cdot12\phase{37º}
\vec{R} \\ \vec{R}=60\phase{37°}
$$

---

> **Na calculadora do aplicativo “*Hiper Scientific Calculator*”:**
> 

$\vec{V}=12\phase{37°} \quad$e $\quad a=5$

- Insira a equação na calculadora:
    
    $\vec{R}=12\phase{37º}\cdot5$
    

![](../imagens/aula-05-04.png)

- Clique em **ENG** para selecionar o modo Coordenadas polar:

![](../imagens/aula-05-05.png)

- Resposta em coordenadas polar:

![](../imagens/aula-05-06.png)

![](../imagens/aula-05-07.png)

---

## Produto Escalar de Vetores

O produto escalar de dois vetores $\vec{A}$ e  $\vec{B}$ é representado por $\vec{A} \cdot \vec{B}$ (a pronúncia é “a **ponto** b”).

$$
\vec{A}\cdot\vec{B}=\mid \vec{A}\mid \cdot \mid \vec{B} \mid \cdot \space cos \space \alpha
$$

$\mid \vec{A}\mid$ e $\mid \vec{B} \mid$ são os módulos dos vetores A e B, ou seja, seus valores sem sinal negativo. $\alpha$ (alfa) é o ângulo entre os vetores A e B.

![](../imagens/aula-05-08.png)

**Aplicação:** Trabalho Realizado por uma Força Elétrica. O trabalho realizado por uma força elétrica $F$ ao longo de um deslocamento $d$ é dado pelo produto escalar:

$$
W=F\cdot d
$$

![](../imagens/aula-05-09.png)

![](../imagens/aula-05-10.png)

$\mid \vec{A}\mid$ e $\mid \vec{B} \mid$  são as magnitudes de 𝐴 e 𝐵, portanto o produto escalar leva em conta o comprimento dos vetores.

No termo cos $\alpha$, sendo $\alpha$ o ângulo entre $\vec{A}$ e $\vec{B}$, nos indica que o produto escalar está associado à direção.

$\alpha = 0°$ indica que os dois vetores apontam na mesma direção.

$cos \space 0°=1$, na equação $\mid \vec{A}\mid \cdot \mid \vec{B} \mid \cdot \space cos \space \alpha$ indica o maior valor possível para o produto escalar.

![](../imagens/aula-05-11.png)

$\alpha=90°$ indica que os dois vetores são perpendiculares. Como $cos \space 90°=0$, na equação $\mid \vec{A}\mid \cdot \mid \vec{B} \mid \cdot \space cos \space \alpha$ o produto escalar será zero.

![](../imagens/aula-05-12.png)

É possível que um **produto escalar seja negativo** se os dois vetores estiverem apontando para direções opostas, o que ocorre **quando 90°<$\alpha$<270°**.

- O produto escalar de dois vetores é um número, não um vetor.
- Isso significa, por exemplo, que não faz sentido perguntar o resultado de $\vec{A}\cdot\vec{B}\cdot\vec{C}$.
- Quando calculamos $\vec{A}\cdot\vec{B}$, obtemos um número, então acabaríamos tentando calcular o produto escalar entre um número e um vetor, mas não é assim que o produto escalar funciona.

$$
\vec{A}\cdot\vec{B}= \mid \vec{A}\mid \cdot \mid \vec{B} \mid \cdot \space cos \space \alpha \\ \vec{A}=10 \\ \vec{B}=15 \\ \alpha=\varphi-\theta=85°-60° \\ \alpha=25° \\ \vec{A}\cdot\vec{B}=10\cdot15\cdot\space cos \space 25° \\ \vec{A}\cdot \vec{B}=135,9 \cong 136
$$

![](../imagens/aula-05-13.png)

O produto escalar pode também ser calculado considerando-se as componentes x e y do vetor:

$$
\vec{A}\cdot\vec{B}=A_x\cdot B_x + A_y \cdot B_y \\ \vec{A}=10\phase{85°}=0,871+9,96i \\ \vec{B}=15\phase{60°}=7,5+13i
$$

$$
\vec{A}\cdot\vec{B}=A_x\cdot B_x + A_y \cdot B_y \\ \vec{A}\cdot\vec{B}=0,871\cdot 7,5+9,96\cdot13 \\ \vec{A}\cdot\vec{B}=6,53+129,48=136
$$

![](../imagens/aula-05-14.png)

---

## Produto Vetorial

- O produto **Vetorial** de dois vetores $\vec{A}$ e $\vec{B}$ (a pronúncia é “A **vetorial** B") é representado por $\vec{A} × \vec{B}$.
- O resultado de um produto vetorial é outro vetor, $\vec{A} × \vec{B} = \vec{C}$.
- Esse novo vetor $\vec{C}$ tem duas propriedades especiais:
    - ele é perpendicular a $\vec{A}$  e $\vec{B}$.
    - o comprimento de $\vec{C}$ é uma medida da distância entre as direções em que $\vec{A}$ e $\vec{B}$ estão apontando, aumentada pela magnitude deles.

$$
\mid\vec{C}\mid=\mid\vec{A}×\vec{B}\mid×\space sen \space \alpha
$$

Há uma interpretação do comprimento de $\vec{c}$ que é especialmente útil. Pense no paralelogramo forma-do por $\vec{a}$ e $\vec{b}$. A base do parale-logramo tem um comprimento $\mid\vec{a}\mid$, e a altu-ra tem um comprimen-to $\mid \vec{b} \mid × \space sen \space \alpha$. Isso significa que a área do para-lelogramo no to-tal é exatamente a magnitude do produto vetorial.

![](../imagens/aula-05-15.png)

Observe que na imagem acima o produto vetorial é perpendicular a $\vec{a}$ e $\vec{b}$, como esperado. Mas há, na realidade, dois vetores que poderiam ser perpendi-culares a $\vec{a}$ e $\vec{b}$ :  $\vec{c}$ e $-\vec{c}$.

Como decidimos qual das duas opções perfeita-mente válidas é o produto vetorial?

Temos uma convenção chamada regra da mão di-reita para resolver essa ambiguidade. Se você le-vantar sua mão direita, apontar seu dedo indica-dor na direção de $\vec{a}$  e apontar seu dedo médio na direção de $\vec{b}$, então seu dedão vai apontar na di-reção de $\vec{a} × \vec{b}$.

![](../imagens/aula-05-16.png)

O Produto Vetorial também pode ser escrito na forma de **determinantes**:

$$
\vec{A}×\vec{B}=\begin{vmatrix}
   A_yB_z - A_zB_y \\
   A_zB_x - A_xB_z \\
   A_xB_y - A_yB_x
\end{vmatrix}
$$

$$
\vec{A}=(A_x,A_y,A_z) \\ \vec{B}=(B_x,B_y,B_z)
$$

<u>**Exemplo</u>:**

$$
(3,0,2) × (-1,4,2) \\ (A_x,A_y,A_z) × (B_x, B_y, B_z) \\ \quad A_x=3 \quad\quad\quad B_x = -1 \\ A_y=0 \quad\quad\quad B_y=4 \\ A_z=2 \quad\quad\quad B_z =2
$$

$$
\vec{A}× \vec{B}= \begin{vmatrix}
   (0 \cdot2)-(2\cdot4) \\
   (2\cdot -1) - (3\cdot 2) \\
   (3\cdot4) - (0\cdot-1)
\end{vmatrix} \\ \vec{A}× \vec{B}=\begin{vmatrix}
   0 & -8 \\
   -2 & -6 \\
    12 & -0
\end{vmatrix} \rightarrow \vec{A}× \vec{B}= \begin{vmatrix}
   -8 \\
   -8 \\
   12
\end{vmatrix}
$$

$$
\vec{C}=(-8,-8,12) \\ \vec{C}=(C_x,C_y,C_z)
$$

---

### Aplicações na Eletricidade e Magnetismo

1. **Campo Magnético Gerado por uma Corrente Elétrica.**
    - A Lei de Biot-Savart utiliza o produto vetorial para calcular o campo magnético gerado
    por um elemento de corrente. O campo magnético é perpendicular tanto à direção da
    corrente quanto à linha que liga o elemento de corrente ao ponto onde o campo é
    calculado.
2. **Força Magnética sobre uma Carga em Movimento.**
    - A força magnética sobre uma carga em movimento em um campo magnético é calculada usando o produto vetorial. A força é perpendicular tanto à velocidade da carga quanto ao campo magnético.
3. **Torque em uma Espira de Corrente.**
    - O torque sobre uma espira de corrente em um campo magnético é calculado como o
    produto vetorial entre o momento de dipolo magnético da espira e o campo magnético.
4. **Força Eletromotriz Induzida.**
    - A força eletromotriz induzida em um condutor movendo-se em um campo magnético
    envolve o produto vetorial entre a velocidade do condutor e o campo magnético.

1. Cálculo do campo magnético ao redor de um fio retilíneo percorrido por corrente.
2. Determinação da força magnética sobre uma partícula carregada em um ciclotron.
3. Análise do torque em um motor elétrico.
4. Cálculo da força eletromotriz induzida em um gerador elétrico.
5. Estudo do efeito Hall em semicondutores.

---

### Produto Escalar e Produto Vetorial na Eletricidade e Magnetismo

- **Similaridades**
    - Ambos são fundamentais para descrever interações eletromagnéticas.
    - Os dois produtos são utilizados para calcular grandezas físicas importantes.
- **Diferenças**
    - O produto escalar é usado principalmente em cálculos de trabalho e energia,
    enquanto o produto vetorial é mais utilizado em cálculos envolvendo campos
    magnéticos e forças magnéticas.
    - O produto escalar resulta em um número, útil para quantidades como
    potência elétrica, enquanto o produto vetorial resulta em um vetor, útil para
    descrever direções de campos e forças.
- **Complementaridade**
    - Em muitos problemas de eletromagnetismo, ambos os produtos são utilizados
    em conjunto para uma descrição completa dos fenômenos.

---

---

[← Polar e Retangular](04-polar-e-retangular.md) | [📚 Fenômenos Elétricos, Magnéticos e Oscilatórios](../README.md) | [Força Magnética →](06-forca-magnetica.md)
