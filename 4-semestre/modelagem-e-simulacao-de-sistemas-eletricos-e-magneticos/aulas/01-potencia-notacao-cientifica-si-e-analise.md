# Potência, Notação Científica, SI e Análise Dimensional

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 1 de 10  
> 📅 22/08/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-01-potencia-notacao-cientifica-si-e-analise.pdf)

## Potência de Dez

![](../imagens/aula-01-01.png)

---

## Notação Científica

- **Notação científica** é o modo como ficou conhecida a técnica de escrever **números reais** muito pequenos ou muito grandes por meio do uso de uma potência de base dez. A forma que as **notações científicas** assumem, portanto, é:

$$
a\cdot10^n
$$

- Nessa disposição, **$a$** é chamado de **mantissa**, ou coeficiente, e **$n$** é chamado de expoente, ou **ordem de grandeza**.

![](../imagens/aula-01-02.png)

- $1.857=1,857\cdot10^3$
- $0,0095=9,5\cdot10^{-3}$
- $0,00034=3,4\cdot10^{-4}$
- $2.345=2,345\cdot10^3$

---

### Como encontrar a mantissa ou coeficiente

- A **mantissa**, ou coeficiente, é obtida ao posicionar a vírgula à direita do primeiro algarismo significativo do número. Esse reposicionamento da vírgula deve ser feito a partir de divisões ou multiplicações por potências de base dez. Uma técnica prática para essas multiplicações e divisões será discutida mais adiante.
- Na forma de **notação científica**, a mantissa do número 0,00045 é 4,5. Isso acontece porque o primeiro algarismo significativo é quatro. A **mantissa** do número 3256565 é 3,256565, pois o primeiro algarismo significativo é três, embora todos sejam significativos. Por fim, a **mantissa**, ou coeficiente, do número 0,000000003 é 3. Isso acontece porque 3,0 = 3.

---

### Expoente ou ordem de grandeza

A **ordem de grandeza** é assim conhecida porque é ela quem determina quais as dimensões do número em **notação científica**. Por exemplo, sabemos que a massa do elétron expressada por notação científica possui a seguinte mantissa: 9,10938356. Entretanto, esse número não oferece as reais dimensões da massa do elétron. Para isso, existe a ordem de grandeza. A massa do elétron é da ordem de 10$^{– 28}$ gramas, ou seja, a massa de um elétron é de:

$$
9,10938356·10^{–28} g
$$

Esse número, caso escrito em sua forma decimal, seria:

$$
0,000000000000000000000000000910938356 g
$$

---

### Operações envolvendo potências de dez

<u>**Adição e subtração:**</u>

**1º Caso:** os expoentes das potências são iguais.

**Regra:** Soma-se (ou subtrai-se) o número com o número e mantém-se a potência, portanto:

$$
2,3 \cdot 10^{-4} + 1,4 \cdot 10^{-4} =(2,3+1,4) \cdot 10^{-4} = 3,7 \cdot 10^{-4} \\
9 \cdot 10^{7} -3 \cdot 10^{7} = (9-3) \cdot 10^{7} = 6 \cdot 10 ^{7}
$$

**2º Caso:** os expoentes das potências são diferentes.

**Regra:** Primeiramente devemos ajustar um dos números para que os expoentes fiquem iguais depois basta aplicar a regra do 1º caso:

$$
9 \cdot 10^{5} + 3 \cdot 10^{7} =0,09 \cdot 10^{7} + 3 \cdot 10^{7} = 3,09 \cdot 10^{7} \\ 
9 \cdot 10^{5} + 3 \cdot 10^{7} =9 \cdot 10^{5} + 300 \cdot 105 = 309 \cdot 10^{5} = 3,09 \cdot 10^{7}
$$

<u>**Multiplicação:**</u>

**Regra:** Efetua-se a multiplicação entre os números que antecedem a potência e também multipli-cam-se as potências da base 10, pelo método simplificado: conserva-se a base e adiciona-se, alge-bricamente, os expoentes.

$$
9 x 10^{7} \cdot 3 x 10^{3} = (9\cdot3) \cdot (10^{7} \cdot 10^{3}) = 27 x 10^{7+3} = 27 x 10^{10} = 2,7 x 10^{11} \\ 
9 x 10^{-7} \cdot 3 x 10^3 = (9\cdot3) \cdot (10^{-7} \cdot 10^3
) = 27 x 10^{-7+3} = 27 x 10^{-4} = 2,7 x 10^{-3}
$$

<u>**Divisão:**</u>

**Regra:** Efetua-se a divisão entre os números que antecedem a potência e também divide-se as po-tências da base 10, pelo método simplificado: conserva-se a base e subtraem-se os expoentes.

$$
9 x 10^{7}
: 3 x 10^{3} = (9:3) \cdot (10^7
: 10^3
) = 3 x 10^4 \\
8 x 10^{-7}
: 2 x 10^3 = (8:2) \cdot (10^{-7}
: 10^3
) = 4 x 10^{(-7-3)} = 4 x 10^{-10}
$$

