# Medidas de Proporção e Dispersão I

> 📊 **Análise de Dados e Big Data** · Aula 3 de 7  
> 📅 10/03/2025 · 👤 Ronaldo Willian  
> 📎 [Material da aula (PDF)](../materiais/aula-03-medidas-de-proporcao-e-dispersao-i.pdf)

## Medidas Associadas: A Variáveis Quantitativas

Os métodos estatísticos envolvem a análise e a interpretação de números tais como: renda anual, vendas mensais, números de peças defeituosas, etc. Tais números são denominados dados. 

Para interpretar os dados corretamente, em geral é preciso primeiro organizar e sumarizar os números, ou seja, um conjunto de números pode reduzir-se a uma ou a algumas medidas numéricas que resumem todo o conjunto.

Geralmente empregam-se as seguintes medidas:

- Medidas de posição (tendência central) = média aritmética simples e ponderada, mediana e moda.
- Medidas de dispersão (dispersão de números) = intervalo, desvio médio, variância e desvio padrão.

---

### Medidas de Posição (Tendência Central)

1. Média Aritmética Simples.
2. Mediana.
3. Moda.

- Dados Brutos ou Rol.
- Variável Discreta.
- Variável Contínua.

---

## Média Aritmética

### Dados Brutos ou Rol

Calcula-se a média aritmética determinando-se a soma das observações dividida pelo número delas. Assim a média aritmética de 3, 4, 7, 8 e 8 é:

$$
\bar{X} = \frac{3 + 4 + 7 + 8 + 8}{5} = \frac{30}{5} = 6 \quad \text{ou seja:} \quad \bar{X} = \frac{\sum_{i=1}^{n} X_i}{n}
$$

$$
\text{Onde,} \quad \sum_{i=1}^{n} X_i = x_1 + x_2 + x_3 + \dots + x_n
$$

- $n$ = no de elementos na amostra;
- $N$ = para no de elementos da população.

O cálculo de $\bar{X}$ é o mesmo tanto para dados amostrais como para população.

---

### Variável Discreta

Se os dados estão apresentados na forma de uma variável discreta, utilizaremos a média aritmética ponderada, considerando as frequências simples $f_i$ como sendo as ponderações dos elementos $x_i$ correspondentes. Pode-se usar a fórmula da média ponderada para determinar a média de uma distribuição de frequência. Os pesos são substituídos pelas frequências ($f_i$) das classes e a fórmula fica:

$$
\bar{x}=\frac{\sum f_i x_i}{\sum f_i}
$$

Onde:

- $f_i$ é a frequência da i-ésima classe
- $\sum f_i=n$ é o número de observações

**Exemplo:** Determinar a média dos seguintes dados:

| N° de Acidentes ($x_i$) | 0 | 5 | 10 | 15 | 20 | 25 | 30 |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frequência ($f_i$) | 2 | 4 | 5 | 10 | 2 | 1 | 1 | $\sum f_i$  = 25 |
| $f_i \space x_i$ | 0 | 20 | 50 | 150 | 40 | 25 | 30 | $\sum f_i x_i$ = 315 |

**Solução:**

$$
\bar{x}=\frac{\sum f_i x_i}{\sum f_i}= \frac{315}{25}=12,6
$$

---

### Variável Contínua

Se os dados estão apresentados na forma de uma variável contínua, utilizaremos a média aritmética ponderada, considerando as frequências simples das classes como sendo as ponderações dos pon-tos médios destas classes.

**Exemplo:** Determinar a média dos seguintes dados:

| Classe ($\bar{x}$) | Ponto Médio da Classe ($x_i$) | Frequência ($f_i$) | $f_i \space x_i$ |
| --- | --- | --- | --- |
| 0 |— 10 | 5 | 2 | 10 |
| 10 |— 20 | 15 | 1 | 15 |
| 20 |— 30 | 25 | 5 | 125 |
| 30 |— 40 | 35 | 8 | 280 |
| 40 |— 50 | 45 | 4 | 180 |
|  |  | $n$ = 20 |  |

**Solução:**

$$
\bar{x}=\frac{\sum f_i x_i}{\sum f_i}= \frac {610}{20}-30,5
$$

