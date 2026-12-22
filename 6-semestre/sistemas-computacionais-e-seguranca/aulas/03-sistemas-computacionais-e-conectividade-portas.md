# Sistemas Computacionais e Conectividade Portas Lógicas

> 🔐 **Sistemas Computacionais e Segurança** · Aula 3 de 9  
> 📅 02/09/2025 · 👤 Inês Brosso  
> 📎 [Material da aula (PDF)](../materiais/aula-03-sistemas-computacionais-e-conectividade.pdf)

## **Portas Lógicas: O Básico da Eletrônica Digital**

- Antigamente, a eletrônica resolvia seus problemas com sistemas analógicos. Mas com a evolução da tecnologia, a **eletrônica digital** passou a ser a principal solução. Computadores, processadores e sistemas de controle, por exemplo, usam um pequeno conjunto de circuitos lógicos básicos, chamados de **portas lógicas**.
- Uma porta lógica é um **circuito eletrônico**, a unidade mais fundamental de um sistema de computação. A combinação de milhões desses elementos é o que forma o hardware do sistema, como a CPU e a memória.
- Elas são circuitos criados para receber um ou mais bits (sinais binários de 0 ou 1) na entrada e, com base em uma regra lógica, fornecer um sinal de saída. Embora seja possível imaginar muitas portas diferentes, existem 3 tipos elementares que, quando combinadas, podem criar praticamente qualquer lógica digital:
    - **Porta AND** (E).
    - **Porta OR** (OU).
    - **Porta NOT** (NÃO).

---

### **Tabela Verdade e a Lógica Binária**

Toda operação lógica trabalha com dois valores:

- **0 (Falso)** e **1 (Verdadeiro)**. Para entender como uma porta lógica se comporta, usamos a **Tabela Verdade**. Ela é uma tabela que lista todas as combinações possíveis de valores de entrada e o resultado correspondente na saída.
- Se um circuito tem **n** entradas, sua tabela verdade terá $2^n$ linhas, uma para cada combinação de valores.

---

## **As 3 Portas Lógicas Elementares**

### **1. Função E (AND)**

A função AND realiza a "multiplicação booleana". Um exemplo simples é um circuito com chaves em série. A lâmpada só acenderá (saída 1) se todas as chaves estiverem fechadas (todas as entradas 1).

![](../imagens/aula-03-01.png)

- **Lógica:** A saída é **1 (Verdadeiro) somente se TODAS as entradas forem 1**.
- **Representação:** $S=A⋅B$

- **Símbolo:**

![](../imagens/aula-03-02.png)

- **Tabela Verdade:**
    
    
    | A | B | A ⋅ B |
    | --- | --- | --- |
    | 0 | 0 | 0 |
    | 0 | 1 | 0 |
    | 1 | 0 | 0 |
    | 1 | 1 | 1 |

**Mais de uma entrada:** Uma porta AND pode ter várias entradas. A saída será 1 somente se todas as N entradas forem 1.

---

### **2. Função OU (OR)**

A função OR realiza a "soma booleana". Imagine um circuito com chaves em paralelo. A lâmpada acenderá se pelo menos uma chave estiver fechada.

![](../imagens/aula-03-03.png)

- **Lógica:** A saída é **0 (Falso) somente se TODAS as entradas forem 0**.
- **Representação:** $S=A+B$.
    - **Importante:** Na Álgebra Booleana, 1+1=1, já que só existem os valores 0 e 1.

- **Símbolo:**

![](../imagens/aula-03-04.png)

- **Tabela Verdade:**

| A | B | A + B |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

**Mais de uma entrada:** Uma porta OR também pode ter várias entradas. A saída será 0 somente se todas as N entradas forem 0.

---

### **3. Função NÃO (NOT) - Inversor**

A função NOT é o inversor. Ela recebe apenas uma entrada e inverte o seu valor.

- **Lógica:**
    - Se a entrada for 0, a saída é 1.
    - Se a entrada for 1, a saída é 0.
- **Representação:** $S=A$.

- **Símbolo:**
    
    ![](../imagens/aula-03-05.png)
    

- **Tabela Verdade:**
    
    
    | A | Ā |
    | --- | --- |
    | 0 | 1 |
    | 1 | 0 |

---

### **Outras Portas Lógicas (Combinações)**

As portas lógicas básicas podem ser combinadas para criar novas funções.

| Porta | Combinação | Lógica | Símbolo | Descrição |
| --- | --- | --- | --- | --- |
| **NAND (NÃO E)** | Combina a Porta E com a Porta NÃO. | A saída é | **0 SOMENTE se todas as entradas forem 1**. | Símbolo da Porta AND com um pequeno círculo (bolha) na saída. |
| **NOR (NÃO OU)** | Combina a Porta OU com a Porta NÃO | A saída é | **1 SOMENTE se todas as entradas forem 0**. | Símbolo da Porta OR com um pequeno círculo (bolha) na saída. |
| **XOR (OU Exclusivo)** | Não é uma combinação simples, mas tem uma lógica própria. | A saída é | **1 quando as entradas são DIFERENTES** e 0 quando são iguais | Símbolo da Porta OR com uma linha curva extra na entrada. |

---

## **Circuitos Gerados por Expressões Booleanas**

É possível desenhar um circuito lógico a partir de uma expressão booleana. Para isso, siga a ordem de prioridade, como na matemática:

1. **Parênteses:** `()`
2. **Multiplicação:** `.` (Função AND)
3. **Soma:** `+` (Função OR)

**Exemplo:** Desenhar o circuito para a expressão $S=(A+B)⋅C⋅(B+D)$.

1. Primeiro, resolva os parênteses. A soma $A+B$ é uma porta OU. A soma $B+D$ também é uma porta OU.
2. Em seguida, a expressão completa é uma multiplicação: $(A+B)⋅C⋅(B+D)$. A multiplicação é uma porta E. As entradas dessa porta E serão os resultados dos parênteses e a variável C.
3. O resultado final é o circuito que você vê na **Imagem da Página 62**, que representa a expressão completa.

---

---

[← Arquitetura e Organização de Sistemas Computarizadores](02-arquitetura-e-organizacao-de-sistemas.md) | [📚 Sistemas Computacionais e Segurança](../README.md) | [Arquiteturas Computacionais, Memória e Processador →](04-arquiteturas-computacionais-memoria-e-processador.md)