<u>**Potenciação:**</u>

Efetua-se a potência entre os números que antecedem a potência de base 10 e também faz-se a potência da potência de base 10, pelo método simplificado: conserva-se a base e multiplicam-se os expoentes.

$$
(9 x 10^7)^2 = 9^2 x 10^{(7x2)} = 81 x 10^{14} = 8,1 x 10^{15} \\
(3 x 10^{-4})^3 = 3^3 x 10^{(-4x3)} = 27 x 10^{-12} = 2,7 x 10^{-11}
$$

---

## Sistema internacional de unidades

![](../imagens/aula-01-03.png)

Em função das diferentes características de cada sociedade, as unidades usadas para medir as grandezas eram variadas e muitas vezes baseadas em partes do corpo humano. Os governantes instituíam padrões utilizando suas próprias medidas, como ilustra a Figura ao lado. Foi assim que surgiram medidas como a polegada e a jarda. Essa última, por exemplo, foi estabelecida no século XII pelo rei Henrique I da Inglaterra como sendo a medida da distância entre seu nariz e o pole-gar de seu braço estendido. Somente no final do século XIV iniciou-se a padronização das unidades de medida de grandezas.

---

## Sistema internacional de medidas (SI)

- O **Sistema Internacional de Unidades (SI)** foi criado em 1960, na 11ª Conferência Geral de Pesos e Medidas (CGPM), com a finalidade de padronizar as unidades de medida das inúmeras grandezas existentes a fim de facilitar a sua utilização e torná-las acessíveis a todos.
- O Sistema Internacional define um grupo de sete grandezas independentes denominadas de **grandeza de base**. A partir delas, as demais grandezas são definidas e têm suas unidades de medida estabelecidas. Essas grandezas definidas a partir das básicas são denominadas de **grandezas derivadas**. As tabelas a seguir trazem os dois tipos de grandeza, bem como suas unidades de medida.

| Grandezas de base | Unidade |
| --- | --- |
| Comprimento | metro (m) |
| Massa | quilograma (kg) |
| Tempo | segundo (s) |
| Corrente elétrica | ampère (A) |
| Temperatura | kelvin (K) |
| Quantidade de matéria  | mol (mol) |
| Intensidade luminosa  | candela (cd) |

| Grandezas derivadas  | Unidade |
| --- | --- |
| Força | newton (N) |
| Velocidade | metros por segundo (m/s) |
| Aceleração  | metros por segundo ao quadrado (m/s$^2$) |
| Volume | metro cúbico (m$^3$) |

---

## Conversão de unidades

### Comprimento

- A unidade de comprimento no sistema internacional é metro. Nesse sistema, metro é definido a partir da velocidade da luz, ou seja, trata-se do espaço percorrido pela luz durante um intervalo de tempo de 1/299 792 458 s.
- Existem diversas unidades de comprimento derivadas do metro que são escritas por meio de prefixos. Confira a tabela abaixo:

![](../imagens/aula-01-04.png)

| Unidade prefixada | Correspondente em metro |
| --- | --- |
| 1 μm - micrometro  | 0,000001 m |
| 1mm - milímetro  | 0,001 m |
| 1 dm - decímetro  | 0,1 m |
| 1 dam - decâmetro  | 10,0 m |
| 1 hm - hectômetro  | 100,0 m |
| 1 km - quilômetro  | 1000,0 m |

---

### Área

As unidades de área do sistema internacional de unidades e suas derivadas podem ser facilmente transformadas de forma similar àquela empregada para a transformação das unidades de distân-cia. Observe:

![](../imagens/aula-01-05.png)

---

### Volume

Para realizarmos conversões de volumes em unidades do sistema internacional é muito simples, basta operarmos de forma similar às transformações que fazemos em metros, dividindo ou multi-plicando o valor pelo fator 10$^3$ (1000) pela quantidade de vezes que forem necessárias. Observe a figura abaixo:

![](../imagens/aula-01-06.png)

---

### Tempo

- A unidade tempo do sistema internacional de unidades é **segundo** (s). Atualmente, segundo é definido a partir do intervalo de tempo decorrido entre 9 192 631 770 transições hiperfinas do estado fundamental de energia do átomo de **césio**.
- Existem diversas unidades de medida de tempo, e todas podem ser relacionadas ao segundo. Observe a tabela abaixo:
    
    
    | Unidade  | Relação com o segundo (s) |
    | --- | --- |
    | 1 minuto  | 60 s |
    | 1 hora | 3600 s |
    | 1 dia | 86 400 s |
    | 1 ano | 31 557 600,0 s |

---

### Velocidade

