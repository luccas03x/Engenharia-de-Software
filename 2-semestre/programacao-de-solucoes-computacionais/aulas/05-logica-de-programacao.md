# Lógica de Programação

> 💻 **Programação de Soluções Computacionais** · Aula 5 de 32  
> 📅 29/08/2023 · 👤 Danilo de Souza  
> 📎 [Material da aula (PPTX)](../materiais/aula-05-logica-de-programacao.pptx)

## Definições

- **Lógica:** Raciocínio realizado de acordo com princípios muito bem definidos e considerados válidos, verdadeiros.
- **Algoritmo:** Sequência de passos finita construída com o objetivo de solucionar um problema.
- **Linguagem de Programação:** Ferramenta que permite que um algoritmo seja expresso de modo que o computador seja capaz de entendê-lo e executá-lo.

---

## Exemplos de Algoritmo

**Algoritmo** (sequência de passos) para fritar um ovo.

1. Pegar frigideira, ovo, óleo e sal.
2. Colocar óleo na frigideira.
3. Acender o fogo.
4. Colocar a frigideira no fogo.
5. Esperar o óleo esquentar.
6. Colocar o ovo.
7. Retirar quando pronto.

**Algoritmo** (sequência de passos) para trocar uma lâmpada.

1. Se (lâmpada estiver fora do alcance) pegar a escada.
2. Pegar a lâmpada.
3. Se (lâmpada estiver quente) pegar pano.
4. Tirar lâmpada queimada.
5. Colocar lâmpada boa.

**Algoritmo** (sequência de passos) para fazer uma prova.

1. Ler a prova.
2. Pegar a caneta.
3. Enquanto (houver questão em branco) e (tempo não terminou) faça.
    1. Se (souber a resposta para uma questão) resolvê-la.
    2. Senão pular para outra ainda não avaliada.
4. Entregar a prova.

---

## Conceitos Fundamentais para a Programação de Computadores

- Memória é dividida em pequenos blocos, cada qual com o seu endereço.
- Podemos guardar dados na memória para manipulação posterior.
- Quando programamos utilizamos as variáveis para guardar dados na memória.

![](../imagens/aula-05-01.png)

---

## Banco de registradores

- Banco de registradores bloco de memória parecido com a memória RAM, porém menor e muito mais rápido.
- Disponibiliza os dados mais rápido que a memória, impedindo que a CPU fique ociosa.

![](../imagens/aula-05-02.png)

---

## Linguagem de máquina

- A tabela específica três comando para a CPU.

| Comando | Finalidade | Como utilizar? |
| --- | --- | --- |
| load | Transportar um dado da memória para o banco de registradores. | 1001 |
| store | Transportar um dado do banco de registradores para a memória. | 1101 |
| add | Somar dois valores | 1111 |

- Processamento da soma dois números
    
    1001 001 001
    1001 011 010
    1111 001 010 100
    1100 100 110
    
- Exemplo da soma de dois números:

![](../imagens/aula-05-03.png)

---

## Java

![](../imagens/aula-05-04.png)

Java é uma linguagem compilada e interpretada.

**JDK** (*Java Development Kit*) — Contém as ferramentas necessárias para o desenvolvimento e execução de programas em Java.

**JVM** (*Java Runtime Environment*) — Inclui a JVM, bibliotecas (código escrito previamente e reutilizável) entre outras coisas que viabilizam a execução de aplicativos Java.

---

### **Links fundamentais para todo desenvolvedor Java**

- **Download do JDK** (Você precisa desse para programar em Java)
    
    [https://www.oracle.com/java/technologies/javase-jdk13-downloads.html](https://www.oracle.com/java/technologies/javase-jdk13-downloads.html)
    
- **Especificação da linguagem e plataforma**
    
    [https://docs.oracle.com/javase/specs/](https://docs.oracle.com/javase/specs/)
    
- **The Java Tutorials**
    
    [https://docs.oracle.com/javase/tutorial/](https://docs.oracle.com/javase/tutorial/)
    
- **Javadoc**
    
    [https://docs.oracle.com/en/java/javase/13/docs/api/index.html](https://docs.oracle.com/en/java/javase/13/docs/api/index.html)
    

---

---

[← Algoritmos pt. 2](04-algoritmos-pt-2.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Entrada e Saída de Dados →](06-entrada-e-saida-de-dados.md)
