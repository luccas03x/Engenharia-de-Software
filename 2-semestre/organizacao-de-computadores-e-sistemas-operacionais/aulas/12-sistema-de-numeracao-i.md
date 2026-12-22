# Sistema de Numeração I

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 12 de 21  
> 📅 06/10/2023 · 👤 Cleber Silva  
> 📎 [Material da aula (PDF)](../materiais/aula-12-sistema-de-numeracao-i.pdf)

## Sistema Numérico

- Números formados por 0s e 1s
- ... 01101110b
- O que esse número significa?
- Depende de interpretação

![](../imagens/aula-12-01.png)

---

### Como os computadores representam as informações?

![](../imagens/aula-12-02.png)

---

- Para o **computador**, tudo são **números**.
- **Computador** → Normalmente a informação a ser processada é de forma **numérica** ou **texto** → codificada internamente através de um código numérico.
- Código mais comum → **BINÁRIO**

![Base: indica quanto símbolos há por dígito](../imagens/aula-12-03.png)

Base: indica quanto símbolos há por dígito

- O computador, sendo um equipamento eletrônico, armazena e movimenta as informações internamente sob forma eletrônica; tudo o que faz é reconhecer dois estados físicos distintos, produzidos pela eletricidade, pela polaridade magnética ou pela luz refletida – em essência, eles sabem dizer se um “interruptor” está **ligado** ou **desligado**.
- O computador, por ser uma máquina eletrônica, só consegue processar duas informações: a **presença** ou **ausência** de energia.
- Para que a máquina pudesse representar eletricamente todos os símbolos utilizados na linguagem humana, seriam necessários mais de 100 diferentes valores de tensão (ou de corrente).
- **Computadores** entendem **somente 0 e 1**. O conjunto de 0 e 1 que o computador entender é denominado **Linguagem de máquina**.
- Agora, como representar números e letras utilizando 0's ou 1's ?
- Através do **bits**.

---

### Bit

- O que é um bit?
- bit (simplificação para dígito binário, em inglês *binary digit*) é um dígito binário. É
menor parcela de informação processada por um computador.
- Um bit pode assumir somente 2 valores: 0 ou 1, corte ou passagem de energia,
respectivamente.

---

### Necessidade das Pessoas

| Caracteres alfabéticos maiúsculos | 26 |
| --- | --- |
| Caracteres alfabéticos minúsculos | 26 |
| Algarismos | 10 |
| Sinais de pontuação e outros símbolos | 32 |
| Total | 94 |

---

### Representação da Informação

- Os computadores manipulam **dados** (sinais brutos e sem significado individual) para
produzir **informações**.
- A conversão de dados em informações, e estas novamente em dados, é uma parte
tão fundamental em relação ao que os computadores fazem que é preciso saber
como a conversão ocorre para compreender como o computador funciona.
- Computadores não usam nosso sistema de numeração.

---

### Sistema de Numeração

- Conjunto de símbolos utilizados para representação de quantidades e de regras que definem a
forma de representação.
- Cada sistema de numeração é apenas um método diferente de representar quantidades. As
quantidades em si não mudam; mudam apenas os símbolos usados para representá-las.
- A quantidade de algarismos disponíveis em um dado sistema de numeração é chamada de base.

---

### Notação Posicional

- A notação posicional permite calcular a quantidade que um número representa.
- Por exemplo: que quantidade representa o símbolo **1**?
- Se você respondeu “Um, oras!”… errou feio!
- A resposta correta é “depende!”
- Depende de quê?
- Da posição em que ele aparece no número completo!
- Observe o número 1537. O que ele significa, em termos de contagem?
    
    
    | Milhar | Centena | Dezena | Unidade |
    | --- | --- | --- | --- |
    | 1 | 5 | 3 | 7 |
    - 1x1000 + 5x100 + 3x10 + 7x1
    - Observe que o valor de contagem de cada símbolo (algarismo) depende da posição.
- Por exemplo… caso o 1 esteja na primeira casa, ele vale uma unidade.
- Se estiver na segunda casa, ele vale uma dezena…
- Se estiver na terceira casa, ele vale uma centena…
- E na quarta casa ele vale uma unidade de milhar…
- E assim por diante!
    - 1: Um
    - 10: Dez
    - 100: Cem
    - 1000: Mil
    - 1101: Mil cento e um
- Vejamos. Considere o número  4532 = 4000 + 500 + 30 + 2
    
    
    |  | Milhar | Centena | Dezena | Unidade |
    | --- | --- | --- | --- | --- |
    | Casa | 3 | 2 | 1 | 0 |
    | Dígito | 4 | 5 | 3 | 2 |
    | Quantidade | 4000 | 500 | 30 | 2 |
    - Observe: na casa 3, há 3 zeros; na casa 2, há 2 zeros… E assim por diante!
    - Isso não ocorre por acaso!
- Vamos escrever a tabela anterior da maneira um pouco diferente

|  | Milhar | Centena | Dezena | Unidade |
| --- | --- | --- | --- | --- |
| Casa | 3 | 2 | 1 | 0 |
| Dígito | 4 | 5 | 3 | 2 |
| Quantidade | 4x1000 | 5x100 | 3x10 | 2x1 |

