# Medidas de Proporção e Dispersão II

> 📊 **Análise de Dados e Big Data** · Aula 4 de 7  
> 📅 17/03/2025 · 👤 Ronaldo Willian  
> 📎 [Material da aula (PDF)](../materiais/aula-04-medidas-de-proporcao-e-dispersao-ii.pdf)

## Introdução

- Uma breve reflexão sobre as medidas de tendência central permite nos concluir que elas não são suficientes para caracterizar totalmente uma sequência numérica. Se observarmos as se-quências:
    - X: 10, 1, 18, 20, 35, 3, 7, 13, 13, 10.
    - Y: 12, 11, 13, 20, 10, 14, 10, 14, 13, 13.
    - Z: 13, 13, 13, 13, 13, 13, 13, 13, 13, 13.
    - concluiremos que todas possuem a mesma média 13.
- No entanto, são sequências completamente distintas do ponto de vista da variabilidade de dados.
- Na sequência Z não há variabilidade de dados.
- A média 13 representa bem qualquer valor da série.
- Na sequência Y, a média 13 representa bem a série, mas existem elementos da série levemente diferenciados da média 13.
- Na sequência X existem muitos elementos bastante diferenciados da média 13.
- Concluímos que a média 13 representa otimamente a sequência Z, representa bem a sequência Y; mas não representa bem a sequência X.
- O nosso objetivo é construir medidas que avaliem a representatividade da média. Para isto usaremos as medidas de dispersão. Observe que na sequência Z os dados estão totalmente concentra-dos sobre a média 13. Não há dispersão de dados.
- Na sequência Y há forte concentração dos dados sobre a média 13, mas há fraca dispersão de dados.
- Já na série X há fraca concentração de dados em torno da média 13 e forte dispersão de dados em relação à média 13.
- As principais **Medidas de Dispersão Absolutas** são:
    - Amplitude total.
    - Variância.
    - Desvio padrão.

---

## Amplitude Total

É a diferença entre o maior e o menor valor da sequência.

### Dados Brutos ou Rol

- Basta identificar o maior e o menor valor da sequência e efetuar a diferença entre estes valores.
- **Exemplo:** Determine a amplitude total da sequência X: 11, 1 2, 9, 10, 10, 15.
- **Solução:** O maior valor desta sequência é 15 e o menor valor é 9. Portanto, a amplitude total da sequência é A = 15 – 9 = 6 unidades.

---

### Variável Discreta

Como os valores já se apresentam ordenados, a amplitude total é a diferença entre o último e o primeiro elemento da série.

**Exemplo:** Determine a amplitude total da série.

| $x_i$ | 2 | 3 | 5 | 7 |
| --- | --- | --- | --- | --- |
| $f_i$ | 1 | 6 | 10 | 3 |

**Solução:** O maior valor da série é 7 e o menor valor da série é 2. Portanto, a amplitude total da série é A = 7 – 2 = 5 unidades.

---

### Variável Contínua

Nesta situação, por desconhecer o maior e o menor valor da série, devemos fazer um cálculo apro-ximado da amplitude total da série.

Consideraremos como maior valor da série o ponto médio da ultima classe e como menor valor da série o ponto médio da primeira classe. A amplitude total é a diferença entre estes valores.

**COMENTÁRIO:** Apesar da facilidade de obtenção da amplitude total, esta medi-da apresenta a in-conveniência de de-pender apenas de dois valores da série. É possível modificar completamente a
dispersão ou a concentração dos ele-mentos em torno da média, sem alterar a amplitude total da série. É uma medi-da que tem pouca sensibilidade estatís-tica.

| Classe | Salários US$ | N° de Vendedores |
| --- | --- | --- |
| 1 | 70 |— 120 | 8 |
| 2 | 120 |— 170 | 28 |
| 3 | 170 |— 220 | 54 |
| 4 | 220 |— 270 | 32 |
| 5 | 270 |— 320 | 12 |
| 6 | 320 |— 370 | 6 |
- Amplitude  = 345 – 95 = 250

---

## Variância e Desvio Padrão

As diferenças distâncias $x_i-\bar{x}$ Para que as diferenças devem ser interpretadas como distâncias.

Para que as diferenças $x_i-\bar{x}$ devem ser interpretadas como se tornem sempre positivas ou nulas podemos considerar o quadrado destas diferenças, isto é: $(x_i-\bar{x})^2$.

