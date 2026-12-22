# Linguagem de Programação Java II

> 💻 **Programação de Soluções Computacionais** · Aula 12 de 32  
> 📅 18/09/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-12-linguagem-de-programacao-java-ii.pdf)

A Programação Orientada a Objetos tem três pilares:

- **Encapsulamento**.
- **Polimorfismo**.
- **Herança**.

---

## Encapsulamento

- Encapsulamento vem de encapsular, que em programação orientada a objetos significa separar o programa em partes, o mais isolado possível.
- O Encapsulamento serve para controlar o acesso aos tributos e métodos de uma classe.
- É uma forma eficiente de proteger os dados manipulados dentro da classe.
- Exemplo:

```java
public class Pessoa{
	private String nome;
	private String sobrenome;

	public String getNome(){
		return nome;
	}

	public void setNome(String n){
		nome = n;
	}

	public String getSobrenome(){
		return sobrenome;
	}

	public void setSobrenome(String s){
		sobrenome = s;
	}
```

---

## Herança

- A herança é um mecanismo da Orientação a Objetos que permite criar novas classes a partir de classes já existentes.
- Com a herança é possível criar classes derivadas, ou seja, subclasses.
- As subclasses herdam todas as características de suas superclasses, como suas variáveis e métodos.

**Classe Pessoa**

```java
public class Pessoa {
	public String nome;
	public int idade;
}
```

**Subclasse Pessoa**

```java
public class Aluno extends Pessoa {
	public String matricula;
}
```

---

## Polimorfismo

- De forma genérica, polimorfismo significa várias formas.
- Polimorfismo denota uma situação na qual um objeto pode se comportar de maneiras diferentes ao receber uma mensagem.
- Exemplos:

```java
abstract class Mamifero {
	public abstract double obterCotaDiariaDeLeite();
}

class Elefante extends Mamifero {
	public double obterCotaDiariaDeLeite(){
		return 20.0;
	}
}

class Rato extends Mamifero {
	public double obterCotaDiariaDeLeite(){
		return 0.5;
	}
}
```

```java
class Aplicativo {
	public static voide main (String args[]){
	System.out.printIn("Polimorfismo\n");
	Mamifero mamifero1 = new Elefante ();
	System.out.printIn("Cota diaria de leite do elefante:" + mamifero1.obterCotaDiariaDeLeite());
	Mamifero mamifero2 = new Rato();
	System.out.printIn("Cota diaria de leite do rato:" + mamifero2.obterCotaDiariaDeLeite());
	}
}
```

---

### Impressão de Dados em Java

- **Impressão em C/C++**
    
    cout << “texto”
    
    cout << var
    
    cout << “texto” << var
    
    cout << “texto” << endl
    

- **Em Java**
    
    System.out.print(”texto”)
    
    System.out.print(var)
    
    System.out.print(”texto” + var)
    
    System.out.printIn(”texto)
    

---

### Imprimindo em Java

- **Impressão em C/C++**
    - printf(”texto”)
    - printf (”texto%d\n”, var)

- **Em Java**
    - System.out.printf(”texto”)
    - System.out.printf(”texto%d\n”, var)

---

### Primeiro Programa Java

*UmPrograma.Java*

```java
package umprograma;

classUmPrograma {
	public static void main(String[] args) {
		System.out.printIn("Olá, mundo!");
	}
}
```

- **Reforçando**
    - **System.out** → “componente” que representa a saída do sistema.
    - **printIn** → método que “imprime” um texto.

---

## Tipos de Dados, Variáveis e Comentários

### Declarando Variáveis em Java

- Muito parecido com C/C++
- Linguagem **fortemente tipada.**
- tipoDeVariavel nomeDaVariavel
- Exemplo int idade:

```java
package outroprograma;

class OutroPrograma{
	public static void main (String[] args) {
		int idade;
		idade = 18;
		System.out.prinIn (idade);
	}
}
```

- Outro exemplo int idade:

```java
package outroprograma;

class OutroPrograma{
	public static void main (String[] args) {
		int idade;
		int outraIdade;

		idade = 18;
		outraIdade = 20;

		idade = outraIdade;
		System.out.prinln (idade);
	}
}
```

---

### Tipos de Dados em Java

Muito parecido com C/C++

| Tipo | Tamanho | Uso/Valores |
| --- | --- | --- |
| boolean | 1 bit | true / false |
| byte | 1 byte | inteiros de -127 a 128 |
| short | 2 bytes | inteiros de -32767 a 32768 |
| char | 2 bytes | códigos de caracteres (numéricos) -0 a 65535 |
| int | 4 bytes | inteiros (aprox. -2000000 a +2000000 |
| float | 4 bytes | ponto flutuante de simples precisão |
| long | 8 bytes | inteiros muito grandes |
| double | 8 bytes | ponto flutuante de dupla precisão |

---

### Atribuição de Valores a Variáveis

```java
boolean resultado = true;
char cMaiusculo = 'C';
byte b = 100;
short s = 10000;
int i = 100000;
long l = 100L
float f = 123.4f
double d = 123.4

int decimal = 26;
int hexadecimal = 0x1a;
int octal = 032;
int binario = 0b11010;
```

---

### Constantes em Java

- Variável = Varia
- Constante = Não varia
- **final** tipoDeDado valorPermanente
- Exemplo: final float PI = 3.14159265f

```java
package outroprograma;

class OutroPrograma {
	public static void main(String[] args) {
		final float PI = 3.14159265f;
		System.out.prinln(PI);
	}
}
```

---

## Operadores e Expressões

### Operadores em Java

- Operadores Aritméticos:
    
    +   -  *   /   %
    
- Expressões mais complexas: usar parênteses.

```java
double x = (32-2)/(2*10-(4+1));

/* Ordem de Execução
	I. (32-2) = 30
	II. (4+1) = 5
	III. (2*10) = 20
	IV. (20-5) = 15   (III-II)
	V. 30/15          (I/IV)
```

- Operadores relacionais:
    
    ==  ≠  >  <  ≤  ≥
    
- Operadores Lógicos:
    
    || ^ && !
    

---

## Estruturas Condicionais

### Estruturas de Decisão

- **if ~ else:** igual em C/C++

```java
package projeto;
public class Projeto {
	public static void main (String[] args) {
		int x;
		x = 5;
		if (x < 10) {
			System.out.printIn("X é menor que 10");
		} else {
			System.out.printIn("X é maior ou igual a 10");
		}
	}
}
```

---

### Formas Diferentes

```java
if (nota >= 6.0) {
	System.out.printIn("Aprovado");
} else {
	System.out.printIn("Reprovado");
}
```

---

### Aninhamento de Decisões

```java
if (nota >= 9.0) {
	System.out.printIn("Excelente!");
} else {
		if (nota >= 8.0) {
			System.out.printIn("Parabéns!");
		} else {
				if (nota >= 6.0) {
					System.out.printIn("Muito bom!");
				} else {
						System.out.printIn("Reprovado");
				}
		}
}
```

---

*inicializando um projeto no netbeans e exercícios estão no pdf.*

---

[← Programação Orientada a Objetos II](11-programacao-orientada-a-objetos-ii.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Comandos Git →](13-comandos-git.md)
