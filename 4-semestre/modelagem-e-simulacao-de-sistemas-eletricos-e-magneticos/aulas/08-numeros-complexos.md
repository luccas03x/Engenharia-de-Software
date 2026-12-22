# Números Complexos

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 8 de 10  
> 📅 24/10/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-08-numeros-complexos.pdf)

## Números Complexos e a história

- Em 1777, Leonhard Euler foi quem representou $\sqrt{-1}$ por $i$ e o chamou de unidade imaginária. Consequen-temente, surgiu um novo tipo de número que pode ser representado por $a + b \in \reals$ e $i$ é a unidade ima-ginária.

- Leonhard Euler usou pela primeira vez a letra $i$ para representar a raiz quadrada de –1.

![ Leonhard Euler (~1707-1783)](../imagens/aula-08-01.png)

 Leonhard Euler (~1707-1783)

![    Carl Friderich Gauss (1777-1855)](../imagens/aula-08-02.png)

    Carl Friderich Gauss (1777-1855)

- Três matemáticos publicaram Domain artigos a respeito da interpretação geométrica de um número complexo: Wessel o fez em 1797, sem muita repercussão; Argand, em 1806, e Gauss, em 1827.

- Em 1801 usou o símbolo $i$, criado por Euler e, após o seu uso amplificou a aceitação deste símbolo, criou a expressão **Número Complexo**.

---

## Números Complexos

- Os números complexos surgiram para sanar uma das maiores dúvidas que atormentavam os matemáticos: Qual o resultado da operação $x² + 1 = 0$ ?
    
    $$
    x^2=-1 \therefore x=\pm \sqrt{1}
    $$
    
- Por isso, foi criado um número especial, que denominamos algebricamente como $i$, que ele-vado ao quadrado resulte em -1, matematicamente:
    
    $$
    i^2=-1\therefore i=\sqrt{-1}
    $$
    
