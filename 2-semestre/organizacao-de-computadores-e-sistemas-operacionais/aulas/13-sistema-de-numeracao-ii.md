# Sistema de Numeração II

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 13 de 21  
> 📅 13/10/2023 · 👤 Cleber Silva  
> 📎 [Material da aula (PDF)](../materiais/aula-13-sistema-de-numeracao-ii.pdf)

## Sistema octal

- A base do sistema octal: **8**
- Símbolos (dígitos): 0 1 2 3 4 5 6 7
- Exemplo: (213)$_8$
- Se eu disser que tenho (213)$_8$ reais na minha carteira, quantos reais eu tenho em decimal?
- Aplicando o exemplo simplificado:

![](../imagens/aula-13-01.png)

- Concluímos então que: (213)$_8$ equivale a:(139)$_{10}$
- Portanto, respondendo a questão anterior:
- Tenho 139 reais na minha carteira.

---

### Exercícios

**a)** (257)$_8$ = (175)$_{10}$
**b)** (2345)$_8$ = (1253)$_{10}$
**c)** (720)$_8$ = (464)$_{10}$
**d)** (6132)$_8$ = (3162)$_{10}$
**e)** (126)$_8$ = (86)$_{10}$
**f)** (4370)$_8$ = (2296)$_{10}$

---

## Sistema hexadecimal

- A base do sistema hexadecimal: **16**
- Símbolos (dígitos): **0 1 2 3 4 5 6 7 8 9 A B C D E F**
- Exemplo: **(ABC)$_{16}$**
- Se eu disser que um determinado computador custa (ABC)$_{16}$, qual o custo em reais (decimal)?
- Antes de resolver o exercício, precisamos saber que:
- Os dígitos **0 1 2 3 4 5 6 7 8 9** apresentam o mesmo significado que em decimal.
- Mas e os demais? É só continuar a sequência:
- A=10 B=11 C=12 D=13 E=14 F=15
- Aplicando o exemplo simplificado:

![](../imagens/aula-13-02.png)

- Concluímos então que: (ABC)$_{16}$ equivale a(2748)$_{10}$
- Portanto, respondendo a questão anterior:
- O computador custa 2748 reais.

---

### Exercícios

**a)** (1A7B)$_{16}$ = (6779)$_{10}$

**b)** (2E7A)$_{16}$ = (11898)$_{10}$

**c)** (3C7)$_{16}$ = (967)$_{10}$

**d)** (3174)$_{16}$ = (12660)$_{10}$

**e)** (254)$_{16}$ = (596)$_{10}$

**f)**  (CADB)$_{16}$ = (51931)$_{10}$

**g)** (4AD)$_{16}$ = (1197)$_{10}$

**h)**  (F1C)$_{16}$ = (3868)$_{10}$

**i)** (EB)$_{16}$ = (235)$_{10}$

**j)** (A6F)$_{16}$ = (2671)$_{10}$

---

## Conversão da base Decimal para a base Octal

- Aprendemos a converter valores octais, para valores decimais.
- Mas e se eu inverter a pergunta?
- Se eu disser que tenho 139 reais na minha carteira e quiser saber quanto isto equivale em octal?
- Ora, se a partir de um octal para chegar a um decimal, a operação feita com a base foi a multiplicação, neste caso a operação com a base será o inverso, portanto, a divisão.
- Neste caso, faremos sucessivas divisões por 8, até que o valor encontrado seja 0.
- Cada valor encontrado como sendo o resto, corresponderá a cada dígito octal.
- O primeiro resto encontrado, corresponderá ao dígito menos significativo.
- O último resto encontrado, corresponderá ao dígito mais significativo.
- Efetuando as sucessivas divisões:

![](../imagens/aula-13-03.png)

- Concluímos então que: (139)$_{10}$ equivale a(213)$_8$
- Portanto, respondendo a questão anterior.
- Terei (213)$_8$ reais.

---

### Exercícios

**a)** (175)$_{10}$ = (257)$_8$

**b)** (1253)$_{10}$ = (2345)$_8$

**c)** (464)$_{10}$ = (720)$_8$

**d)** (3162)$_{10}$ = (6132)$_8$

**e)** (86)$_{10}$ = (126)$_8$

**f)** (2296)$_{10}$ = (4370)$_8$

---

## Conversão da base Decimal para a base Hexadecimal