> [!NOTE]
>
>
> **Variância de uma população**
>
> ---
>
> $$
> \sigma^2(x) = \frac{\sum (x_i - \bar{x})^2}{n}
> $$

> [!NOTE]
>
>
> **Variância de uma amostra**
>
> ---
>
> $$
> s^2(x) = \frac{\sum (x_i - \bar{x})^2}{n-1}
> $$

Portanto, Variância é uma média aritmética calculada a partir dos quadrados dos desvios obtidos entre os elementos da série e a sua média.

O desvio Padrão é a raiz quadrada positiva da Variância. 

Em particular, para estas medidas levaremos em consideração o fato de a sequência de dados representar toda uma população ou apenas uma amostra de uma população.

**Notações:**

- Quando a sequência de dados representa uma População a variância será denotada por $\sigma^2(x)$ e o desvio padrão correspondente por $\sigma(x)$.
- Quando a sequência de dados representa uma amostra a variância será denotada por $s^2(x)$ e o desvio padrão correspondente por $s(x)$.

---

### Dados Brutos ou Rol

 **a)**  Se a sequência representa uma População, a Variância é calculada pela fórmula:

$$
\sigma^2(x) = \frac{\sum (x_i - \bar{x})^2}{n}
$$

**Exemplo:** Calcule a Variância e o desvio Padrão da sequência: X: 4, 5, 8, 5.

A sequência contém n = 4 elementos e tem por média:

$$
\bar{x}=\frac{\sum x_i}{n}=\frac{4+5+8+5}{4}=5,5
$$

Os quadrados das diferenças $(x_i-\bar{x})^2$ valem:

- (4 – 5,5)2 = 2,25
- (5 – 5,5)2 = 0,25
- (8 – 5,5)2 = 6,25
- (5 – 5,5)2 = 0,25

Somando-se estes valores obtém-se: $\sum(x_i-\bar{x})^2=9$.

Substituindo esses valores na fórmula da variância, teremos:

$$
\sigma^2(x) = \frac{\sum (x_i - \bar{x})^2}{n}=\frac 9 4=2,25
$$

Como o Desvio Padrão é a raiz quadrada positiva da variância, $\sigma(x)=\sqrt{\sigma^2(x)}=\sqrt{2,25}=1,5$unidades.

 **b)**  Se a sequência anterior representasse apenas uma Amostra, a variância seria denotada por $s^2(x)$ e o desvio padrão por $s(x)$.

$$
s^2(x) = \frac{\sum (x_i - \bar{x})^2}{n - 1} \quad \text{e} \quad s(x) = \sqrt{s^2(x)}
$$

 Note que a única diferença está no denominador, assim:

$$
s^2(x) = \frac{\sum (x_i - \bar{x})^2}{n - 1} = \frac{9}{3} = 3 \quad \text{e o desvio padrão} \quad s(x) = \sqrt{s^2(x)} = \sqrt{3} = 1{,}73
$$

---

### Variável Discreta

- Para uma população:
    
    $$
    \sigma^2(x) = \frac{\sum (x_i - \bar{x})^2 f_i}{\sum f_i} \quad \text{e o desvio padrão é:} \quad \sigma(x) = \sqrt{\sigma^2(x)}
    $$
    
    $$
    \text{Onde:} \quad \sum f_i=n
    $$
    
- Para uma Amostra:
    
    $$
    s^2(x) = \frac{\sum (x_i - \bar{x})^2 f_i}{\sum f_i - 1} \quad \text{e o desvio padrão é:} \quad s(x) = \sqrt{s^2(x)}
    $$
    

**Exemplo:** Calcule a variância da série ao lado, representativa de uma população.

| $x_i$ | $f_i$ | $x_i \space f_i$ | $(x_i-\bar{x})^2f_i$ |
| --- | --- | --- | --- |
| 2 | 3 | 6 | 8,1675 |
| 3 | 5 | 15 | 2,1125 |
| 4 | 8 | 32 | 0,9800 |
| 5 | 4 | 20 | 7,2900 |
|  | $\sum f_i=20$ | $\sum x_i f_i=73$ | $\sum(x_i-\bar{x})^2f_i=18,55$ |

