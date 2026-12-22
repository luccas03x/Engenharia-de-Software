# Estrutura de Seleção e Repetição

> 💻 **Programação de Soluções Computacionais** · Aula 9 de 32  
> 📅 12/09/2023 · 👤 Danilo de Souza  
> 📎 [Material da aula (PPTX)](../materiais/aula-09-estrutura-de-selecao-e-repeticao.pptx)

## Estrutura de Seleção “se” (*if*)

```java
Var nota: real;
Início
	Ler nota;
	Se nota mair ou igual a 70 Então
		Escrever "Aprovado"
	Fim Se
Fim
```

#### Fluxograma

![](../imagens/aula-09-01.png)

---

### Estrutura de Seleção “se” (*if*) com “senão” (*else*)

```java
Var nota: real;
Início
	Ler nota;
	Se nota maior ou igual a 70 Então
		Escrever "Aprovado"
	Senão
		Escrever "Reprovado"
	Fim Se
Fim
```

#### Fluxograma

![](../imagens/aula-09-02.png)

---

### Estrutura de Seleção “se” (*if*) encadeado

```java
Var nota: real;
Início
	Ler nota;
	Se nota maior ou igual a 90 Então
		Escrever "Conceito A"
	Senão Se nota maior ou igual a 80 Então
		Escrever "Conceito B"
	Senão Se nota maior ou igual a 70 Então
		Escrever "Conceito C"
	Senão
		Escrever "Reprovado"
	Fim Se
Fim
```

#### Fluxograma

![](../imagens/aula-09-03.png)

---

### Estrutura de Seleção “se” (*if*) aninhado

```java
Var nota: real;
Início
	Ler nota;
	Se nota maior ou igual a 90 Então
		Escrever "Conceito A"
	Senão 
			Se nota maior ou igual a 80 Então
			Escrever "Conceito B"
	Senão 
			Se nota maior ou igual a 70 Então
			Escrever "Conceito C"
	Senão
			Escrever "Reprovado"
			Fim Se
		Fim Se
	Fim Se
Fim
```

![](../imagens/aula-09-04.png)

### Estrutura de Seleção “caso” (*case*)

```java
Var nota: inteiro;
Início
    Ler nota;
    Avalie nota:
        Caso 10:
            Escrever Conceito A!
       Caso 9:
            Escrever Conceito A.
        Caso 8:
            Escrever Conceito B.
       Caso 7:
            Escrever Conceito C.
       Caso Contrário:
            Escrever Reprovado.
    Fim Avalie
Fim
```

#### Fluxograma

![](../imagens/aula-09-05.png)

---

## Estruturas de Repetição “enquanto” (*while*)

```java
var nota1, nota2: real;
Início
    var contador: inteiro;
    contador = 1;
    Enquanto contador <= 10 Faça
        Ler nota1;
        Ler nota2;
        Escrever (nota1 + nota2)/2;
        contador = contador + 1;
    Fim Enquanto
Fim
```

#### Fluxograma

![](../imagens/aula-09-06.png)

---

### Estruturas de Repetição “para” (*for*)

```java
var nota1, nota2: real;
Início
    Para contador = 1 Até 5 Faça
        Ler nota1;
        Ler nota2;
        Escrever (nota1 + nota2) / 2;
    Fim Para
Fim
```

---

### Estruturas de Repetição “faça enquanto” (*do while*)

```java
var: nota1, nota2: real;
var: contador: inteiro;
Início
    contador = 1;
    Faça
        Ler nota1;
        Ler nota2;
        Escrever (nota1 + nota2) / 2;
     Enquanto contador <= 5
Fim
```

#### Fluxograma

![](../imagens/aula-09-07.png)

---

[📎 Estruturas de repetição.pptx](../materiais/aula-09-estruturas-de-repetio.pptx)

---

[← Linguagem de Programação Java I](08-linguagem-de-programacao-java-i.md) | [📚 Programação de Soluções Computacionais](../README.md) | [If, Else e Switch →](10-if-else-e-switch.md)
