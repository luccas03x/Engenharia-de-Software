# Linguagem de Programação Java I

> 💻 **Programação de Soluções Computacionais** · Aula 8 de 32  
> 📅 11/09/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-08-linguagem-de-programacao-java-i.pdf)

## Objetivos

- Conhecer os tipos de dados, constantes e como declarar variáveis.
- Conhecer os operadores e expressões.
- Conhecer e aplicar estruturas condicionais `if` e `if else`.

---

## Como funciona o Java?

![](../imagens/aula-08-01.png)

---

## Nomenclatura do Java

![](../imagens/aula-08-02.png)

---

## Java é “evolução de C/C++

- O quê: Java para programação desktop.
- Por quê: facilita o desenvolvimento.
- Como: quem sabe C, aprende Java básico facilmente.
- Os elementos do Java serão apresentados aos poucos.

---

## Estrutura do código

- **Programa em C/C++**

![](../imagens/aula-08-03.png)

- **Programa em Java**

![](../imagens/aula-08-04.png)

- **Programa em Java**

![](../imagens/aula-08-05.png)

---

## Estrutura do código Java

![](../imagens/aula-08-06.png)

![](../imagens/aula-08-07.png)

![](../imagens/aula-08-08.png)

![](../imagens/aula-08-09.png)

---

## Por que temos classes?

- Posteriormente elas serão estudadas a fundo.
- Basicamente: classe é um pequeno programa.
- Um subsistema (pacote) contém vários pequenos programas (classes).
- Um sistema (projeto) contém vários subsistemas (pacotes).
- Analogia?

---

## Analogia da Estruturação Java

![](../imagens/aula-08-10.png)

---

### O que significa a classe ser um pequeno programa?

- Significa que nosso software, em Java, normalmente é composto por vários programas.
- Significa que um programa pode pedir para outro fazer algo.
- Ou seja: uma classe pode solicitar a outra que execute uma de seus métodos (funções).

---

### E se eu não quiser?

- E se eu desejar criar um método que outras classes não possam executar?
- Na verdade, para que esse método possa ser executado por outras classes, ele deve ser **público**… Observe!

```java
package projeto;

public class Projeto {
	<u>**public**</u> static void main(String[] args) {
		//Código do método
	}
}
```

- Para impedir que um método possa ser executado por outra classe, basta declará-lo como **`private`**.
- Para impedir que um método possa ser acessado por classes de outro pacote, basta declará-lo como **`protected`**.
- **NOTA:** Nessa primeira parte do curso, só trabalharemos com classes e métodos **public**.

---

## Orientação a Objetos - Fundamentos

- Qualquer coisa é um objeto.
- Objetos realizam tarefas através da requisição de serviços a outros objetos.
- Cada objeto pertence a uma determinada classe. Uma classe agrupa objetos similares.
- Classes são organizadas em hierarquias.

---

### Classes e Objetos

- O mundo real é formado de coisas.
- Em orientação a objetos, estas coisas do mundo real são denominadas objetos.
- A descrição de um grupo de objetos é denominada ***classe***.

---

### Conceitos de Classe

- É um tipo definido pelo usuário que contém a especificação para os objetos.
- A classe possui funções e dados e o controle de acesso a eles. Todo objeto é uma instância de uma classe.
- Possuem propriedades que chamamos de **atributos** e comportamento que chamamos de **métodos**.
- Conjunto de objetos do mesmo tipo com as mesmas características (métodos e atributos).

---

### Definindo classes em Java

```java
class MinhaClass {
	CorpoDaClasse
}
```

O corpo de uma classe possui:

- Atributos.
- Métodos.
- Construtores.
- Outras classes…

---

### Exemplo de Classe e Objetos

| Objetos | (Instâncias da classe Automóvel) |
| --- | --- |
| GOL | HUV-1573 |
| FIAT | HTD-4418 |
| ONIX | HTX-1134 |

| Classe |
| --- |
| **Automóvel** |
| Marca |
| Placa |

---

### Objetos

- Tudo em Orientação a Objetos é **OBJETO**.
- Qualquer coisa do mundo real é um **OBJETO**.
- É uma instanciação de uma classe.

---

### Atributos

- São elementos de dados que caracterizam um objeto.
- São variáveis que definem o estado de um objeto, ou seja, são entidades que caracterizam os objetos.
- Cada objeto possui seus próprios atributos.

---

### Modificadores de acesso para atributos

- **public**: poderá ser acessado por qualquer classe.
- **private**: só poderá ser acessado dentro da mesma classe.
- **default** (package): só poderá ser acessado dentro da própria classe ou por classes do mesmo pacote.

---

### Conceitos de Métodos

- Métodos são invocados por **mensagens**.
- Todos os **métodos** devem sempre ser definidos dentro de uma classe.
- Cada objeto possui seu próprio conjunto de métodos.

---

### Conceito de Instâncias

- Instanciar uma classe significa criar um objeto daquela classe utilizando o **operador new**.
- O objeto é o conjunto de atributos e métodos da classe.
- Métodos são “funções” que alteram o comportamento dos objetos.

---

---

[← Programação Orientada a Objetos I](07-programacao-orientada-a-objetos-i.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Estrutura de Seleção e Repetição →](09-estrutura-de-selecao-e-repeticao.md)