---

## Mediana

### Dados Brutos ou Rol

Colocados os dados brutos em Rol, a mediana é o elemento que ocupa a posição central.

Assim, se 5 observações de uma variável forem   8, 7, 4, 8 e 3, a Md = 7.

1. **Se $n$ é ímpar** – O Rol admite um termo central que ocupa a posição:
    
    $$
    Md=\frac{n+1}{2}=\frac 6 2= \text{3ª posição}
    $$
    
2. **Se $n$ é par** – a mediana Md será a média aritmética das duas observações centrais. Posição:
    
    $$
    Md=\frac{7+8}{2}=\frac{15}{2}=7,5
    $$
    

O processo para determinar a mediana é o seguinte:

1. Ordenar os valores (Rol);
2. Verificar se há um número ímpar ou par de observações;
3. Para um número ímpar de observações, a mediana é o valor do meio. Para um número par de observações, a mediana é a média das duas observações do meio.

**Exemplos:**

| Número de observações par | $Md=\frac{3+3}{2}=3$ | Número de observações ímpar | Md = valor central |
| --- | --- | --- | --- |
| 2, 3, 3, 4 | 3 | 1, 2, 3, 5, 6, 7, 7 | 5 |

---

### Variável Discreta

Se os dados estão apresentados na forma de variável discreta, eles já estão naturalmente ordena-dos. Assim, basta verificar se o número de elementos da série é ímpar ou par.

- $n$ (número de elementos da amostra).
- $n$ **= ímpar** → a mediana será o elemento central, de ordem $\frac{n+1}{2}$.
- $n$ **= par** → a mediana será a média entre os elementos centrais de ordem $\frac n 2 \space e \space \frac n 2 +1$.

**Exemplo 01 -** Dada a distribuição:

| $x_i$ | $f_i$ | $F_i$ |
| --- | --- | --- |
| 1 | 1 | 1 |
| 2 | 3 | 4 |
| 3 | 5 | 9 (6º elem.) |
| 4 | 2 | 11 |

 $n$ = 11 é ímpar,  $Md=\frac{n+1}{2}=\frac{11+1}{2}=6$ portanto o 6º elemento da distribuição.

Por meio da frequência acumulada sabemos que o sexto elemento corresponde a $x_i$ igual a 3 portanto, $Md$ = 3.

**Exemplo 02 -** Dada a distribuição:

| $x_i$ | $f_i$ | $F_i$ |
| --- | --- | --- |
| 82 | 5 | 5 |
| 85 | 10 | 15 |
| **87** | **15** | **30 (21º e 22º)** |
| 89 | 8 | 38 |
| 90 | 4 | 42 |

 $n$ = 42 é par, $Md$ será a média entre os elementos de ordem:

$$
\frac{n}{2}\space e \space{\frac{n}{2} + 1} \Rightarrow \frac{42}{2} = 21º \space e{\frac{42}{2} + 1} = 22º
$$

Observando a tabelas notamos que os elementos que ocupam a 21ª e 22ª posições correspondem a 87. Logo: $\frac{87+87}{2}=87\space(mediana)$.

---

### Variável Contínua

Procedimento:

1. Calcule a ordem , como a variável é contínua, não se preocupe se $n$ é par ou ímpar.
2. Pela $F_i$ identifique a classe que contém a mediana (classe da $Md$).
3. Utilize a fórmula:

$$
Md = l_{Md} + \frac{\frac{n}{2} - F_{ant}}{f_{Md}}  h
$$

Onde:

- $l_{Md}$ – limite inferior da classe $Md$ (mediana).
- $n$ – número de elementos.
- $F_{ant}$ – frequência acumulada da classe anterior à classe Md.
- $h$ – amplitude da classe $Md$.
- $f_{Md}$ – frequência da classe $Md$.

**Exemplo:**

| Classe | Frequência $f_i$ | F. Acumulada $F_i$ |
| --- | --- | --- |
| 35 |— 45 | 5 | 5 |
| 45 |— 55 | 12 | 17 |
| 55 |— 65 | 18 | 35 (classe Md) |
| 65 |— 75 | 14 | 49 |
| 75 |— 85 | 6 | 55 |
| 85 |— 95 | 3 | 58 |
|  | n = 58 |  |

