# Vetores

> 💻 **Programação de Soluções Computacionais** · Aula 29 de 32  
> 📅 30/10/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-29-vetores.pdf)

#### Objetivos

- Compreender o conceito de vetores.
- Conhecer os vetores em Java.
- Conhecer o uso do “*for*” como “*for-each*”.
- Compreender a String como um análogo aos vetores.

---

## Vetores

- O que é um vetor?
    - Estrutura que armazena sequência de dados.
    - Analogia?
    
    ![](../imagens/aula-29-01.png)
    
- Diferença pro Excel.
    - Só podemos guardar um único tipo de dado.
    - Temos qual o tamanho antecipadamente.
- Há dois jeitos de criar vetores.
    - **Declaração direta:** todos os valores conhecidos.
    - **Declaração postergada:** não conhece os valores.

---

#### Declaração Direta

- Método mais simples
    - Precisamos conhecer todos os valores antes.
- Formato:
    
    ```java
    tipo [] nome = {v1, v2, … vn};
    ```
    
- Exemplo:
    
    ```java
    int[] umVetor = {1, 2, 4, 8};
    ```
    
- Como isso fica na memória?
    
    
    | Índice | 0 | 1 | 2 | 3 |
    | --- | --- | --- | --- | --- |
    | Conteúdo | 1 | 2 | 4 | 8 |
- Como acessar os dados desse vetor?
    
    ```java
    int x = umVetor [0];
    System.out.println(umVetor[2]);
    ```
    
- E se eu indicar um índice inexistente?
    - Vai dar um problemão!

---

#### Declaração Postergada

- Método mais comum.
    - Não conheço os dados na declaração.
- Formato:
    
    ```java
    tipo [] nome = new tipo [tamanho];
    ```
    
- Exemplo:
    
    ```java
    int [] umVetor = new int[4];
    ```
    
- Como isso fica na memória?
    
    
    | Índice | 0 | 1 | 2 | 3 |
    | --- | --- | --- | --- | --- |
    | Conteúdo | ? | ? | ? | ? |
- Como guardar dados nesse vetor?
    
    ```java
    umVetor[1] = 100;
    ```
    
- Como guardar dados nesse vetor?
    
    
    | Índice | 0 | 1 | 2 | 3 |
    | --- | --- | --- | --- | --- |
    | Conteúdo | ? | 100 | ? | ? |
    
    ```java
    umVetor [1] = 100;
    umVetor [3] = 55;
    ```
    
    | Índice | 0 | 1 | 2 | 3 |
    | --- | --- | --- | --- | --- |
    | Conteúdo | ? | 100 | ? | 55 |
- Como acessar os dados desse vetor?
    
    ```java
    int x = umVetor[3];
    System.out.println(umVetor[2]);
    ```
    

---

#### Tamanho dos Vetores

- Como vimos, é importante saber o tamanho!
- “atributo” length!
    
    ```java
    int [] umVetor = {1, 2, 4, 8};
    int tamanho = umVetor.length;
    System.out.println(tamanho);
    ```
    

| Índice | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Conteúdo | 1 | 2 | 4 | 8 |

---

### Percorrendo os Elementos de um Vetor

#### Imprimindo um Vetor

- Existem várias formas…
    - Desde a manual (imprimir um por um).
    - Passando pelo for…
    
    ```java
    int [] v = {1, 2, 4, 8};
    for (int i=0; i < v.length; i=i+1) {
    System.out.println(v[i]);
    }
    ```
    
- Existem várias formas…
    - “for each”
    
    ```java
    int [] v = {1, 2, 4, 8};
    for (int n : v) {
    System.out.println(n);
    }
    ```
    
- Limitação?
    - Não serve para mudar o vetor (só imprimir).

---

### Copiando um Vetor

- Processo simples:
    
    ```java
    int [] v1 = {1, 2, 4, 8};
    int [] v2 = new int[4];
    
    for (int i=0; i < v1.length; i=i+1) {
    	v2[i] = v1[i];
    }
    ```
    
- Alternativa:
    
    ```java
    int [] v1 = {1, 2, 4, 8};
    int [] v2;
    
    v2 = Arrays.copyOf(v1, v1.length);
    ```
    
- Limitação
    - Sempre do início ao “comprimento”.
    - Vetor destino sempre terá o tamanho indicado.

---

### Paralelo entre String e Vetor

#### Métodos da Classe String

- String tmp = “abacate”;
    
    
    | Índice | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | Conteúdo | a | b | a | c | a | t | e |
    - `tmp.length()`
    - `tmp.charAt(pos)`
- Imagine imprimir letra por letra…!

---

### Matrizes

- Mais parecido com o Excel:
    - Linhas e colunas.
        
        ![](../imagens/aula-29-02.png)
        

---

#### Criando uma Matriz

- Método mais simples.
    - Precisa conhecer todos os valores antes.
- Formato:
    
    ```java
    tipo [][] nome = {
        {u1, u2, …, un},
        {v1, v2, …, vn},
        …
        {w1, w2, …, wn} 
    };
    ```
    
- Exemplo:
    
    ```java
    int [] matrix = {
        {1, 2, 3}, {2, 4, 8} };
    ```
    
- Como isso fica na memória?
    
    
    |  | 0 | 1 | 2 |
    | --- | --- | --- | --- |
    | 0 | 1 | 2 | 3 |
    | 1 | 2 | 4 | 8 |
- Como acessar?
    
    ```java
    int x = matrix [1][2];
    System.out.println(matrix[1][2]);
    ```
    

---

---

[← Normalização de Dados](28-normalizacao-de-dados.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Linkando SQL ao NetBeans →](30-linkando-sql-ao-netbeans.md)