- Método igual ao visto anteriormente, mas neste caso, faremos sucessivas divisões por 16, até que o valor encontrado seja 0.
- Cada valor encontrado como sendo o resto, corresponderá a cada dígito hexadecimal.
- O primeiro resto encontrado, corresponderá ao dígito menos significativo.
- O último resto encontrado, corresponderá ao dígito mais significativo.
- Como escrevo (2748)$_{10}$ em Hexadecimal?

![](../imagens/aula-13-04.png)

- Concluímos então que: (2748)$_{10}$ equivale a (ABC)$_{16}$

---

### Exercícios

**a)** (6779)$_{10}$ = (1A7B)$_{16}$

**b)** (11898)$_{10}$ = (2E7A)$_{16}$

**c)** (967)$_{10}$ = (3C7)$_{16}$

**d)** (12660)$_{10}$ = (3174)$_{16}$

**e)** (596)$_{10}$ = (254)$_{16}$

**f)** (51931)$_{10}$ = (CADB)$_{16}$

**g)** (1197)$_{10}$ = (4AD)$_{16}$

**h)** (3868)$_{10}$ = (F1C)$_{16}$

**i)** (235)$_{10}$ = (EB)$_{16}$

**j)** (2671)$_{10}$ = (A6F)$_{16}$

---

## Conversão entre outras bases – Octal/Binário – Binário/Octal

- Como vimos o sistema Octal, tem base 8, enquanto o binário base 2.
- Desta forma, podemos estabelecer a seguinte relação: 8 = 2³
- 7 é o maior valor Octal possível.
- Sendo assim, para formarmos 1 dígito octal, precisamos de 3 dígitos binários.
- Isto porque: 2² + 2¹ + 2$^0$ → 4 + 2 + 1 → 7
- Tomando como o exemplo o número octal: 275
- Se como dissemos anteriormente, cada dígito octal, corresponde a 3 dígitos binários, então precisaremos de 9 dígitos binários.
- 3 para representar o dígito 2;
- 3 para representar o dígito 7;
- 3 para representar o dígito 5.

![](../imagens/aula-13-05.png)

- De acordo com a notação posicional, a base terá as seguintes potências:

![](../imagens/aula-13-06.png)

- O que significa dizer que cada dígito binário terá o seguinte valor final:

![](../imagens/aula-13-07.png)

- Agora, o que precisamos fazer é preencher os dígitos binários, utilizando a mesma regra que utilizamos anteriormente nos exercícios com as tabelas ASCII e EBCDIC.
- Para cada grupo de 3 dígitos binários, começamos do binário mais significativo (2²=4) e vamos para o menos significativo (2$^0$=1), verificando se devemos validar aquele valor (atribuindo 1), ou invalidar (atribuindo 0).
- Feito isso é só juntar todos os dígitos binários e a conversão estará terminada.

![](../imagens/aula-13-08.png)

- Devemos então escrever todos os dígitos binários num só número.
- Zero(s) a esquerda deve(m) ser desprezado(s).

![](../imagens/aula-13-09.png)

- Concluímos então que: (275)$_8$ equivale a (10111101)²
- E como convertemos de Binário para Octal?
- Fazendo algo similar, porém, na ordem invertida.
- Como cada 3 dígitos binários equivalem a um dígito octal, precisamos separar os binários em grupos de 3, da direita para esquerda.
- Se faltar(em) dígito(s), deve-se completar com zero(s).
- Tomando como o exemplo o número binário que acabamos de encontrar:

![](../imagens/aula-13-10.png)

- Depois da separação basta aplicar o valor que cada dígito binário representa, de acordo com a sua posição.
- É o mesmo método que efetuamos na conversão Binário/Decimal, porém, neste caso, deve reiniciar o valor das potências a cada grupo de 3 dígitos encontrados.

![](../imagens/aula-13-11.png)

- Concluímos então que: (10111101)² equivale a (275)$^8$
- Podemos também fazer de forma mais simples:
- Separamos os dígitos de 3 em 3 da mesma forma, que anteriormente (completando com zero(s) se necessário);
- Aplicamos os valores máximos que cada um dos dígitos pode assumir, devido a notação posicional;
- Somamos os valores.

![](../imagens/aula-13-12.png)

---

## Conversão entre outras bases: Hexadecimal/Binário — Binário/Hexadecimal

