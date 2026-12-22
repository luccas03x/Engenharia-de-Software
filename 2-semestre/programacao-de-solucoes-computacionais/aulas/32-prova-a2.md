# Prova A2

> 💻 **Programação de Soluções Computacionais** · Aula 32 de 32  
> 📅 11/12/2023 · 👤 Carlos Noriega

**Exercício 1 —** A programação orientada a objetos possui uma série de vantagens como Reutilização de Código, Manutenção Simplificada, Consistência entre análise e desenvolvimento. Para que estas vantagens sejam realmente obtidas, o conceito de encapsulamento é essencial, conforme apresenta Cay Horstmann em sua obra Conceitos de Computação com Java. Dentro deste contexto, qual é o principal objetivo do encapsulamento?

***c)** Ocultar os detalhes de implementação de uma classe e fornecer uma interface controlada para interagir com seus objetivos.*

---

**Exercício 2 —** Analise as afirmativas abaixo com relação aos modificadores de acesso (qualificadores) em Java:

1 - Os modificadores de acesso, também conhecidos como qualificadores são a forma de visibilidade das classes, dos métodos e atributos, ou seja, define quem poderá acessá-los, como por exemplo, se for colocado o qualificador *public* será visível em todo o projeto, todas as classes e pacotes.

2 - O que declaramos como *private* será visível apenas para a classe em que foi declarado, ou seja, fica restrito à classe. Pode ser utilizado em atributos, métodos e construtores.

3 - Quando declaramos com qualificador *restrict* somente é possível acessar o método ou a variável se estiver no mesmo pacote, ou seja, se torna visível, pela própria classe, por subclasses e pelas classes do mesmo pacote.

Assinale a alternativa que indica todas as afirmativas corretas.

***e)** São corretas apenas as afirmativas 1 e 2.*

---

**Exercício 3 —** A herança é um dos pilares da orientação a objetos. Ela viabiliza a reutilização de código: quando uma superclasse define membros, eles podem ser herdados pelas suas subclasses.

Considerando o texto apresentado, avalie as proposições a seguir.

I. Ainda que a classe B herde da classe A, é possível que existam membros definidos em A não herdados por B.

II. Se a classe B é subclasse da classe A, ela também é superclasse de A.

III. Se a classe B é subclasse da classe A, ela herda todas os construtores de A.

É correto apenas o que se afirma em:

***d)** I.*

---

**Exercício 4 —** Programação orientada a objetos (POO) provavelmente é o paradigma de programação mais utilizado quando se desenvolve projetos em Java. Por este motivo é muito importante conhecer os conceitos fundamentais chamados de “pilares”, deste modelo de programação e saber aplicá-los no seu código, são quatro: Abstração, Herança, Polimorfismo e Encapsulamento.

Dado o contexto, análise o código abaixo:

```java
Public class veiculo {}

Public class carro extends veiculo{}

Public class aviao extends veiculo {}
```

***a)** A classe veículo é superclasse das classes carro e avião.*

---

**Exercício 5 —** Com base no diagrama, qual a alternativa corresponde ao uso do recurso de Overriding (Sobrescrita)?

![](../imagens/aula-32-01.png)

***d)** Gato (espécie String) na classe Gato.*

---

**Exercício 6 —** Contextualização: Em programação orientada a objetos, a visibilidade de uma variável é determinada pelo nível de acesso. Uma variável privada só pode ser acessada dentro da classe em que foi declarada, o que garante a encapsulação dos dados e a segurança do programa. Nesse contexto, vamos abordar questões sobre variáveis privadas. Questão: Considere uma classe chamada “Pessoa” que possui uma variável privada chamada “idade”. Essa variável armazena a idade de uma pessoa e só pode ser acessada dentro da classe. Com base nessa informação, qual das alternativas abaixo é verdadeira?

***b)** Variáveis privadas só podem ser acessadas por métodos privados da classe.*

---

**Exercício 7 —** Em tempos difíceis como os atuais, em que somente os serviços essenciais são permitidos, é necessário maior eficiência nos processos produtivos, principalmente naqueles de produção de alimentos. Visando melhorar o aproveitamento dos frutos, uma grande produtora de bananas do litoral de São Paulo pretende informatizar o processo de identificação do nível de maturação de seus frutos. O objetivo é otimizar o processo, aumentando a produção, evitando desperdícios e colhendo os frutos no momento certo.

O produtor, dono do negócio, será o responsável por cadastrar os técnicos agrícolas que irão realizar o processo de identificação. Cada usuário de aplicativo possui nome, cargo, telefone, horário de trabalho e um id, que é um código único de identificação.

Existem 10 técnicos agrícolas na produtora. Em uma aplicação Java, qual das opções abaixo é a abordagem correta para armazenar as informações dos técnicos agrícolas que irão realizar o processo da identificação do nível de maturação dos frutos para a produtora de bananas? Considere que as classe Produtor e TecnicoAgricola foram criadas e o conceito de Alta coesão está aplicado na criação das classes, para que as mesmas tenham apenas um propósito.

***a)** `String [][] tecnicos = new String[10][5];`*

---

**Exercício 8 —** Dentro das linguagens de programação, há algumas formas diferentes de se escrever um laço de repetição. Uma dessas formas é denominada “for-each loop”, conforme apresenta Herbert Schildt em sua obra “Java para Iniciantes”. Embora possamos produzir o mesmo resultado com cada um deles, alguns apresentam certa vantagem para determinados cenários. Qual é o propósito do “for-each loop”?

***b)** Realizar iterações sobre todos os elementos de um array ou coleção.*

---

**Exercício 9 —** O que é o encapsulamento em Orientação a Objetos e qual é a sua importância para o desenvolvimento de software?

***d)** É a capacidade de ocultar os detalhes de implementação de uma classe e permitir apenas o acesso controlado a seus métodos e atributos. Isso aumenta a segurança e a integridade do software.*

---

**Exercício 10 —** Herança é um princípio de orientação a objetos, que permite que classes compartilhem atributos e métodos, conforme nos apresenta Cai Horstmann em sua obra “Conceitos de Computação Java”. Na programação orientada a objetos, qual das seguintes afirmações sobre herança está correta?

***b)** A classe filha somente tem acesso direto aos atributos privados da classe pai.*

---

---

[← Acesso a Base de Dados](31-acesso-a-base-de-dados.md) | [📚 Programação de Soluções Computacionais](../README.md)
