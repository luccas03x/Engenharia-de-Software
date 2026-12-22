# Sistemas Lineares I

> 🧲 **Modelagem e Simulação de Sistemas Elétricos e Magnéticos** · Aula 3 de 10  
> 📅 05/09/2024 · 👤 Daniela Gomes  
> 📎 [Material da aula (PDF)](../materiais/aula-03-sistemas-lineares-i.pdf)

## Sistemas Lineares

- Três irmãos, Paula, Júlia e André, ao confrontarem suas contas de telefone celular, ficaram curiosos em saber quanto custou um minuto de cada tipo de ligação realizada. As três contas apresentam ligações para telefones fixo e móveis, e ligações internacionais para Buenos Aires, onde moram seus primos.
- A tabela informa o tempo (em minuto) das ligações que cada um efetuou e o valor correspon-dente da conta, já descontado o preço da assinatura.
    
    
    |  | Fixo | Móvel | Internacional | Valor (R$) |
    | --- | --- | --- | --- | --- |
    | Paula | 10 min | 6 min | 2 min | 12,20 |
    | Júlia | 14 min | 4 min | 3 min | 13,40 |
    | André | 8 min | 5 min | 5 min | 14,70 |
- Vamos denominar x, y e z os preços do minuto de ligação para telefones fixos, para telefones móveis e para Buenos Aires, respectivamente:
    - A conta de Paula é dada por: $10x + 6y + 2z = 12,20$
    - A conta de Júlia é dada por: $14x + 4Y + 3z = 13,40$
    - A conta de André é dada por: $8x + 5y + 5z = 14,70$
- As três equações acima constituem um exemplo de sistema linear.

---

### Equação Linear

- As equações que obtivemos têm muitas coisas em comum. Vamos analisar por
exemplo a equação:
    
    $$
    10x + 6y + 2z = 12,20
    $$
    
    - É uma equação de 1º grau.
    - Os três termos do 1º membro são de 1º grau.
    - O termo do segundo membro é de grau zero (independe de qualquer variável).
    - Uma equação desse tipo é chamada de equação linear.
- De maneira geral, se $a_1$, $a_2$, $a_3$, …, $a_n$, $b$ são constantes reais e $x_1$, $x_2$, $x_3$, …, $x_n$ são variáveis reais, uma equação linear é do tipo:
    
    $$
    a_1x_1+a_2x_2+a_3x_3+... \space a_nx_n=b
    $$
    
    - $x_1$, $x_2$, $x_3$, …, $x_n$ são incógnitas.
    - $a_1$, $a_2$, $a_3$, …, $a_n$ são os coeficientes.
    - $b$ é o termo independente.
    - Note que, numa equação linear, os expoentes de todas as variáveis são sempre iguais a 1.

---

### Sistema Linear

Chama-se sistema linear a $n$ incógnitas um conjunto de duas ou mais equações lineares com $n$ incógnitas.

- **Sistema linear com 2 equações e 2 incógnitas (x, y):**
    
    $$
    \begin{cases}
    x+2y=3 \\ x-y=5 
    \end{cases}
    $$
    
- **Sistema linear com 3 equações e 4 incógnitas (x, y, z e t):**
    
    $$
    \begin{cases}
    2x-y+z-t=0 \\ x-2y+t=0 \\ 3x+y-2z=0
    \end{cases}
    $$
    

---

### Observação

Todo sistema linear pode ser representado na forma matricial.

$$
\begin{cases}
2x+y=3 \\ x-2y=0 \\ 5x+y=0
\end{cases}
$$

$$
A=\begin{pmatrix}
2 & 1 \\ 1 & -2 \\ 5 & 1
\end{pmatrix}
$$

  Matriz dos coeficientes

$$
X=\begin{pmatrix}
X \\ Y
\end{pmatrix}
$$

   Matriz das incógnitas

$$
B=\begin{pmatrix}
3 \\ 0 \\ 1
\end{pmatrix}
$$

 Matriz dos termos independentes

---

### Solução de um Sistema Linear

Uma solução de um sistema linear é um conjunto de valores que satisfaz ao mesmo tempo todas as equações do sistema linear.

- No sistema linear →

$$
\begin{cases}
x+y=5 \\ 2x-5=1
\end{cases}
$$

- (2, 3) é solução →

$$
\begin{cases}
2+3=5 \space (V) \\ 2.2-3=1 \space (V)
\end{cases}
$$

- (3, 2) não é solução →

