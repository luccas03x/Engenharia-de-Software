# Arquitetura e Organização de Sistemas Computarizadores

> 🔐 **Sistemas Computacionais e Segurança** · Aula 2 de 9  
> 📅 26/08/2025 · 👤 Inês Brosso  
> 📎 [Material da aula (PDF)](../materiais/aula-02-arquitetura-e-organizacao-de-sistemas.pdf)

## Apresentação

Este material aborda os sistemas de numeração, com foco no sistema binário. O objetivo é apresentar como converter números entre diferentes bases, além de realizar operações matemáticas com números binários, considerando seus complementos.

---

## Sistema de Numeração

A necessidade de contar surgiu com a evolução do modo de vida humano. Com o desenvolvimento da agricultura, criação de animais e comércio, aprimorar os processos de contagem e registro se tornou fundamental. Isso levou à criação de símbolos e regras que deram origem a diversos sistemas de numeração.

Números são conceitos familiares, como os naturais, inteiros e reais. No dia a dia, usamos o **sistema decimal**, que utiliza dez símbolos (0, 1, 2, 3, 4, 5, 6, 7, 8, 9). Outros sistemas importantes são:

- **Octal**: utiliza oito símbolos (0 a 7).
- **Hexadecimal**: utiliza dezesseis símbolos (0 a 9 e A a F).

Um sistema de numeração representa os números de forma coerente, dando a cada um uma representação única.

---

### Características do Sistema Decimal

O sistema decimal tem as seguintes características:

- **Base 10**: É a base do sistema, usando agrupamentos de dez.
- **Posicional**: O valor de um algarismo depende de sua posição no número.
- **Multiplicativo**: Cada algarismo representa um múltiplo de uma potência da base 10.
- **Aditivo**: O valor total é a soma dos valores individuais de cada símbolo.

![](../imagens/aula-02-01.png)

**Exemplo de notação polinomial para o número 1234:**

$$
1234 = 1 \times 10^3 + 2 \times 10^2 + 3 \times 10^1 + 4 \times 10^0 \\ 1234 = 1\times1000 + 2 \times 100+3\times10+4\times1
$$

---

### Sistema de Numeração Binário

Computadores processam dados transformando-os em sinais elétricos. Cada sinal elétrico é um **Bit** (Binary digit), ou dígito binário. O sistema binário, ou de **base 2**, é um sistema posicional que usa apenas dois símbolos: zero (0) e um (1). Os computadores usam este sistema porque funcionam com dois níveis de tensão.

(Há uma imagem que ilustra a diferença entre os sistemas decimal e binário, mostrando as mãos abertas para o sistema decimal e lâmpadas acesas e apagadas para o sistema binário.)

Computadores usam blocos de bits de tamanho fixo, chamados **palavras** (*words*).

---

### Bit e Byte

- 8 (oito) **bits** compõem um **byte**, uma unidade completa de informação.
- Os **bits** são geralmente usados como medida de velocidade na transmissão de dados, enquanto os **bytes** são normalmente associados à capacidade de armazenamento de dados (um disco rígido com memória de 500 gigabytes).

![](../imagens/aula-02-02.png)

- Se um computador é de **64** bits, isso significa que ele consegue processar **64** unidades de informação ao mesmo tempo e, portanto, e mais rápido que um de **32** bits.

$$
8 \rightarrow 16 \rightarrow 32 \rightarrow 64 \rightarrow 128 \rightarrow 
256
$$

- Num sistema binário usam-se só dois dígitos (o 0 e o 1) para representar qualquer número.
- Comparado com o sistema de base decimal, a relação e a seguinte:

| Decimal | Binário |
| --- | --- |
| 1 | 0001 |
| 2 | 0010 |
| 3 | 0011 |
| 4 | 0100 |
| 5 | 0101 |
| 6 | 0110 |
| 7 | 0111 |
| 8 | 1000 |
| 9 | 1001 |
| 10 | 1010 |
- Os **bits** não servem apenas para representar números, mas para qualquer coisa que precise ser informada a um computador.
- Podem representar uma **letra** ou uma **vírgula**, até a cor que iremos usar.
- Cada uma dessas informações é transformada em um **código binário** e interpretada pelo sistema
- Tal qual no sistema **numérico decimal**, cada posição de “bit” (dígito) de um número binário tem
um peso particular, o qual determina a **magnitude** daquele número.
- O peso de cada posição é determinado por alguma **potência** da base do sistema numérico.
- Para calcular o valor total do número, considere os “**bits**” específicos e os pesos de suas posições.