| $x_i$ | $F_i$ |
| --- | --- |
| 2 | 3 |
| 3 | 5 |
| 4 | 8 |
| 5 | 4 |

- A média é:
    
    $$
    \bar{x} = \frac{\sum x_i f_i}{\sum f_i} = \frac{73}{20} = 3{,}65
    $$
    

- A variância é:
    
    $$
    \sigma^2(x) = \frac{\sum (x_i - \bar{x})^2 f_i}{\sum f_i} = \frac{18{,}55}{20} = 0{,}9275
    $$
    
- O desvio padrão é:
    
    $$
    \sigma(x) = \sqrt{\sigma^2(x)} = \sqrt{0{,}9275} = 0{,}963
    $$
    

---

### Variável Contínua

Por desconhecermos os particulares valores de xi da série, substituiremos nas fórmulas anteriores estes valores pelos pontos médios de classe.

**Exemplo:** Calcule a variância da série ao lado, representativa de uma população.

| Classe | Int. Classe | $x_i$ | $f_i$ | $x_i \space f_i$ | $(x_i-\bar{x})^2f_i$ |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 |— 4 | 2 | 1 | 2 | 40,96 |
| 2 | 4 |— 8 | 6 | 3 | 18 | 17,28 |
| 3 | 8 |— 12 | 10 | 5 | 50 | 12,80 |
| 4 | 12 |— 16 | 14 | 1 | 14 | 31,36 |
|  |  |  | $\sum f_i=10$ | $\sum x_i f_i=84$ | $\sum(x_i-\bar{x})^2f_i=102,4$ |

| Classe | Int. Classe | $f_i$ |
| --- | --- | --- |
| 1 | 0 |— 4 | 1 |
| 2 | 4 |— 8 | 3 |
| 3 | 8 |— 12 | 5 |
| 4 | 12 |— 16 | 1 |

A variância e o desvio padrão são:

$$
\sigma^2(x) = \frac{\sum (x_i - \bar{x})^2 f_i}{\sum f_i} = \frac{102{,}4}{10} = 10{,}24
$$

$$
\sigma(x) = \sqrt{\sigma^2(x)} = \sqrt{10{,}24} = 3{,}2
$$

Se a variável contínua do exemplo acima fosse representativa de uma amostra, a variância seria indicada por $s^2(x)$ e sua forma de cálculo seria:

$$
s^2(x) = \frac{\sum (x_i - \bar{x})^2 f_i}{\sum f_i - 1} = \frac{102{,}4}{9} = 11{,}38
$$

 O desvio padrão é:

$$
s(x) = \sqrt{s^2(x)} = \sqrt{11{,}38} = 3{,}373
$$

---

### Interpretação do Desvio Padrão

O desvio padrão é, sem duvida, a mais importante das medidas de dispersão.

Quando uma curva de frequência representa-tiva da série é perfeitamente simétrica como a curva abaixo, podemos afirmar que o intervalo $[\bar{x}-\sigma, \space \bar{x}+\sigma]$ contém aproximadamente 68% dos valores da série.

![](../imagens/aula-04-01.png)

O intervalo  contém aproximadamente 95% dos valores da série.

![](../imagens/aula-04-02.png)

E o intervalo $[\bar{x}-3\sigma, \space \bar{x} +3\sigma]$ contém aproximadamente 99% dos valores da série. Estes percentuais 68%, 95% e 99% que cita-mos na interpretação poderão mais tarde ser comprovados, com maior precisão, no estudo da distribuição normal de probabilidades.

Quando a distribuição não é perfeitamente simétrica estes percentuais apresentam pequenas variações para mais ou para menos.

**Exemplo:** Quando se diz que uma série apresenta média 100 e desvio padrão 5, podemos inter-pretar estes valores da seguinte forma:

- Os valores da série estão concentrados em torno de 100.
- O intervalo [95, 105] contém aproximadamente, 68% dos valores da série.
- O intervalo [90, 110] contém aproximadamente 95% dos valores da série.
- O intervalo [85, 115] contém aproximadamente 99% dos valores da série.

---

---

[← Medidas de Proporção e Dispersão I](03-medidas-de-proporcao-e-dispersao-i.md) | [📚 Análise de Dados e Big Data](../README.md) | [Business Intelligence →](05-business-intelligence.md)
