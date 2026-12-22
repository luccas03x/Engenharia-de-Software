# Ponto Flutuante

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 17 de 21  
> 📅 03/11/2023 · 👤 Cleber Silva  
> 📎 [Material da aula (PDF)](../materiais/aula-17-ponto-flutuante.pdf)

## Notação Científica

- Para entender como funciona a representação por ponto flutuante, temos que lembrar como funciona a notação científica.
- A notação científica permite representar diferentes números que representam muitos dígitos.
- Na notação científica padronizada a mantissa (coeficiente) deve ser maior ou igual a 1 e menor que 10.
- Cada casa decimal que diminui o valor da mantissa aumenta o expoente e vice-versa.
- Notação científica: $N = F x 10^e$
- Onde:
    - $N$ = valor total
    - $F$ = fração (mantissa ou significando)
    - $e$ = expoente (inteiro positivo ou inteiro negativo)
- Exemplos:
    - 500.000 = 5 x 10$^5$
    - 20.000.000 = 2 x 10$^7$
    - 700.000.000.000.000 = 7 x 10$^{14}$
    - 0,0002 = 2 x 10$^{-4}$
    - 0,00000001 = 1 x 10$^{-8}$
    - 0,0000000000000008 = 8 x 10$^{-16}$
- Veja passo a passo:
    - 20.000.000
    - 2.000.000 x 10¹
    - 200.000 x 10²
    - 20.000 x 10³
    - 2.000 x 10$^4$
    - 200 x 10$^5$
    - 20 x 10$^6$
    - 2 x 10$^7$
- 0,0.000000.1 (obs.: os pontos são p/ajudar a visualizar)
    - 0,000.000.1 x 10$^{-1}$
    - 0,00.000.1 x 10$^{-2}$
    - 0,0.000.1 x 10$^{-3}$
    - 0,000.1 x 10$^{-4}$
    - 0,001 x 10$^{-5}$
    - 0,01 x 10$^{-6}$
    - 0,1 x 10$^{-7}$
    - 1 x 10$^{-8}$

---

### Exercícios

**a)** 7.000 = 7 x 10$^3$
**b)** 3.000.000 = 3 x 10$^6$
**c)** 8.000.000.000 = 3 x 10$^9$
**d)** 2.000 = 2 x 10$^3$
**e)** 0,0001 = 1 x 10$^{-4}$
**f)** 0,000004 = 4 x 10$^{-6}$
**g)** 0,0003 = 3 x 10$^{-4}$
**h)** 0,002 = 2 x 10$^{-3}$

---

- Notação científica em binário (mesmas regras):
- Neste caso devemos lembrar que a base é e não mais 10...
- 110101 = 1,10101 x 2$^5$
- 1110,01 = 1,11001 x 2$^3$
- 0,0011 ou 1,1 x 2$^{-3}$

---

### Número Decimal para Binário

- Vamos converter 5,75 para binário. Para converter o 5 para binário, podemos utilizar a técnica já conhecida, nesse caso, dividi 5 pela base 2.
- O que precisamos descobrir agora, é como transformar a parte fracionaria em binário.
- Para transformamos a parte fracionaria, vamos multiplica-la por 2 até encontramos 1 no resultado. Veja a seguir;
- Convertendo a parte fracionária:

![](../imagens/aula-17-01.png)

---

### Exercícios

**a)** 12,25 = 1100,01
**b)** 28,75 = 11100,11
**c)** 3,875 = 11,111
**d)** 7,5625 = 111,1001
**e)** 18,125 = 10010,001
**f)** 9,50 = 1001,1

---

## Ponto Flutuante

- Denominação (computacional) para notação científica:
- Representação em ponto flutuante
- O ponto varia sua posição, modificando, em consequência, o valor representado.
- Até meados dos anos 80, cada fabricante de computador tinha seu próprio formato para representar números em ponto flutuante.
- O Padrão IEEE 754 procurou uniformizar a maneira como as diferentes máquinas
representam os números em ponto flutuante, bem como devem operá-los.
- O padrão IEEE 754 para ponto (vírgula) flutuante é a representação mais comum para números
reais em computadores de hoje, incluindo PC's compatíveis com Intel, Macintosh, etc.
- O padrão IEEE 754 define três formatos:
    - Precisão simples (32 bits)
    - Precisão dupla (64 bits)
    - Precisão estendida (80 bits)
- Os formatos de precisão simples e precisão dupla usam a base 2 para o significando e a notação em excesso para o expoente
- Precisão Simples:
    
    ![](../imagens/aula-17-02.png)
    