---

## Conversões

A **notação polinomial** é a base para conversões entre qualquer base numérica.

### Binário para Decimal

Para converter um número binário para decimal, multiplique cada bit pelo seu peso posicional (potência de 2) e some os resultados.

**Exemplo:** Converter $(1111011)_2$ para decimal.

$$
(1111011)_2 \\= (1 \times 2^6) + (1 \times 2^5) + (1 \times 2^4) + (1 \times 2^3) + (0 \times 2^2) + (1 \times 2^1) + (1 \times 2^0) \\= (1 \times 64) + (1 \times 32) + (1 \times 16) + (1 \times 8) + (0 \times 4) + (1 \times 2) + (1 \times 1) \\= 64 + 32 + 16 + 8 + 0 + 2 + 1 = (123)_{10}
$$

---

### Octal para Decimal

Para converter um número octal para decimal, use a notação polinomial com a base 8.

**Exemplo:** Converter $(2322)_8$ para decimal.

$$
(2322)_8 \\= (2 \times 8^3) + (3 \times 8^2) + (2 \times 8^1) + (2 \times 8^0) \\= (2 \times 512) + (3 \times 64) + (2 \times 8) + (2 \times 1) \\= 1024 + 192 + 16 + 2 = (1234)_{10}
$$

---

### Hexadecimal para Decimal

Para converter um número hexadecimal para decimal, use a notação polinomial com a base 16.

- **A=10, B=11, C=12, D=13, E=14, F=15**

**Exemplo:** Converter $(4D2)_{16}$ para decimal.

$$
(4D2)_{16} \\= (4 \times 16^2) + (13 \times 16^1) + (2 \times 16^0) \\= (4 \times 256) + (13 \times 16) + (2 \times 1) \\= 1024 + 208 + 2 = (1234)_{10}
$$

---

### Decimal para Binário

- Para converter um número para binário basta dividir sucessivamente pelo valor da base (Ex. 2, 8 ou 16).
- Se for binário divide por 2, se for octal por 8, se for hexa por 16.
- Os quocientes que vão sendo obtidos, até que o quociente de uma das divisões seja 0.

![](../imagens/aula-02-03.png)

- Para converter um número decimal para binário basta dividir sucessivamente por 2  e os quocientes que vão sendo obtidos, até que o quociente de uma das divisões seja 0. Vamos converter o número 10 para binário.

![](../imagens/aula-02-04.png)

- O resultado e a sequência de baixo para cima de todos os restos obtidos $(10)_{10}= 01010 = (1010)_2$

---

### Representação de Caracteres

Além de números, os bits podem representar caracteres (letras, pontuações, etc.). A maioria da indústria de computadores usa a **Tabela ASCII** (American Standard Code for Information Interchange), onde cada caractere é representado por um código de 8 bits (um byte).

**Tabela de caracteres e seus códigos:**

![](../imagens/aula-02-05.png)

**Exemplo:** O nome "João" em binário, usando a tabela ASCII:

- J = 0100 1010
- o = 0110 1111
- a com til = 1000 0100
- o = 0110 1111

---

## Operações com Números Binários

As operações matemáticas com números binários seguem as mesmas regras das operações com números decimais.

### Adição Binária

**Regras básicas:**

- $0+0=0$
- $0+1=1$
- $1+0=1$
- $1+1=10$ *(vai 1)*
- $1+1+1=11$ *(vai 1)*

**Exemplo:**

$101_2 + 011_2 = 1000_2 \quad (5_{10} + 3_{10} = 8_{10})$

$$
\begin{array}{r}
\phantom{1} \quad \, 1 \\
\;\;\;101_2 \\
+ \;011_2 \\
\hline
1000_2 \\
\end{array}

$$

---

### Multiplicação Binária

