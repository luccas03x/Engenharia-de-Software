# Programação Orientada a Objetos I

> 💻 **Programação de Soluções Computacionais** · Aula 7 de 32  
> 📅 06/09/2023 · 👤 Sonia Santana  
> 📎 [Material da aula (PDF)](../materiais/aula-07-programacao-orientada-a-objetos-i.pdf)

## Conteúdo

- **Motivação.**
- **Orientação a Objetos.**
- **Pilares.**
    - **Abstração.**
    - **Herança.**
    - **Encapsulamento.**
    - **Polimorfismo.**

---

## Introdução

### Cenário 1

Uma pessoa quer escolher CDs e DVDs para uso pessoal.

![](../imagens/aula-07-01.png)

![](../imagens/aula-07-02.png)

![](../imagens/aula-07-03.png)

---

### Cenário 2

Considere um cenário onde você é atendido por um garçom que lhe oferece um cardápio para que você escolha a sua refeição (alimentos, bebidas) e faça o pedido. Quais **elementos** estariam envolvidos na resolução do problema?

![](../imagens/aula-07-04.png)

- Cliente.
- Garçom.
- Produtos.
- Produto pedido.
- Pedido.

---

### Cenário 3

O pecuarista precisa acompanhar todos os acasalamentos do seu rebanho de caprinos, ou seja: qual fêmea foi acasalada com qual macho, e em que data isso aconteceu. Esses elementos são importantes para autorizar a transferência do rebanho (até doze cabras por vez) para as demais fazendas. Solução:

- Caprino.
    - Macho.
    - Fêmea.
- Documento de transferência.
- Pecuarista.

---

## Conceitos Importantes

- **Analogia**

![](../imagens/aula-07-05.png)

- **Paradigma:**

Paradigma é um modelo ou padrão a seguir.

![](../imagens/aula-07-06.png)

### Resumindo…

- Existem formas diferentes de resolver o mesmo problema.
- Uma maneira não invalida a outra.
- Tecnologia potencializa com recursos.
    - Novas linguagens ↔ formas diferentes de resolver problemas → paradigmas
        - Exemplo: **paradigma estruturado** — ênfase na sequência, decisões, repetições, etc…
        - Exemplo: **paradigma orientado a objetos** — aproximação do mundo real.
- Programar numa linguagem orientada a objetos é completamente diferente de programar orientado a objetos. Às vezes a linguagem dá os recursos para você, mas você não consegue utilizar.

---

### Considerações

- Orientação a Objetos é um paradigma.
    - Não é uma linguagem de programação.
    - Não é um framework.
    - Não é um programa.
- Em orientação a objetos **a linguagem não importa**.
    - Os conceitos são os mesmos para qualquer linguagem de programação.

---

### Paradigma Orientado a Objetos

- Sistemas não vistos como coleções de objetos que se comunicam (interagem), enviando mensagens, colaborando para dar o comportamento global dos sistemas.
- Os objetos podem ser concretos e abstratos.
- Um paradigma de programação de sistemas focado em reusabilidade.
- Tenta aproximar o mundo real do mundo virtual (através da utilização de objetos).

---

### Complexidade - Analogia

- **Sem orientação a objetos.**

![Detalhes.](../imagens/aula-07-07.png)

Detalhes.

- **Orientado a objetos.**

![Características e ações.](../imagens/aula-07-08.png)

Características e ações.

---

### Abstração

- O **princípio de abstração** é a capacidade de abstrair a complexidade de um sistema e se concentrar em apenas partes desse sistema.
    - Exemplo: um médico torna-se um especialista em algum órgão do corpo (exemplo, o coração). Ele abstrai sem desconsiderar as influências dos outros órgãos e foca apenas sua atenção nesse órgão.

---

## O que são objetos?

- Elementos componentes de um problema.
- Coisas do mundo real ou imaginário, que podemos de alguma forma identificar.
    - Uma pedra, uma caneta, um copo, etc.
- Não necessita ser real, ou existir no mundo real.
- Não necessita ser palpável.
- Representam **entidades em um sistema de software** que representam instâncias de entidades do mundo real e de algum sistema.

---

### Objetos

- **Objetos do mundo real**

![](../imagens/aula-07-09.png)

- **Objetos de software**

![](../imagens/aula-07-10.png)

---

### Objetos — Atributos

- Possui propriedades que os caracterizam, e que são armazenados no próprio objeto: **atributos**.

![](../imagens/aula-07-11.png)

---

### Objetos — Métodos

- Realiza operações para contribuir com o funcionamento do sistema: representadas por **métodos**.

![](../imagens/aula-07-12.png)

---

### Resumindo

![](../imagens/aula-07-13.png)

---

## Como Criar Objetos?

![](../imagens/aula-07-14.png)

### Entendendo Classes e Objetos

                 ~~Projeto~~ → **Classe**

![](../imagens/aula-07-15.png)

                          ~~Carro~~ → **Objeto**

![](../imagens/aula-07-16.png)

                                                                 constrói **new**

---

### Classes

- É uma abstração que define o molde de uma classe de objetos.
- Agrupam uma classe de objetos que compartilham de uma mesma série de atributos e métodos.
- Os objetos de uma classe respeitam suas implementações.

> A classe é o modelo ou molde de construção de objetos. O modelo define as características e comportamentos que os objetos irão possuir.
> 
- **Classes:** Atributos
    - Os atributos são as propriedades que os objetos compartilham.
    - Possuem tipos de dados (String, int, double, boolean, etc.)
    - Funcionam como variáveis.
- **Classes:** Métodos
    - Os métodos são os comportamentos que os objetos executam.
    - Podem ou não retornar alguma informação.

---

### Objetos

- Objetos são considerados instâncias de classes.
- Enquanto as classes são generalizadas, os objetos são algo específico, mas que respeitam a estrutura de uma classe.
- Podem existir vários objetos/instâncias de uma mesma classe, mas cada um é independente.

---

### Entendendo melhor

![](../imagens/aula-07-17.png)

---

## Modelagem Conceitual

- Análise dos objetos do mundo real e suas inter-relações.
    - Descobrir os conceitos (classes) que compõem o domínio do problema.
    - Elementos básicos: Conceitos (classes), atributos, associações.
- Conceitos
    - São substantivos que representam “coisas” que o sistema manipula.
    - São fortes candidatos a classes.
- Diagrama de classes da UML.
    - Ferramenta para modelagem conceitual e projeto da arquitetura do software.

---

## Representação em U.M.L. (*Unified Modeling Language*)

![](../imagens/aula-07-18.png)

![](../imagens/aula-07-19.png)

                                        *Visibilidade = modificadores de acesso*

---

## Visibilidade dos Atributos

- **+ <u>público</u>**
    - Visível no exterior da classe. Tanto funções membro da classe quando funções externas podem acessar ao método.
- **- <u>privada</u>**
    - **Não** é visível no exterior da classe. Somente dentro da própria classe.
- **# <u>protegido</u>**
    - Também é **privado** mas pode ser acessado pelas classes derivadas.
- A definição da visibilidade do método é opcional. Entretanto, se ela não for especificada, assume-se por padrão visibilidade privada.

---

---

[← Entrada e Saída de Dados](06-entrada-e-saida-de-dados.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Linguagem de Programação Java I →](08-linguagem-de-programacao-java-i.md)