1. Calcule $\frac n 2$ como $n$ = 58, temos $\frac{58}{2}=29°$.
2. Identifique a classe Md pela $F_i$. Neste caso, a classe é a 3ª.
3. Aplique a fórmula

$$
Md = l_{Md} + \frac{\frac{n}{2} - F_{ant}}{f_{Md}}  h
$$

Onde:

- $l_{Md}$ – limite inferior da classe $Md$ = 55.
- $n$ – número de elementos = 58.
- $F_{ant}$ – frequência acumulada da classe anterior à classe Md, = 17.
- $h$ – amplitude da classe Md = 10.
- $f_{Md}$ – frequência da classe Md = 18.

$$
Md = 55 + \frac{\frac{58}{2} - 17}{18}  10=61,57
$$

---

## Moda

### Dados Brutos ou Rol

- É o valor que ocorre com maior frequência num conjunto.
- Sejam os dados 10, 10, 8, 6, 10.
- O valor mais frequente, a moda, é o 10.

---

### Variável Discreta

É o valor mais frequente da distribuição. Para distribuições simples (sem agrupamento em classes), a identificação da Moda é facilitada pela simples observação do elemento que apresenta maior frequência.

Assim:

| $x_i$ | 243 | 245 | 248 | 251 | 307 |
| --- | --- | --- | --- | --- | --- |
| $f_i$ | 7 | 17 | 23 | 20 | 8 |

A moda é 248, ou seja, $Mo$ = 248. Esse número aparece mais vezes nesta distribuição.

---

### Variável Contínua

Para determinar a moda de uma variável contínua, podemos optar por diferentes processos (moda de Pearson, moda de King, moda de Czuber). Daremos destaque, aqui para a moda de Czuber.

**Moda de Czuber** 

Czuber levou em consideração, em sua fórmula a frequência simples da classe anterior, a frequência simples da classe posterior , além da frequência simples da classe modal.

$$
Mo = l_{Mo} +  \frac{f_{Mo} - f_{ant}}{2f_{Mo} - \left(f_{ant} + f_{post}\right)}  h
$$

Onde:

- $l_{Mo}$ – limite inferior da classe Modal.
- $f_{Mo}$ – frequência simples da classe Modal.
- $f_{ant}$ – frequência simples da  classe anterior à classe Modal.
- $f_{post}$ – frequência simples da classe posterior à classe Modal.
- $h$ – amplitude do intervalo classe.

**Exemplo** - Calcule a moda de Czuber para a distribuição:

| Classes | Intervalo de Classe | Frequência $f_i$ |
| --- | --- | --- |
| 1 | 0 |— 10 | 1 |
| 2 | 10 |— 20 | 3 |
| 3 | 20 |— 30 | 6 |
| 4 | 30 |— 40 | 2 |

**Solução:** A classe modal é a terceira classe, a $Mo$ vale:

$$
Mo=20+\frac{6-3}{2\cdot6-(3+2)}\cdot10=24,29
$$

As vezes há dois ou mais pico distintos de frequência nos dados; cabe então falar em termos de distribuição bimodal (duas modas) ou modas múltiplas

Em geral não é necessário o cálculo das três medidas de tendência central. Normalmente basta uma delas para que possamos caracterizar o centro de uma série.

- Quando todos os dados de uma série estatística são iguais, a média, a mediana e a moda coincidirão e, portanto, qualquer uma delas representará bem a série.
- Se uma série apresenta forte concentração de dados em sua área central, devemos optar pela média.
- Se uma série apresenta forte concentração em seu  seu início, a mediana e a moda estarão posicionadas mais no início da série, representando bem a concentração.
- O mesmo ocorre de a série apresentar forte concentração de dados no final.
- Quando a série apresenta um valor cuja frequência é muito superior à frequência dos outros valores, usamos a moda.

---

---

[← Conceitos Fundamentais](02-conceitos-fundamentais.md) | [📚 Análise de Dados e Big Data](../README.md) | [Medidas de Proporção e Dispersão II →](04-medidas-de-proporcao-e-dispersao-ii.md)