$$
\begin{cases}
3+2=5 \space (V) \\ 2.3-2=1 \space (F)
\end{cases}
$$

---

### Sistema Linear Homogêneo

- Num sistema linear homogêneo, todas as equações são homogêneas (possui todos os coe-ficientes independentes nulos).
- Todo sistema linear homogêneo admite a solução nula (0, 0, 0, ..., 0), chamada de trivial.
- Um sistema homogêneo pode ter outras soluções além da trivial.

<u>**Exemplo:**</u>

- O sistema linear é homogêneo.

$$
\begin{cases}
x-2y=0 \\ -3x+6y=0
\end{cases}
$$

é homogêneo.

- (0, 0) é solução →

$$
\begin{cases}
0-2=0 \space (V)\\ -3+6=0 \space (V)
\end{cases}
$$

- (2, 1) também é solução →

$$
\begin{cases}
2-2.1=0 \space (V) \\ -3.2+6.1=0 \space (V) 
\end{cases}
$$

---

### Sistemas Equivalentes

- Dois ou mais sistemas que tenham exatamente as mesmas soluções são chamados sistemas equivalentes.

$$
\begin{cases}
2x+y=5 \\ x-y=1
\end{cases}
$$

$$
\begin{cases}
x+y=3 \\ 3x+y=7
\end{cases}
$$

- Ambos os sistemas são possíveis e determinados.
- A solução é a sequência (2, 1).

---

### Propriedades de Equivalência entre Sistemas

- Trocar de posição, entre si, duas equações do sistema.
- Multiplicar (ou dividir) os dois membros de uma equação do sistema por uma constante não-nula.
- Substituir uma equação pela soma, membro a membro, dela com outra equação, podendo ser am-bas multiplicadas, antes por uma constante real não-nula.

---

### Classificação de um Sistema Linear

Quanto ao número de soluções, um sistema pode ser possível e determinado, possível e indeter-minado ou impossível.

![](../imagens/aula-03-01.png)

---

### Sistema de Equações com Duas Incógnitas e Interpretação Gráfica

Em um plano cartesiano, as equações da forma $ax + by = c$, em que $a$ e $b$ são simultaneamente não nulos, definem uma reta. A solução de um sistema linear de duas equações e duas variáveis corres-ponde aos pontos comuns às retas relacionadas a essas equações.

<u>**Exemplo 1:**</u>

$$
\begin{cases}
3x-y=5 \\ x+y=7
\end{cases}
$$

- Na 1ª equação, $y = 3x – 5$
- Subst. na 2ª equação, $x + 3x – 5 = 7$ → $4x = 12$ → $x=3$
    - $y = 3x – 5$ →  $y = 3.3-5$  → $y = 4$
- Solução (3, 4)
- Um sistema linear pode ter **uma única solução**. No caso, ele é chamado **sistema** **possível e determinado (SPD)**.
- Veja a interpretação gráfica do sistema:
    
    ![](../imagens/aula-03-02.png)
    

<u>**Exemplo 2:**</u>

$$
\begin{cases}
x-3y=4 \\ -2x+6y=3
\end{cases}
$$

- Na 1ª equação, $x = 4 + 3y$
- Subst. na 2ª equação, $–2(4 + 3y) + 6y = 3$ → $–8 – 6y + 6y = 3$ → $0y = 11$
- Um sistema linear pode **não ter solução**. No caso, ele é chamado **sistema impossível (SI)**.
- Veja a análise geométrica do sistema:
    
    ![](../imagens/aula-03-03.png)
    

<u>**Exemplo 3:**</u>

$$
\begin{cases}
x-2y=-5 \\ -2x+4y=10
\end{cases}
$$

- Na 1ª equação, $x = 2y – 5$
- Subst. na 2ª equação, $–2(2y – 5) + 4y = 10$ → $–4y + 10 + 4y = 10$
- Um sistema linear pode ter **infinitas soluções**. No caso, ele é chamado **sistema possível e inde-terminado (SPI)**.
- Veja a análise gráfica do sistema:
    
    ![](../imagens/aula-03-04.png)
    

---

### Resumo (Equações com duas variáveis)

![](../imagens/aula-03-05.png)

---

---

[← Função Linear, Exponencial e Qua-drática](02-funcao-linear-exponencial-e-qua-dratica.md) | [📚 Modelagem e Simulação de Sistemas Elétricos e Magnéticos](../README.md) | [Sistemas Lineares II →](04-sistemas-lineares-ii.md)