- Esse novo conceito possibilitou a resolução da equação mostrada anteriormente. Desse modo:
    
    $$
    x^2+1=0 \\ x=\sqrt{-1} \\ (como \space i=\sqrt{-1} \\ x=i
    $$
    
- Com a chegada deste novo **conjunto**, os conjuntos numéricos podem ser representados pelo diagrama:
    
    ![](../imagens/aula-08-03.png)
    

---

### Onde usar os números complexos?

Os números complexos deram grandes contribuições para o avanço da Engenharia.

A modelagem de circuitos elétricos, o movimento de líquidos e gases ao redor de obstáculos, o cálculo da força de sustentação da asa de um avião e o estudo da interferência em linhas de transmissão de energia e telefonia são alguns exemplos de aplicações destes números.

---

### Onde podemos usar nas nossas UC’s deste semestre?

Um circuito RLC contém um resistor, um indutor e um capacitor. A medida de resistência de um
circuito RLC é chamada de impedância ($Z$) e é expressa por um número complexo. Num circuito
RLC em série, a impedância equivalente é dada por $Z_{eq}=Z_R+Z_L+Z_C$ . 

Ache $Z_{eq}$ no circuito RLC, em série, abaixo:

![](../imagens/aula-08-04.png)

---

### Forma algébrica

- Números complexos representados na chamada forma algébrica:
    
    $$
    z=a+bi
    $$
    
- Em que $a$ e $b$ são números reais, e $i$ é chamado **unidade imaginária**.
- A unidade imaginária é um número i tal que:
    
    $$
    i=\sqrt{-1}
    $$
    
- Decorrência da definição anterior:
    
    $$
    i^2=-1
    $$
    
- **Coeficiente a:** parte real de z, representada por $Re(z)$.
- **Coeficiente b:** parte imaginária de z, indicada por $Im(z)$.
- Todo número real é complexo e pode ser representado como tal, desde que sua parte ima-ginária $b$ seja igual a zero.
- Se a parte real de um número complexo é **nula**, ele é um **número imaginário**.
- Definição do conjunto dos números complexos:
    
    $$
    C=[z|z=a+bi, \space com \space a, \space b \in\reals \space e \space i^2=-1]
    $$
    
- **Exemplos:**
    - $2 + 4i$ → número complexo
    - $8 - i\sqrt2$ → número complexo
    - $6i$ → número imaginário
    - $4$ → número real
    - $-i$ → número imaginário
    - $i²$ → número real

- **Conjugado de um número complexo:**

$$
z=a+bi \quad\quad\quad \overline{z}=a-bi \\
z=4+3i \quad \rightarrow \quad \overline{z}=4-3i
$$

- **Oposto de um número complexo:**

$$
z=a+bi \quad\quad\quad -z=-a-bi \\ z=4-3i \quad \rightarrow \quad -z=-4-3i
$$

- **Igualdade de números complexos:**
    
    ![](../imagens/aula-08-05.png)
    

---

### Operações com números complexos

- **Adição:**
    
    ![](../imagens/aula-08-06.png)
    

- **Subtração:**
    
    ![](../imagens/aula-08-07.png)
    
- **Propriedades da Soma:**
    - $z+w=w+z$ → **Comutativa**
    - $(z+w)+t=z+(w+t)$ → **Associativa**
    - $z+0=0+z=z$ → **Elemento Neutro**
    - $z+(-z)=0$ → **Elemento Oposto**
    - $\overline{z+w} = \overline{z} + \overline{w}$

- **Multiplicação:** é feita pela aplicação da propriedade distributiva.
    
    ![](../imagens/aula-08-08.png)
    
- **Propriedades da multiplicação:**
    - $z\cdot w=w\cdot z$ → **Comutativa**
    - $(z\cdot w)\cdot t=z\cdot(w\cdot t)$ → **Associativa**
    - $z\cdot(w+t)=z\cdot w + z \cdot t$ → **Elemento Neutro**
    - $z\cdot 1=1\cdot z=z$ → **Elemento Oposto**
    - $\overline{z\cdot w} = \overline{z} \cdot \overline{w}$

- **Divisão:** necessita do conceito de complexo conjugado.
    - O conjugado de $z$, é dado por $\overline{z}=a-bi$
    - O produto de um número complexo por seu conjugado resulta sempre em um número real. Assim, para obter o quociente $\frac wz$ , devemos multiplicar numerador e denominador pelo conjugado de $z$:
        
        $$
        \frac wz=\frac wz\cdot\frac{\overline{z}}{\overline{z}}
        $$
        
        ![](../imagens/aula-08-09.png)
        

---

### Números Complexos

Nas potências de $i$ notam-se regularidades de quatro em quatro no expoente:

$$
i^0=1 \quad\quad\quad i^4=1 \\
i^1=i \quad\quad\quad i^5=i \\ 
i^2=-1 \quad\quad\quad i^6=-1 \\ 
i^3=-i \quad\quad\quad i^7=-i
$$

Na potenciação de $i$, já que há 4 possibilidades de resultado, divide-se o expoente por 4 (lembrar que $i^4=1$) e toma-se o resto da divisão como um valor equivalente para o expoente de $i$.

---

### Representação por um ponto

O número complexo $z = a + bi$ é representado, no plano de *Argand-Gauss*, pelo ponto $P(a, b)$. $P$ é chamado de **imagem** de $z$, e $z$ é denominado afixo do ponto $P$.

![](../imagens/aula-08-10.png)

---

### Forma Polar ou Trigonométrica (PLANO ARGAND–GAUSS)

![](../imagens/aula-08-11.png)

![](../imagens/aula-08-12.png)

![](../imagens/aula-08-13.png)

---

### Forma Polar ou Trigonométrica

![](../imagens/aula-08-14.png)

---

### Operações com números complexos na forma trigonométrica

![](../imagens/aula-08-15.png)

---

---

[← Trigonometria](07-trigonometria.md) | [📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md) | [Lei de Kirchhoff →](09-lei-de-kirchhoff.md)