O método é o mesmo da multiplicação decimal, usando deslocamentos e adições.

**Regras básicas:**

- $0×0=0$
- $0×1=0$
- $1×0=0$
- $1×1=1$

**Exemplo:**

$101_2 \times 011_2 = 1111_2 \quad (5_{10} \times 3_{10} = 15_{10})$

$$
\begin{array}{r}
\;\;\;101_2 \\
\times \;011_2 \\
\hline
\;\;\;\;101 \\
\;\;\;101 \\
+000 \\
\hline
01111_2 \\
\end{array}

$$

---

### Subtração Binária

**Regras básicas:**

- $0−0=0$
- $0−1=1$ *(com empréstimo)*
- $1−0=1$
- $1−1=0$

**Exemplo:**

$101_2 - 011_2 = 010_2 \quad (5_{10} - 3_{10} = 2_{10})$

$$
\begin{array}{r}
\;\;\;101_2 \\
- \;011_2 \\
\hline
010_2 \\
\end{array}

$$

---

### Divisão Binária

O método é o mesmo da divisão decimal, usando deslocamentos e subtrações.

**Exemplo:** $101010_2 \div 110_2 = 111_2 \quad (42_{10} \div 6_{10} = 7_{10})$

$$
\begin{array}{r|l}
101010_2 & 110_2 \\
-110 & \downarrow \\
\hline
1001 & \\
-110 & \downarrow \\
\hline
0110 & \\
-110 & \\
\hline
000 & \\
\end{array}

$$

O quociente é $111_2$.

---

## Representação de Números com Sinal

### Sistema Sinal-Magnitude

O bit mais à esquerda (bit de sinal) indica se o número é positivo (0) ou negativo (1). Os bits restantes representam a magnitude.

![](../imagens/aula-02-06.png)

**Exemplo (4 bits):**

- 0101 corresponde a 5.
- 1101 corresponde a -5.

---

### Complemento de 1

O bit mais à esquerda também é o sinal. Se for 1, a magnitude é o complemento dos outros bits (0 vira 1, e 1 vira 0).

**Exemplo:**

- 0101 corresponde a 5.
- 1101 corresponde a -2, porque o complemento de $101_2$ é $010_2$, que é 2 em decimal.

---

### Complemento de 2

Se o bit de sinal for 1, a magnitude é o complemento dos outros bits **mais 1**.

**Exemplo:**

- 0101 corresponde a 5.
- 1101 corresponde a -3, porque o complemento de $101_2$ é $010_2$, e adicionando 1, temos $011_2$, que é 3 em decimal.

![](../imagens/aula-02-07.png)

---

### Adição Binária com Complemento de 2

A adição pode ser feita diretamente, ignorando o "vai um" (carry out) do último bit.

**Exemplo:** $5_{10} + (-7){10} = -2{10} \space \space \space (\text{usando 4 bits})$

- $5_{10} = 0101_2$
- $-7_{10} = 1001_2 \quad (\text{em complemento de 2})$

O resultado é $1110_2$, que em complemento de 2 corresponde a -2.

---

### Subtração em Complemento de 2

Subtrações podem ser expressas como adições: A−B=A+(−B).

**Exemplo:** $5_{10} - 3_{10} = 2_{10} \space \space \space (\text{usando 4 bits})$

- $5_{10} = 0101_2$
- $-3_{10} = 1101_2 \quad (\text{em complemento de 2})$

Ignorando o "vai um", o resultado é $0010_2$, que é 2 em decimal.

---

## Conclusão

Enquanto os humanos usam símbolos complexos para números, um computador só entende "ligado" (1) e "desligado" (0). Embora as operações binárias pareçam complexas para nós, elas são muito mais simples para um computador, que só precisa operar com 0s e 1s.

---

---

[← Tipos de Ameaças Cibernéticas: Como Funcionam, Impactos e Defesas](01-tipos-de-ameacas-ciberneticas-como-funcionam.md) | [📚 Sistemas Computacionais e Segurança](../README.md) | [Sistemas Computacionais e Conectividade Portas Lógicas →](03-sistemas-computacionais-e-conectividade-portas.md)
