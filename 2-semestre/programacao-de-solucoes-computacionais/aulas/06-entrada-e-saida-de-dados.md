# Entrada e Saída de Dados

> 💻 **Programação de Soluções Computacionais** · Aula 6 de 32  
> 📅 05/09/2023 · 👤 Danilo de Souza  
> 📎 [Material da aula (PPTX)](../materiais/aula-06-entrada-e-saida-de-dados.pptx)

## Variáveis, Entrada e Saída de Dados

- Estudo de algoritmos simples, envolvendo conjunto de entradas, processamento e um conjunto de saídas.
- IDE, *Integrated Development Environment* — IDE (Ambiente Integrado de Desenvolvimento). A IDE compreende as três fases do desenvolvimento, edição, compilação e execução.
- Para o Java, é possível utilizar o Netbeans, Eclipse, Jgrasp, intelliJ, Bleuj, dentre outras.
- Primeiro Programa Java:
    
    ```java
    Hello World
    
    public class HelloWorld {
    
    	public static void main(String[] args) {
    		System.out.println("Hello World!!!");
    	}
    }
    ```
    

---

## Soma de Dois Números

- Declarações das Variáveis:
    
    ```java
    public class SomaDoisNumeros {
    	public static void main (String[] args) {
    		double primeiroValor, segundoValor, resultado;
    	}
    }
    ```
    
- Entrada de Dados, Classe JOptionPane + método `showInputDialog()`
    
    ```java
    import javax.swing.JOptionPane;
    	
    public class SomaDoisNumeros {
    	public static void main (String[] args) {
    		double primeiroValor, segundoValor, resultado;
    		primeiroValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o primeiro valor:"));
    		segundoValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o segundo valor:"));
    	}
    }
    ```
    

---

### Conversão de tipos de dados

O método `showInputDialog` sempre devolve uma String, isto é, uma sequência de caracteres, portanto temos que transformar essa String em valor numérico, neste caso em double. Dá para inferir, então que precisaremos de um conversor para cada tipo:

- `Boolean.parselBool` para booleanos (lógicos).
- `Double.parseDouble` para pontos flutuantes de dupla precisão.
- `Integer.parseInt` para inteiros.

---

### Operadores matemáticos comuns

| Operador Aritmético |                      Operação |
| --- | --- |
|               + | soma |
|               - | subtração |
|               * | multiplicação |
|               / | divisão (depende dos operandos) |
|              % | resto da divisão inteira |

---

- Atribuição do resultado da suma à uma variável.
    
    ```java
    import javax.swing.JOptionPane; // é necessário a classe, poir não é parte do núcleo
    
    public class SomaDoisNumero {
    	public static void main (String[] args) {
    		double primeiroValor, segundoValor, resultado;
    		primeiroValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o primeiro valor:"));
    		segundoValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o segundo valor:"));
    		//processamento
    		resultado = primeiroValor + segundoValor;
    	}
    }
    ```
    
- Saída de dados, Classe JOptionPane + método showMessageDialog()
    
    ```java
    import javax.swing.JOptionPane; // é necessário a classe, poir não é parte do núcleo
    
    public class SomaDoisNumero {
    	public static void main (String[] args) {
    		double primeiroValor, segundoValor, resultado;
    		primeiroValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o primeiro valor:"));
    		segundoValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o segundo valor:"));
    		//processamento
    		resultado = primeiroValor + segundoValor;
    		//saída
    		JOptionPane.showMessageDialog(null, "soma = " + resultado);
    	}
    }
    ```
    

---

## Operações Aritméticas

### Adição

```java
package com.mycompany.calculadora;
import javax.swing.JOptionPane;

public class SomaDoisNumeros {
	public static void main(String[] args) {
		double primeiroValor, segundoValor, resultado;

		primeiroValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o primeiro valor."));
		segundoValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o segundo valor."));
		resultado = primeiroValor + segundoValor;

		JOptionPane.showMessageDialog(null, resultado);
	}
}
```

---

### Multiplicação

```java
import javax.swing.JOptionPane;

public class multiplicacao {
	public static void main(String[] args) {
		double primeiroValor, segundoValor, resultado;

		primeiroValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o primeiro valor."));
		segundoValor = Double.parseDouble(JOptionPane.showInputDialog("Digite o segundo valor."));
		resultado = primeiroValor * segundoValor;

		JOptionPane.showMessageDialog(null, resultado);
	}
}
```

---

### Divisão

```java
import java.util.Scanner;

public class divisao {
	public static void main(String[] args) {

	Scanner scanner = new Scanner (System.in);
	double resultado, resto;
	double primeiroNumero = scanner.nextDouble();
	double segundoNumero = scanner.nextDouble();
	resultado = primeiroNumero / segundoNumero;
	resto = primeiroNumero % segundoNumero;
	}
}
```

---

---

[← Lógica de Programação](05-logica-de-programacao.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Programação Orientada a Objetos I →](07-programacao-orientada-a-objetos-i.md)