- Precisão Dupla:
    
    ![](../imagens/aula-17-03.png)
    

---

### Precisão numérica

- Aumentar o número de bits da mantissa □ aumento da precisão.
- Mantissa é que dá “detalhes” do número.
- Veja o número: 1,001010101110011101101110
- Com **3 bits** de mantissa: 1,0010000000000000
- Com **8 bits** de mantissa: 1,0010101000000000
- Na nossa aula vamos nos focar apenas no padrão simples
- No padrão IEEE 754 com 32 bits o primeiro bit é o sinal, sendo que este deve ser:
    - 0 para um número positivo.
    - 1 para um número negativo.
- Note que este bit define o sinal somente do número, sem se preocupar com o expoente.
- Os próximos 8 bits representam o expoente, que pode ter:
    - Menor expoente: -126, representado por 00000001
    - Maior expoente: +127, representado por 11111110
- Para calcular o expoente polarizado, devemos aplicar uma regra simples:
    - e = x – 127, onde:
    - e = é o expoente
    - x = é o expoente polarizado.
- Os próximos 23 bits representam a mantissa (significando ou fração):
- Aqui existe uma particularidade:
- A notação científica padronizada, exige que a mantissa esteja entre 1 e 9.
- No caso do binário, sempre será 1.
- Para “economizar” espaço o valor 1 não será representado, sendo chamado de bit escondido.

**Exemplo1:** representar 5 no padrão IEEE 754:

- O primeiro passo é converter o número para binário.
- (5)$_{10}$ → (101)$_2$
- Agora devemos normalizar este valor (binário).
- Fazendo passo-a-passo:
    - 101 x 2$^0$
    - 10,1 x 2¹
    - 1,01 x 2²
- Portanto, o decimal 5 escrito em binário equivale a 101, que em notação científica padronizada equivale a 1,01 x 2².
- Então já temos todas as informações para escrever o padrão IEEE 754:
- O primeiro bit é 0, pois o número 5 está sem sinal, portanto, positivo.
- O expoente vale 2. Falta apenas polarizarmos.
- A mantissa é 01, afinal, devemos “esconder” o 1 antes da vírgula.
- Vamos então calcular o expoente polarizado.
    - e = x – 127 ; como o expoente calculado foi 2:
    - 2 = x – 127
    - 2 + 127 = X
    - X = 129 Portanto 129 é o expoente a representar.
- Temos 8 bits para o expoente, portanto, cada 1 dos 8 bits tem os seguintes valores:
- Preenchendo os bits até encontrar o valor 129:

![](../imagens/aula-17-04.png)

- Temos agora todas as informações, basta, preencher no formato especificado.

![](../imagens/aula-17-05.png)

- Então o número 5 em ponto flutuante é representado da seguinte forma:
- 0100000010100000000000000000000

**Exemplo2:** representar -0,75 no padrão IEEE 754:

- O primeiro passo é converter o número para binário.
- A parte inteira 0 decimal, equivale a 0 binário.
- Mas e a parte fracionária, como converter para binário?
- Devemos fazer sucessivas multiplicações por 2, até encontrar o valor 1.
- Então selecionaremos todos os valores encontrados como inteiros.
- Convertendo a parte fracionária:

![](../imagens/aula-17-06.png)

- Portanto, o decimal -0,75 escrito em binário equivale a 0,11, que em notação científica padronizada equivale a 1,1 x 2$^{-1}$.
- Então já temos todas as informações para escrever o padrão IEEE 754:
- O primeiro bit é 1, pois o número -0,75 é negativo.
- O expoente vale -1. Falta apenas polarizarmos.
- A mantissa é 1, afinal, devemos “esconder” o 1 antes da vírgula.
- Vamos então calcular o expoente polarizado.
    - e = x – 127 ; como o expoente calculado foi -1:
    - -1 = x – 127
    - -1 + 127 = X
    - X = 126 Portanto 126 é o expoente a representar.
- Temos 8 bits para o expoente, portanto, cada 1 dos 8 bits tem os seguintes valores:
- Preenchendo os bits até encontrar o valor 126:

![](../imagens/aula-17-07.png)

- Temos agora todas as informações, basta, preencher no formato especificado.

![](../imagens/aula-17-08.png)

- Então o número -0,75 em ponto flutuante é representado da seguinte forma:
- 10111111010000000000000000000000

---

---

[← Operações Aritméticas com Binários](16-operacoes-aritmeticas-com-binarios.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Sistemas Operacionais →](18-sistemas-operacionais.md)
