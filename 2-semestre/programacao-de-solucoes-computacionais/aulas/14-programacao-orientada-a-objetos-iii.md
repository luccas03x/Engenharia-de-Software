# Programação Orientada a Objetos III

> 💻 **Programação de Soluções Computacionais** · Aula 14 de 32  
> 📅 20/09/2023 · 👤 Sonia Santana  
> 📎 [Material da aula (PDF)](../materiais/aula-14-programacao-orientada-a-objetos-iii.pdf)

## Conceitos:

- Classe.
- Atributos.
- Métodos.
- Objetos.
- Construtores.
- Parâmetros de visibilidade.
- Encapsulamento.
- Sobrecarga de método.

---

## Java

Java é uma linguagem de programação orientada a objetos em que o **principal bloco de construção de todos os sistemas de software é a classe**. Sob essa perspectiva, os dados e os processos fazem parte, ou são encapsulados, nesse elemento básico de programação.

---

### Estrutura de um Programa em Java

![](../imagens/aula-14-01.png)

---

### Estrutura de uma classe genérica em Java

![](../imagens/aula-14-02.png)

---

### Classe + Atributos

![](../imagens/aula-14-03.png)

---

### Estrutura Básica de um Programa em Java

![](../imagens/aula-14-04.png)

---

## Declaração de Variáveis

- <tipo> <declaração1>, … , <declaração n>.
    - <tipo> tipo de variáveis
- <declaração>
    - Sintaxe: <nomeVariável> = <inicialização>.
    - Nome da variável usualmente inicia com minúsculas.
    - <inicialização> corresponde a uma expressão com o valor inicial da variável.

---

## Tipos de Dados Simples

![](../imagens/aula-14-05.png)

---

### Tipo String

- String é uma classe.
- Valores tipo strings são instâncias desta classe.
- Tipo de classe especial onde instância pode ser declarada como tipos simples:
    - Ex: String nome = “Asdrubal”;
- Comparação.
    - <string>.equals(<string2>)
    - <string1>.equalsIgnoreCase(<string2>)

---

## Saída de Dados — Console

- System.out.print(<expressão>)
    - Imprime no console e mantém o cursor na mesma linha.
- System.out.print(<expressão>)
    - Imprime no console e pula para a próxima linha.
- Constante string entre **aspas dupla**.
- Outros elementos devem ser concatenados usando “**+**”.

---

## Classe Scanner

- Finalidade de facilitar a entrada de dados no modo Console.
- Para fazer essa ação na prática, é necessário criar um objeto do tipo Scanner que passa como argumento o objeto *System.in*.
- Exemplo:
    - Scanner sc1 = new Scanner (System.in).

![](../imagens/aula-14-06.png)

![](../imagens/aula-14-07.png)

---

## Entrada de Dados — Console

- Sequência de instruções
    - Criação do objeto de entrada de dados.
        - Scanner <entrada> = new Scanner (System.in).
    - Para cada leitura teclado.
        - teclado.nextLine()
    - Função nextLine() retorna String.

---

---

[← Comandos Git](13-comandos-git.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Programação Orientada a Objetos →](15-programacao-orientada-a-objetos.md)
