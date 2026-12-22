# Programação Orientada a Objetos IV

> 💻 **Programação de Soluções Computacionais** · Aula 17 de 32  
> 📅 27/09/2023 · 👤 Sonia Santana  
> 📎 [Material da aula (PDF)](../materiais/aula-17-programacao-orientada-a-objetos-iv.pdf)

## Estrutura Básica de um Método

![](../imagens/aula-17-01.png)

---

### Exemplificando

- Como aumentar o valor do saldo?
    - Atributo privado.
    - Precisa de um método público.

![](../imagens/aula-17-02.png)

![](../imagens/aula-17-03.png)

- Somar o valor recebido com o valor anterior.
- Guardar esse novo valor no saldo.
- `this = this.saldo + valor;`

---

## Herança

> “Herança significa que todos os atributos e métodos programados no ancestral já estarão automaticamente presentes em seus descendentes sem necessidade de reescrevê-los.”
> 
- Vantagens:
    - Reaproveitamento de código.
    - Integridade: quando altera o comportamento/atributo de uma classe, todas as classes descendentes desta também estarão tendo acesso a essa atualização.

![](../imagens/aula-17-04.png)

---

### Exemplo 1

![](../imagens/aula-17-05.png)

                                               Como seria implementar as classes acima?

### Exemplo 2

![](../imagens/aula-17-06.png)

```java
public class Funcionario {
	private String nome;
	private String cpf;
	private double salario;
	//métodos devem vir aqui
}
```

![](../imagens/aula-17-07.png)

```java
public class Gerente {
	private String nome;
	private String cpf;
	private double salario;
	private int senha;
	private int numeroDeFuncionariosGerenciados;

	public boolean autentica(int senha) {
		if (this.senha == senha) {
			System.out.println("Acesso Permitido!");
			return true;
		} else {
			System.out.println("Acesso Negado!");
			return false;
		}
```

### Exemplo 3

![](../imagens/aula-17-08.png)

---

### Tipos de Herança

![                                    **Simples**](../imagens/aula-17-09.png)

                                    **Simples**

![                         **Múltipla**](../imagens/aula-17-10.png)

                         **Múltipla**

![](../imagens/aula-17-11.png)

```java
public class Funcionario {

}

public class Gerente extends Funcionario {

}
```

---

## Para Acessar Atributos Herdados

![](../imagens/aula-17-12.png)

```java
public class Funcionario {
	protected String nome;
	protected String cpf;
	protected double salario;
	//métodos devem vir aqui
}
```

### Testando

![](../imagens/aula-17-13.png)

```java
public class TestaGerente {
	public static void main(String[] args) {
		Gerente gerente = new Gerente();

		//podemos chamar métodos do Funcionario:
		gerente.setNome("João da Silva");

		//e também métodos do Gerente!
		gerente.setSenha(4231);
	}
}
```

### Praticando

- Suponha que <u>todos</u> os funcionários recebem uma bonificação de 10% do salário. Acrescente um método para calcular essa bonificação.
    
    ```java
    public class Funcionario {
    	
    	private String nome;
    	private double salario;
    
    	public Funcionario(String nome, double salario) {
    		this.nome = nome;
    		this.salario = salario;
    	}
    
    	public Funcionario() {
    	super();
    	}
    
    	public double calculaBonificacao() {
    		return this.salario * 0.1;
    	}
    }
    ```
    
- Suponha que os gerentes recebam uma bonificação diferenciada em relação aos outros funcionários, superior a R$2.000,00. Reescreva o método calculaBonificacao() para que isso aconteça. Depois, compile e execute o teste novamente.
    - Os métodos das classes específicas têm prioridade sobre os métodos das classes genéricas. Em outras palavras, se o método chamado existe na classe filha ele será chamado, caso contrário o método será procurado na classe mãe.
    - Quando definimos um método com a mesma assinatura na classe base e em alguma classe derivada, estamos aplicando o conceito de **Reescrita de Método**.
    
    ```java
    public class Gerente extends Funcionario {
    	
    	private String codUsuario;
    	private String senha;
    
    	public Gerente(String nome, double salario, String codUsuario, String senha) {
    		super(nome, salario);
    		this.codUsuario = codUsuario;
    		this.senha = senha;
    	}
    
    	public double calculaBonificacao () {
    		return this.getSalario() * 0,1 + 200.000;
    	}
    }
    ```
    

---

## Sobrecarga de Métodos

A sobrecarga de métodos (***overload***) é um conceito do polimorfismo que consiste basicamente em criar variações de um mesmo método, ou seja, a criação de dois ou mais métodos com nomes totalmente iguais em uma classe. A Sobrecarga permite que utilizemos o mesmo nome em mais de um método contanto que suas listas de argumentos sejam diferentes para que seja feita a separação dos mesmos.

---

## Polimorfismo

Polimorfismo é o princípio pelo qual duas ou mais classes derivadas de uma mesma superclasse podem invocar métodos que têm a mesma identificação, assinatura, mas comportamentos distintos, especializados para cada classe derivada, usando para tanto uma referência a um objeto do tipo da superclasse. O overload não é um tipo de polimorfismo, pois com overload **a assinatura do método obrigatoriamente tem que ter argumentos diferentes, requisito que fere o conceito de Polimorfismo citado acima**.

---

---

[← Diagrama de Classes](16-diagrama-de-classes.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Desenvolvendo um jogo →](18-desenvolvendo-um-jogo.md)