|  | Milhar | Centena | Dezena | Unidade |
| --- | --- | --- | --- | --- |
| Casa | 3 | 2 | 1 | 0 |
| Dígito | 4 | 5 | 3 | 2 |
| Quantidade | 4x10³ | 5x10² | 3x10¹ | 2x10$^0$ |
- Qual a relação entre casa, dígito e quantidade?
- Observe que o expoente do “10” é exatamente o número da “casa”, ou seja, da posição!
- Por que “10”? Porque a base é decimal e temos 10 símbolos para representar cada dígito.

---

### Padrões de Representação

- Letra após o número para indicar a base.
- Número entre parênteses e a base como um índice do número.
- Exemplo: Sistema Decimal – 2763D ou (2763)10 ou 276310

---

### Sistema Decimal (Base 10)

- Sistema mais utilizado.
- 10 símbolos para representar quantidades.
- 0 1 2 3 4 5 6 7 8 9

---

Ao trabalhar com sistemas de numeração, em qualquer base, deve-se observar:

- O número de dígitos usado no sistema é igual à base.
- O maior dígito é sempre menor que a base.

---

## Sistema Binário

- Utiliza dois símbolo para representar quantidades.
- 0 1
- Segue as regras do sistema decimal - válidos os conceitos de **peso** e **posição**.
- Cada algarismo é chamado de **bit**.
- Exemplo: 101$_2$

![](../imagens/aula-12-04.png)

- **Número de bits = número de dígitos binários.**
- Todo número binário é uma sequência de zeros e uns.
- Por exemplo, o número 2 é representado por binário como 1 0
- Já o número 6 é representado por binário como 1 1 0
- Por que isso? Considere a tabela a seguir;

| 512 | 256 | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |  |
- Esta tabela é formada por duas linhas. A única linha contém somente zeros e uns.
- A linha de cima consiste nos números que queremos representar.
- Se abaixo do número tiver 1, significa que iremos utilizar este número para representar o número que queremos.
- Por exemplo, a representação do número 2 ficaria assim:

| 512 | 256 | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  | 1 | 0 |
- Já a representação do número 6:

| 512 | 256 | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  | 1 | 1 | 0 |
- O número 6 pode se formado pela soma de 4 + 2. Dessa forma, no número 2 tem 1 e também no número 4.
- Agora, vamos partir de número e chegar a sua representação binária.
- Considere o número 8.
- Para chegar ao seu binária, devemos fazer sucessivas divisões por 2 até que não seja mais possível dividir, ou seja, até que chegamos ao número 1.
- Em seguida, construímos o número binário com o último quociente e o resto
da divisão.
- Elementos da operação de divisão:
    
    ![](../imagens/aula-12-05.png)
    
- Dividir o número por b (base do sistema) e os resultados consecutivas vezes.
- Ex: (125)$_{10}$ = (?)$_2$
    
    ![](../imagens/aula-12-06.png)
    
- Como escrevo (5)$_{10}$ em binário?
    
    ![](../imagens/aula-12-07.png)
    
- 8 ÷ 2 = 4 e resta 0
    - 4 ÷ 2 = 2 e resta 0
        - 2 ÷ 2 = 1 e resta 0
            - 1 0 0 0
- 10 ÷ 2 = 5 e resta 0
    - 5 ÷ 2 = 2 e resta 1
        - 2 ÷ 2 = 1 resta 0
            - 1 0 1 0

---

### Exercícios

**a)** (2)$_{10}$ = (10)$_2$
**b)** (29)$_{10}$ = (11101)$_2$
**c)** (11)$_{10}$ = (1011)$_2$
**d)** (27)$_{10}$ = (11011)$_2$
**e)** (63)$_{10}$ = (111111)$_2$
**f)** (38)$_{10}$ = (100110)$_2$

---

- Agora, vamos partir do número binário e chegar a sua representação decimal.
- Há duas maneiras de se fazer isso....
    - 1°Usando a tabela
    - 2°Usando a matemática
- Vamos ver as duas. Todavia, vamos começar pela tabela.
- Para isso, considere o número a representação binária 1 0 1 0 1 1b
- Vamos converter nesse para a base decimal.

---

### Usando a tabela

- Vamos converter 101011b para decimal.
- Regra prática: construa essa tabela.

| Casa | 5 | 4 | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- | --- | --- |
| Dígito | 32* | 16* | 8* | 4* | 2* | 1* |
| Quantidade | 1 | 0 | 1 | 0 | 1 | 1 |
- Esse número é 2$^n$, onde n é o número da casa. Por exemplo: 32 = 2$^5$
- Depois, lime os multiplicadores para os quais o valor do dígito é igual a zero.
- Some os multiplicadores que sobraram.

---

### Usando a matemática

![](../imagens/aula-12-08.png)

---

### Exercícios

**a)** (10)$_2$ = (2)$_{10}$
**b)** (11101)$_2$ = (29)$_{10}$
**c)** (1011)$_2$ = (11)$_{10}$
**d)** (11011)$_2$ = (27)$_{10}$
**e)** (111111)$_2$ = (63)$_{10}$
**f)** (100110)$_2$ = (38)$_{10}$

---

Determinados grupos de bits recebem nomes especiais:

- 4 bits: Nibble.
- 8 bits: Byte.
- 16 bits: *Word* (palavra).
- 32 bits: *Dword* (*Double Word* ou palavra dupla).
- 64 bits: *Qword* (*Quad Word* ou palavra quádrupla).

---

---

[← Memória Cache](11-memoria-cache.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Sistema de Numeração II →](13-sistema-de-numeracao-ii.md)
