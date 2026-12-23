# Sistemas de Numeração

> 💾 **Sistemas Computacionais** · Aula 6 de 8  
> 📅 10/04/2026 · 👤 Priscila Correa, Edgard Luiz  
> 📎 [Material da aula (PDF)](../materiais/aula-06-sistemas-de-numeracao.pdf)

## **O que é um Sistema de Numeração**

- É um sistema em que os números são representados por **símbolos** (algarismos) de forma consistente.
- Exemplos: decimal, binário, octal, hexadecimal, duodecimal, romano.

### **Notação Posicional x Não Posicional**

- **Posicional:** o valor do símbolo depende da **posição** dele. Ex.: no decimal, o 2 em 200 vale mais que o 2 em 20.
- **Não posicional:** o símbolo tem sempre o mesmo valor, em qualquer posição. Ex.: números romanos.

$$2914{,}193 = 2 \cdot 10^3 + 9 \cdot 10^2 + 1 \cdot 10^1 + 4 \cdot 10^0 + 1 \cdot 10^{-1} + 9 \cdot 10^{-2} + 3 \cdot 10^{-3}$$

---

## **As Bases Mais Usadas**

| Sistema | Base | Algarismos |
| --- | --- | --- |
| **Binário** | 2 | 0, 1 |
| **Octal** | 8 | 0 a 7 |
| **Decimal** | 10 | 0 a 9 |
| **Hexadecimal** | 16 | 0 a 9, **A**(10), **B**(11), **C**(12), **D**(13), **E**(14), **F**(15) |

- O computador trabalha em **binário**, porque só tem dois estados (ligado e desligado).
- O **octal** e o **hexadecimal** são usados para escrever números binários grandes de um jeito mais curto.
- No binário, o bit da esquerda é o **MSB** (*most significant bit*) e o da direita é o **LSB** (*least significant bit*).

> [!NOTE]
> **Fórmula geral:** em uma base $b$, um número $d_{n-1} \dots d_1 d_0$ vale
> $$\sum_{i=0}^{n-1} d_i \cdot b^i$$
> E o maior número que cabe em $n$ dígitos é $b^n - 1$. Ex.: com 4 bits, o maior número é $2^4 - 1 = 15 = (1111)_2$.

### **Tabela de Equivalência**

| Binário | Octal | Decimal | Hexa |
| --- | --- | --- | --- |
| 0000 | 0 | 0 | 0 |
| 0001 | 1 | 1 | 1 |
| 0010 | 2 | 2 | 2 |
| 0011 | 3 | 3 | 3 |
| 0100 | 4 | 4 | 4 |
| 0101 | 5 | 5 | 5 |
| 0110 | 6 | 6 | 6 |
| 0111 | 7 | 7 | 7 |
| 1000 | 10 | 8 | 8 |
| 1001 | 11 | 9 | 9 |
| 1010 | 12 | 10 | A |
| 1011 | 13 | 11 | B |
| 1100 | 14 | 12 | C |
| 1101 | 15 | 13 | D |
| 1110 | 16 | 14 | E |
| 1111 | 17 | 15 | F |

---

## **Qualquer Base → Decimal**

Multiplica cada dígito pela potência da base correspondente à sua posição e soma tudo.

- **Binário:** $(110110)_2 = 1 \cdot 2^5 + 1 \cdot 2^4 + 0 \cdot 2^3 + 1 \cdot 2^2 + 1 \cdot 2^1 + 0 \cdot 2^0 = 32 + 16 + 4 + 2 = (54)_{10}$
- **Octal:** $(227)_8 = 2 \cdot 64 + 2 \cdot 8 + 7 = (151)_{10}$
- **Hexadecimal:** $(227)_{16} = 2 \cdot 256 + 2 \cdot 16 + 7 = (551)_{10}$

### **Exercícios: Binário → Decimal**

| Binário | Decimal |
| --- | --- |
| $(11010001)_2$ | $209$ |
| $(11001)_2$ | $25$ |
| $(11110001)_2$ | $241$ |
| $(110110)_2$ | $54$ |
| $(1010110)_2$ | $86$ |

---

## **Decimal → Qualquer Base**

Divide o número pela base **sucessivamente** até o quociente dar zero. O resultado são os **restos lidos de baixo para cima**.

**Exemplo:** $(44)_{10}$ para binário

| Divisão | Quociente | Resto |
| --- | --- | --- |
| 44 ÷ 2 | 22 | **0** |
| 22 ÷ 2 | 11 | **0** |
| 11 ÷ 2 | 5 | **1** |
| 5 ÷ 2 | 2 | **1** |
| 2 ÷ 2 | 1 | **0** |
| 1 ÷ 2 | 0 | **1** |

Lendo os restos de baixo para cima: $(44)_{10} = (101100)_2$

**Exemplo:** $(222)_{10}$ para hexadecimal

- 222 ÷ 16 = 13, resto **14 (E)**
- 13 ÷ 16 = 0, resto **13 (D)**
- Resultado: $(222)_{10} = (DE)_{16}$

---

## **Binário ↔ Octal e Hexadecimal**

Como $8 = 2^3$ e $16 = 2^4$, dá para converter direto, sem passar pelo decimal:

- **Octal:** cada dígito octal vira um grupo de **3 bits**.
- **Hexadecimal:** cada dígito hexa vira um grupo de **4 bits**.

| Conversão | Como fazer | Exemplo |
| --- | --- | --- |
| Binário → Octal | Agrupa de 3 em 3, **da direita para a esquerda** | $(101\,100)_2 = (54)_8$ |
| Binário → Hexa | Agrupa de 4 em 4, **da direita para a esquerda** | $(1101\,1110)_2 = (DE)_{16}$ |
| Octal → Binário | Cada dígito vira 3 bits | $(54)_8 = (101\,100)_2$ |
| Hexa → Binário | Cada dígito vira 4 bits | $(3F)_{16} = (0011\,1111)_2$ |

> [!NOTE]
> **Dica:** se o último grupo ficar incompleto, é só completar com **zeros à esquerda**. Ex.: $(1011)_2$ em octal vira $001\,011 = (13)_8$.

---

[← Lista de Exercícios: Hardware](05-lista-de-exercicios-hardware.md) | [📚 Sistemas Computacionais](../README.md) | [Árvores de Decisão →](07-arvores-de-decisao.md)
