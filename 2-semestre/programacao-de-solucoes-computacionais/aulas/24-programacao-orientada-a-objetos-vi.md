# Programação Orientada a Objetos VI

> 💻 **Programação de Soluções Computacionais** · Aula 24 de 32  
> 📅 11/10/2023 · 👤 Sonia Santana

Melhorando o Código com o uso de ArrayList.

## Onde Guardar os Dados Lidos?

- Criar uma lista.
    - **List** → Interface
    - **ArrayList** → Classe que implementa List
    
    ```java
    //Criando uma lista de contribuintes chamada list
    List<Contribuinte> list=new ArrayList<Contribuinte>();
    ```
    
- Guardar o objeto dentro da lista.
    
    ```java
    //Colocou os dados agora pode instanciar e adicionar na lista
    // list.add(new PessoaFisica(nome, rendaAnual, gastoSaude));
    PessoaFisica x = new PessoaFisica(gastoSaude, nome, rendaAnual);
    list.add(x);
    list.add(new Pessoa Juridica(numeroFuncis, nome, rendaAnual));
    ```
    

---

## Java: Criação de um Objeto Array

- Declaração e expressão de criação de arrays de 12 elementos int
    - `int[] c = new int [12];`
    - `int c[] = new int[12];`
- Pode ser realizado em duas etapas como segue:
    - `int[] c; // declara a variável de array`
    - `c = new int [12]; // cria o array`
- Pode ser inicializado diretamente:
    - `int c[] = {1,2,3,10,56,47,12,-8,11,9,23,56};`
- O compilador conta o número de inicializadores na lista para determinar o tamanho do array. Configura a operação new apropriada — “nos bastidores”.

---

## Listas

- `ArrayList arraylist = newArraylist();`
    - ArrayList em java, usa matrizes dinâmicas para armazenar seus elementos e mantém a ordem de inserção. O ArrayList pode armazenar elementos duplicados. É um tipo de coleta não sincronizada.
- `LinkedList linkedList = new LinkedList();`
    - LinkedList em java, usa estrutura de dados de lista vinculada como sua implementação interna para armazenar elementos. Pode armazenar elementos duplicados.
    - O LinkedList não fornece nenhuma facilidade como acesso aleatório. Seu desempenho é melhor do que o Arraylist em adicionar e remover operações, mas pior em obter e definir operações.

---

## Classe Principal

```java
public class EntidadePrincipal {

	public static void main(String[] args) {

	// Leitura de dados - cria um Scanner
		Scanner ler = new Scanner(System.in);
		System.out.println("Entre com o número de contribuintes");
		int n = ler.nextInt();

		// Criando uma lista de contribuintes chamada list
		List<Contribuinte> list=new ArrayList<Contribuinte>();
```

```java
for (int i = 0; i<n; i++) {
	System.out.println("\n-------DADOS DO CONTRIBUINTE #" + + (i+l)+"
	System.out.print("Digite Pessoa Física ou Pessoa Jurídica (F/J) => ")
	char op = ler.next().charAt(0);
	System.out.print("Digite seu Nome => ");
	String nome = ler.next();
	System.out.print("Digite sua Renda Anual => ");
	double rendaAnual=ler.nextDouble();
	if(op=='F'){
		System.out.print("Digite gasto com saúde => ");
		double gastoSaude=ler.nextDouble();
		// Colocou os dados agora pode instanciar e adicionar na lista
		// list.add(new PessoaFisica(nome, rendaAnual, gastoSaude));
	PessoaFisica x = new PessoaFisica(gastoSaude, nome, rendaAnual);
	list.add(x);

}
else {
	System.out.print("Digite o número de funcionários =>");
	int numeroFuncis=ler.nextInt();
	list.add(new PessoaJuridica(numeroFuncis, nome, rendaAnual));
}
```

---

## Entendendo Melhor a Lista do tipo Contribuinte

![](../imagens/aula-24-01.png)

![](../imagens/aula-24-02.png)

---

## Polimorfismo

- Quando chamar o método `calcularImposto()` para a posição 0 da lista vai ser chamada a implementação `calcularImposto()` da classe PessoaFisica;
- Quando chamar o método imposto () na posição 1 da lista, vai ser implementado o calcularImposto da classe PessoaJuridica;

---

## Classe Principal

```java
System.out.println("\n\n\n-----------")
double soma = 0.0;

for (Contribuinte tc:list){
	soma+=tc.calcularImposto();
	System.out.println(tc.getNome() + " $: "+ tc.calcularImposto());
}
System.out.println("Imposto Total = " + soma);
```

---

---

[← Modelo Entidade Relacionamento (MER)](23-modelo-entidade-relacionamento-mer.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Banco de Dados →](25-banco-de-dados.md)