- Como vimos o sistema Hexadecimal, tem base 16, enquanto o binário base 2.
- Desta forma, podemos estabelecer a seguinte relação: 16 = 2$^4$
- 15 é o maior valor Hexadecimal possível.
- Sendo assim, para formarmos 1 dígito hexa, precisamos de 4 dígitos binários.
- Isto porque: 2³ 2² 2¹ 2$^0$ → 8 + 4 + 2 + 1 → 15
- Tomando como o exemplo o número hexadecimal: 3AF
- Se como dissemos anteriormente, cada dígito hexa, corresponde a 4 dígitos binários, então precisaremos de 12 dígitos binários
- 4 para representar o dígito 3.
- 4 para representar o dígito A.
- 4 para representar o dígito F.

![](../imagens/aula-13-13.png)

- De acordo com a notação posicional, a base terá as seguintes potências:

![](../imagens/aula-13-14.png)

- O que significa dizer que cada dígito binário terá o seguinte valor final:

![](../imagens/aula-13-15.png)

- Agora, o que precisamos fazer é preencher os dígitos binários, utilizando a mesma regra que utilizamos anteriormente nos exercícios com as tabelas ASCII e EBCDIC.
- Para cada grupo de 4 dígitos binários, começamos do binário mais significativo (2³ = 8) e vamos para o menos significativo (2$^0$ = 1), verificando se devemos validar aquele valor (atribuindo 1), ou invalidar (atribuindo 0).
- Feito isso é só juntar todos os dígitos binários e a conversão estará terminada.

![](../imagens/aula-13-16.png)

- Devemos então escrever todos os dígitos binários num só número.
- Zero(s) a esquerda deve(m) ser desprezado(s).

![](../imagens/aula-13-17.png)

- Concluímos então que: (3AF)$_{16}$ equivale a (1110101111)$_2$
- E como convertemos de Binário para Hexadecimal?
- Fazendo algo similar, porém, na ordem invertida.
- Como cada 4 dígitos binários equivalem a um dígito hexadecimal, precisamos separar os binários em grupos de 4, da direita para esquerda.
- Se faltar(em) dígito(s), deve-se completar com zero(s).
- Tomando como o exemplo o número binário que acabamos de encontrar:

![](../imagens/aula-13-18.png)

- Depois da separação basta aplicar o valor que cada dígito binário representa, de acordo com a sua posição.
- É o mesmo método que efetuamos na conversão Binário/Decimal, porém, neste caso, deve reiniciar o valor das potências a cada grupo de 4 dígitos encontrados.

![](../imagens/aula-13-19.png)

- Concluímos então que: (1110101111)$_2$ equivale a (3AF)$_{16}$
- Podemos também fazer de forma mais simples (como fizemos c/o octal):
- Separamos os dígitos de 4 em 4 da mesma forma, que anteriormente (completando com zero(s) se necessário).
- Aplicamos os valores máximos que cada um dos dígitos pode assumir, devido a notação posicional.
- Somamos os valores.

![](../imagens/aula-13-20.png)

## Conversão entre outras bases: Hexadecimal/Octal – Octal/Hexadecimal

- A conversão entre as bases Octal/Hexa e Hexa/Octal, passa de forma intermediária pela conversão destas bases, para a base binária.
- Sendo assim, vamos tomar como exemplo o número octal (275)$_8$
- Se quisermos converter este número para hexadecimal, devemos primeiro convertê-lo para binário e daí para hexadecimal.

![](../imagens/aula-13-21.png)

- Agora temos que separar o binário encontrado a cada 4 dígitos:

![](../imagens/aula-13-22.png)

![](../imagens/aula-13-23.png)

- Concluímos então que: (275)$_8$ equivale a (BD)$_{16}$
- Da mesma forma, devemos proceder na conversão de um hexadecimal para octal.
- Sendo assim, vamos tomar como exemplo o número hexadecimal (3AF)$_{16}$
- Se quisermos converter este número para octal, devemos então, primeiro convertê-lo para binário e daí para octal.

![](../imagens/aula-13-24.png)

- Agora temos que separar o binário encontrado a cada 3 dígitos:

![](../imagens/aula-13-25.png)

![](../imagens/aula-13-26.png)

- Concluímos então que: (3AF)$_{16}$ equivale a (1657)$_8$

---

---

[← Sistema de Numeração I](12-sistema-de-numeracao-i.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Prova A1 →](14-prova-a1.md)
