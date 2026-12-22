# Prova A1

> 💻 **Programação de Soluções Computacionais** · Aula 26 de 32  
> 📅 19/10/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-26-prova-a1.pdf)

**Exercício 1 —** Algoritmos são sequências finitas de passos bem definidos que resolvem um problema específico. As estruturas de decisão componentes cruciais dos algoritmos que permitem ao programador controlar o fluxo de execução do programa com base em condições lógicas. Estas estruturas são essenciais para a tomada de decisões dentro de um programa de computador. A estrutura de decisão mais básica é o “if-else”, que permite que um programa execute diferentes blocos de código dependendo de uma condição lógica. Além disso, existem as estruturas de repetição, como o “for” e o “while”, que também dependem de decisões lógicas para controlar a repetição de um bloco de código.

Com base no texto e nos conceitos básicos de programação, responda às seguintes questões.

**a)** Descreva o funcionamento da estrutura de decisão “if-else” e forneça um exemplo prático de situação em que essa estrutura é utilizada em programa.

**b)** Compare e contraste as estruturas de decisão “for” e “while” em termos de funcionamento e em que situações cada uma delas é mais adequada.

**c)** Por que é importante que um programador compreenda bem as estruturas de decisão ao desenvolver software? Dê exemplos de como uma má compreensão dessas estruturas pode levar a problemas em um programa.

***a)** if-else são parâmetros de condições eles significam se e caso contrário, eles checam se a condição é verdadeira ou falsa e tratam ela de acordo, por exemplo se a condição for verdadeira de acordo com o if o bloco de código if será executado caso contrário (else), o bloco do else será executado. Exemplo simples de utilização de if else:*

```java
int nota = 10;
if (idade >= 7) {
 System.out.println("Aprovado");
} else {
 System.out.println("Reprovado");
}
```

***b)** Situações para escolher entre “for” e “while”:*

- *"for" é pra quando souber o número de iterações antecipadamente e quiser percorrer uma sequência de elementos.*
- *"while" é pra quando não souber o número de iterações antecipadamente e quiser que o loop continue enquanto uma condição específica for verdadeira.*
- *Tem que ter cuidado com loops "while" para evitar loops infinitos. Se certifique de que a condição de parada seja alcançada em algum momento.*
- *Não se esqueça de que as estruturas "for" e "while" podem muitas vezes ser usadas de forma intercambiável, mas a escolha entre elas depende das necessidades específicas do seu programa e da clareza do código.*

*Resumindo, "for" é ideal quando o número de iterações é conhecido antecipadamente, enquanto "while" é adequado quando o loop deve continuar até que uma condição específica seja atendida,
independentemente do número de iterações. Ambas as estruturas têm seus usos e podem ser aplicadas de maneira flexível em diversos cenários de programação.*

***c)** Compreender adequadamente as estruturas de tomada de decisão é fundamental para qualquer programador, pois elas são a base lógica de qualquer programa. Essas estruturas permitem que o programa faça escolhas e execute várias ações com base em diferentes condições. Exemplos básicos de erros que programadores cometem quando não entendem direito como funciona por exemplo é a estruturas de loops, é muito comum acabarem desenvolvendo um loop infinito sem escape. Outro erro comum é usar outro if no lugar do else. Um outro erro comum também é usar switchs de forma incorreta.*

---

**Exercício 2 —** A Programação Orientada a Objetos (POO) é um paradigma de programação que se baseia na organização de um software em objetos, que são instâncias de classes. Cada objeto possui atributos e métodos que encapsulam seu estado e comportamento. A POO promove a reutilização de código, modularidade e abstração, tornando o desenvolvimento de software mais eficiente e compreensível. Em POO, alguns conceitos básicos incluem a classe e o objeto, que é uma instância de uma classe. Além disso, a herança permite que uma classe herde atributos e métodos de outra, promovendo a reutilização de código. O polimorfismo permite que objetos de diferentes classes sejam tratas de maneira uniforme, simplificando o código.

Com base no texto e nos conceitos de POO, responda:

**a)** Descreva o conceito de classe em POO e forneça um exemplo de uma classe simples que você poderia criar em um programa. Cite suas principais características.

**b)** Como a herança é utilizada em POO? Dê um exemplo de como a herança pode ser aplicada para criar uma hierarquia de classes.

***a)** Uma classe é um dos conceitos fundamentais em POO. Ela é uma estrutura que representa um tipo de objeto, definindo suas propriedades (atributos) e comportamentos (métodos). As classes são como moldes ou plantas baixas que descrevem como os objetos de um determinado tipo serão criados e operarão em um programa. Principais características de uma classe:*

- *Atributos: Uma classe define os atributos, também conhecidos como variáveis de instância, que representam as características ou estados dos objetos dessa classe. Os atributos são as informações que um objeto da classe contém.*
- *Métodos: Métodos são funções ou procedimentos associados à classe que definem o comportamento dos objetos dessa classe. Eles descrevem as ações que um objeto pode realizar ou as operações que podem ser realizadas em seus atributos.*
- *Encapsulamento: As classes podem encapsular atributos e métodos, o que significa que eles podem definir o acesso a essas informações. Isso ajuda a controlar quem pode ler ou modificar os atributos e como os métodos podem ser usados.*
- *Herança: As classes podem herdar atributos e métodos de outras classes, formando uma hierarquia. Isso permite reutilização de código e a criação de classes mais específicas com base em classes mais gerais.*
- *Polimorfismo: O polimorfismo permite que objetos de classes diferentes sejam tratados de maneira semelhante. Isso é alcançado por meio da sobrescrita de métodos em classes derivadas (subclasses).*
- *Instância de objetos: Para usar uma classe, você cria instâncias de objetos dessa classe. Cada instância é um exemplo individual da classe e tem seus próprios valores de atributos.*

*Usando um exemplo simples de classe de carros:*

```java
public class veiculo {
 private String marca;
 private String modelo;
 private String ano;
 public void acelerar {
 System.out.println("O veículo acelera.");
 }
 public void frear {
 System.out.println("O veículo freia.");
}
```

***b)** A herança em POO ocorre quando uma nova classe de objetos pode ser criada e começa com as características de uma classe que já existe. No geral, a herança busca promover a reutilização de código, deixar o código mais completo. Um exemplo é:*

```java
// Classe base (superclasse)
class Animal {
 String nome;
 int idade;
 public Animal(String nome, int idade) {
 this.nome = nome;
 this.idade = idade;
 }
 public void emitirSom() {
 System.out.println("O animal faz um som.");
 }
}
// Subclasse que herda de Animal
class Cachorro extends Animal {
 public Cachorro(String nome, int idade) {
 super(nome, idade); // Chama o construtor da superclasse
 }
 // Sobrescreve o método emitirSom da superclasse
 public void emitirSom() {
 System.out.println("O cachorro late.");
 }
}
public class ExemploHeranca {
 public static void main(String[] args) {
 Cachorro meuCachorro = new Cachorro("Rex", 3);
 meuCachorro.emitirSom(); // Chama o método de Cachorro
	 }
}
```

---

---

[← Banco de Dados](25-banco-de-dados.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Interfaces Gráficas →](27-interfaces-graficas.md)