A conversão entre unidades de velocidade mais comum é aquela que relaciona metros por segun-do (m/s) com quilômetros por hora (km/h). Para realizarmos essa conversão, basta multiplicarmos a velocidade por **3,6** caso desejemos transformá-la de metros por segundo para quilômetros por hora. Observe a figura abaixo:

![](../imagens/aula-01-07.png)

---

## Prefixos do Sistema Internacional

- As grandezas são medidas por valores associados a unidades. Essas unidades, quando relacionadas ao sistema internacional de unidades, podem ser reescritas em função de prefixos.
- Os prefixos possuem nome, símbolo, potência de base dez e equivalente decimal, como pode ser visualizado na tabela ao lado.

|           Prefixo |        Símbolo | Potência de 10 Equivalente |
| --- | --- | --- |
|            giga |              G |                   $10^9$ |
|           mega |              M |                   $10^6$ |
|           quilo |              k |                   $10^3$ |
|           hecto |              h |                   $10^2$ |
|           deca |             da |                   $10^1$ |
|           deci |              d |                 $10^{-1}$ |
|           centi |              c |                 $10^{-2}$ |
|           mili |             m |                 $10^{-3}$ |
|           micro |             μ |                 $10^{-6}$ |
|           nano |             n |                 $10^{-9}$ |
|           pico |             p |                $10^{-12}$ |
|           femto |             f |                $10^{-15}$ |
|           atto |             a |                $10^{-18}$ |
|          zepto |             z |                $10^{-21}$ |
|          yocto |             y |                $10^{-24}$ |

---

## Análise Dimensional

- Em Física todas as grandezas podem ser expressas em função das fundamentais, representadas dimensionalmente por meio de símbolos de dimensões.
- A seguir, estão relacionados os símbolos dimensionais das grandezas físicas fundamentais ou primitivas do S.I.

![](../imagens/aula-01-08.png)

---

## Equação Dimensional

- Toda grandeza física pode ser expressa, matematicamente, em função de outras grandezas físicas, através da equação dimensional.
- É comum que se adote as grandezas fundamentais do S.I. para se escreverem as equações di-mensionais. Assim, uma grandeza mecânica (X), que depende da massa, do comprimento e do tempo, tem sua equação dimensional escrita da seguinte forma.

$$
[X]=M^a\cdot L^b\cdot T^c
$$

**OBS.**: a, b, c representam dimensões das grandezas.

---

## Algarismos Significativos

- Suponha que você esteja trabalhando com um problema no qual cada valor é expresso por um número de dois dígitos.
- Algarismos Significativos são os números de algarismos contados, da esquerda para a direita, a partir do primeiro algarismo diferente de zero.
- Esses dígitos são chamados de **dígitos significativos** e estabelecem o número de dígitos que devem ser usados na resposta do problema.
- O último algarismo significativo é chamado de algarismo duvidoso e carrega a incerteza:
    - Algarismos correto - tem-se 100% de certeza do seu valor.
    - Algarismo duvidoso - não tem-se 100% de certeza do seu valor, é função da escala do instrumento de medida.
- Se os dados são fornecidos com dois dígitos significativos, a resposta deve ser dada com dois dígitos significativos.
- Se o problema for resolvido com o auxílio de uma calculadora, é provável que:
    - O resultado mostrado no visor da calculadora tenha um número muito maior de dígitos.
    - Os dígitos além do segundo, porém, não são confiáveis e devem ser descartados.
- Mesmo que o resultado da calculadora tenha mais algarismos significativos do que os dados, eles não podem fazer parte da resposta, porque só pode haver um algarismo duvidoso. Nesse caso, deve-se fazer um arredondamento.
- Quando um número como 3,15 ou 3,15x10$^3$ é fornecido em um problema, o número de dígi-tos significativos é evidente, mas o que dizer de um número como 3000?
- É conhecido com precisão de apenas um dígito significativo (3x10$^3$) ou com precisão de três dígitos significativos (3,000x10$^3$)?
- **É preciso não confundir algarismos significativos com casas decimais.**
- Considere os seguintes comprimentos:
    - 35,6 mm - 3,56 m - 0,00356 m
    - Todos estão expressos com três algarismos significativos, embora tenham uma, duas e cinco casas decimais, respectivamente.

---

### Regra de Arredondamento

- Os resultados finais dos cálculos são muitas vezes arredondados para que o número de dígitos significativos se torne igual ao número de dígitos significativos do dado que possui o **menor** número de dígitos significativos (Às vezes é mantido um algarismo significativo a mais).
    - se o primeiro dígito da esquerda para a direita a ser descartado é igual a 5 ou maior que 5, o último dígito significativo é arredondado para cima.
    - se é menor que 5, deixa-se como está.
- Assim, por exemplo, o número 11,3516 com três dígitos significativos se torna 11,4 e o número 11,3279 com três dígitos significativos se torna 11,3.

---

---

[📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md) | [Função Linear, Exponencial e Qua-drática →](02-funcao-linear-exponencial-e-qua-dratica.md)
