# Programação Orientada a Objetos V

> 💻 **Programação de Soluções Computacionais** · Aula 21 de 32  
> 📅 04/10/2023 · 👤 Sonia Santana  
> 📎 [Material da aula (PDF)](../materiais/aula-21-programacao-orientada-a-objetos-v.pdf)

## Passo a Passo

- Analisar o cenário identificando as possíveis classes.
- Estabelecer o relacionamento entre elas.
- No caso de herança, analisar externamente a classe para ver se ela deve ser abstrata ou não.

---

## O que implementar?

- As classes do projeto (associações).
- A classe principal `public static void main (String[] args)`.

---

## Levantamento das Classes

![](../imagens/aula-21-01.png)

---

## Criando as Classes - UML

![](../imagens/aula-21-02.png)

![](../imagens/aula-21-03.png)

![](../imagens/aula-21-04.png)

---

## Classe Contribuinte

![](../imagens/aula-21-05.png)

![](../imagens/aula-21-06.png)

```java
public abstract class Contribuinte {
private String nome;
private double rendaAnual;
// Métodos
public abstract double calcularImposto();
}
```

![](../imagens/aula-21-07.png)

```java
// Métodos Construtores da Classe: possuem o mesmo 
//nome da classe
public Contribuinte(){
}

public Contribuinte(String nome, double rendaAnual) {
	this.nome = nome;
	this.rendaAnual = rendaAnual;
}
```

![](../imagens/aula-21-08.png)

```java
//Métodos getters e setters

public String getNome() {
	return nome;
}

public void setNome(String nome) {
	this.nome = nome;
}

public double getRendaAnual() {
	return rendaAnual;
}

public void setRendaAnual(double rendaAnual) {
	this.rendaAnual = rendaAnual;
}
```

---

## Classe PessoaFisica

![](../imagens/aula-21-09.png)

```java
public class PessoaFisica extends Contribuinte {
	private double rendaAnual;
	private double gastoSaude;

/* Construtores */
public PessoaFisica() {
}

public Pessoa Fisica(String nome, double rendaAnual, double gastoSaude) {
	super(nome, rendaAnual);
	this.gastoSaude = gastoSaude;
}

/* Getters e Setters */
public double getRendaAnual() {
	return rendaAnual;
}

public void setRendaAnual(double, rendaAnual) {
	this.rendaAnual = rendaAnual;
}

public double getGastoSaude() {
	return gastoSaude;
}

public void setGastoSaude(double gastoSaude) {
	this.gastoSaude = gastoSaude;
}
```

### PessoaFisica — Cálculo Imposto

![](../imagens/aula-21-10.png)

```java
@Override
public double calcularImposto() {
	double imposto;
	if (getRendaAnual()>20000)
		imposto = getRendaAnual()*0.25;
	else
		imposto = getRendaAnual()*0.15;
	if(getGastoSaude()>0)
		imposto = imposto-getGastoSaude()*0.5;
	if(imposto<0)
		imposto=0.0;
	return imposto;
}
```

---

## Classe PessoaJuridica

![](../imagens/aula-21-11.png)

```java
public class PessoaJuridica extends Contribuinte {
	int numeroFuncis;

	public PessoaJuridica(){
	}

	public PessoaJuridica(String, nome, double rendaAnual, int numeroFuncis) {
		super(nome, rendaAnual);
		this.numeroFuncis = numeroFuncis;
	}

	public int getNumeroFuncis() {
		return numeroFuncis;
	}

	public void setNumeroFuncis(int numeroFuncis) {
		this.numeroFuncis = numeroFuncis;
	}

/* Calcular Imposto */

	public double calcularImposto() {
		if(getNumeroFuncis()>10)
			return(getRendaAnual()*0.14);
		else
			return(getRendaAnual()*0.16);
	}
}
```

---

## Classe Principal

```jsx
public class TestePrograma {
public static void main(String[] args) {
```

- Ler a quantidade de contribuintes.
- Ler os dados dos contribuintes.
- Instanciar os objetos (pessoa física e pessoa jurídica) passando os dados lidos.
- Calcular o imposto de cada um.
- Somar todos os impostos.
- Imprimir o resultado individual.
- Imprimir o imposto total.

---

## Classe Scanner

- Finalidade de facilitar a entrada de dados no modo Console.
- Para fazer essa ação na prática, é necessário criar um objeto do tipo Scanner que passa como argumento o objeto *System.in*
- Exemplo: `Scanner sc1 = new Scanner(System.in)`.

![](../imagens/aula-21-12.png)

![](../imagens/aula-21-13.png)

---

## Classe Principal

```java
public static void main(String[] args) {
	Scanner sc = new Scanner(System.in);
	System.out.print("Entre com o número de contribuintes: ");
	int N = sc.nextInt();
	double impostoTotal = 0.0;
	for(int i = 1; i <= N; i++) {
		System.out.println("Contribuinte #" + i + " Dados:");
		System.out.print("Pessoa Física ou Pessoa Jurídica (f/j)? ";
		char tipo = sc.next().charAt(0);
		System.out.print("Nome: ");
		String nome = sc.next();
		System.out.print("Renda Anual: ");
		double rendaAnual = sc.nextDouble();
		if (tipo == 'f') {
			System.out.print("Gasto com Saúde: ");
			double gastoSaude = sc.nextDouble()
		}
		else {
			System.out.print("Número de Funcionários: ");
			int numeroFuncis = sc.nextInt();
		}
}
```

![](../imagens/aula-21-14.png)

---

---

[← Modelo Relacional de Dados](20-modelo-relacional-de-dados.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Sobrecarga de Métodos →](22-sobrecarga-de-metodos.md)
