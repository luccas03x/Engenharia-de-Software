# Modelo Entidade Relacionamento (MER)

> 💻 **Programação de Soluções Computacionais** · Aula 23 de 32  
> 📅 10/10/2023 · 👤 Danilo de Souza  
> 📎 [Material da aula (PPTX)](../materiais/aula-23-modelo-entidade-relacionamento-mer.pptx)

### Características

- Desenvolvido para facilitar o projeto lógico de BD.
- Permite a representação da **estrutura lógica** global do BD.
- Representa um problema como um conjunto de **entidades** e **relacionamentos** entre as **entidades**.
- Modelo **abstrato** para **descrever os dados** de um sistema e especificar a **estrutura lógica** geral do **banco de dados**.
- **Padrão para modelagem** conceitual de BD, modelo **simples**, **poucos** conceitos, representação **gráfica**, modelo de **fácil compreensão**, também chamado de diagrama **ER** ou **DER**.

---

### Entidade

- Qualquer **elemento do mundo** real envolvido no problema, com uma existência independente.
- Existência física: pessoas, carros, casas, funcionários.
- Existência conceitual: curso, emprego, empresa.
- São grupos de dados referentes ao negócio relacionados logicamente entre si.
- Têm ocorrências que compartilham, as mesmas características e as mesmas regras. Suportam uma **função de negócio** bem definida.
- Representam objetos da realidade sobre os **quais faz sentido guardar informação**. (Ex: Pessoa, nota fiscal, funcionário).

---

## Atributos

O que descreve a entidade por meio de suas características? **Atributos!**

- O atributo é um **dado ou informação** que é associado a cada ocorrência de uma entidade ou de um relacionamento.
- Os atributos caracterizam as entidades em termos de suas **propriedades**.
- **Atributos determinante ou identificador (chave)**.
    - É um atributo, ou um conjunto de atributos descritores, capaz de identificar uma entidade.

![](../imagens/aula-23-01.png)

![](../imagens/aula-23-02.png)

- **Atributo simples (atômico)**
    - **Não pode ser decomposto** (dividido) em atributos mais básicos.
    - Exemplo: sexo.
- **Atributo composto**
    - **Pode ser decomposto** (dividido) em vários outros atributos mais básicos.
    - Possui como valor a concatenação dos valores dos atributos simples que o formam.
    - Exemplo: endereço, composto de rua, casa, bairro.
- **Atributo monovalorado**
    - Possui um **único valor** para cada entidade.
    - Exemplo: CPF.
- **Atributo multivalorado**
    - Possui **múltiplos valores** para cada entidade.
    - Exemplo: atributo telefone.
    - Valores: telefone celular (9-0000-0000) e telefone residencial (0000-0000).
    - Pode possuir limites inferior/superior com relação à multiplicidade dos valores assumidos.
    - Exemplo: *nro_min = 0, nro_max = 3*.
- **Atributo armazenado**
    - Está realmente armazenado no BD.
- **Atributo derivado**
    - Pode ser **determinado** através de outros atributos ou através de entidades relacionadas.
    - Exemplos: idade = *data_atual — data_nascimento*.
    - *nro_empregados* = soma dos empregados de um departamento.
    - **Pode ou não ser armazenado no BD**.

---

### Atributos - Domínio

Universo de valores que podem ser assumidos pôr um atributo.

Domínio pode ser:

- **Contínuo**
    - Quando assume um range de valores.
    - Ex: **Salário**.
- **Discreto**
    - Quando os valores são restritos.
    - Ex: **UF só pode ser SP ou RJ ou AM**.
    - Ex: Nome da pessoa, **somente alfabético**.

- **Domínio de um atributo**
- Pode assumir valor nulo (i.e., **null**).
- Ex: *nome_cliente*: **varchar**(50).
- Ex: *data_nascimento*: **date**.

---

### Atributos - Chave

- **Dentre os atributos** associados a uma entidade, sempre pode-se extrair um conjunto que identifica as diferentes ocorrências.
- Cada conjunto mínimo para essa identificação é chamado **chave candidata**.
- A **chave primária** ou simplesmente **chave**, é uma chave candidata **escolhida para identificar as diferentes ocorrências**, apresentando através de seu **conteúdo uma única vez**.

---

## Modelo Entidade Relacionamento

Modelagem de dados, descrição e representação da estrutura do banco de dados a ser criado.

Produtos da modelagem de dados:

                             **Modelo Lógico**

![](../imagens/aula-23-03.png)

              **Modelo Conceitual**

![](../imagens/aula-23-04.png)

                  **Modelo Físico**

![](../imagens/aula-23-05.png)

- **Modelo conceitual**
    - Representação em alto nível dos dados a serem manipulados o qual mostra a essência destes dados em poucos detalhes.
    - Determina as informações a serem armazenadas na base de dados de forma simplificada.
    - Mostra os relacionamentos entre as entidades.
    - O modelo conceitual é independente do (Sistema Gerenciador de banco de dados) SGBD e de quaisquer tecnologias e paradigmas de banco de dados.
- **Diagrama entidade relacionamento**
    - É uma representação do modelo conceitual. Descreve de forma macro o modelo de negócios de software que deseja desenvolver.
    - Representa os dados que fazem parte do negócio, através das entidades, atributos e relacionamentos.
    - Atributos, dados que caracterizam os negócio que desejamos modelar.
    - Entidade, representação do objeto que desejamos modelar, tabelas ou relações.
    - Relacionamento, associações entre as entidades, (tabelas) de um modelo.
- **Representação gráfica/notação DER**
    - **Atributos**, formas de representação.
        
        ![](../imagens/aula-23-06.png)
        
    - **Losangos** representam os relacionamentos.
        
        ![](../imagens/aula-23-07.png)
        
    - **Retângulos** representam as entidades.
        
        ![](../imagens/aula-23-08.png)
        

---

### Entidade

Representa um objeto, algo existente no mundo real.

       **Tipos de entidades**

![](../imagens/aula-23-09.png)

**Classificação**

Simples.

Supertipo.

Subtipo.

Intersecção.

Associativas.

- **Entidades supertipos e subtipos**
    - Possuem dependências, herança. Especialização e generalização.

![](../imagens/aula-23-10.png)

- **Entidades — Intersecção**
    - Relacionamentos múltiplos entre as entidades.
    - As chaves primárias das entidades vão para a intersecção.

![](../imagens/aula-23-11.png)

---

### Relacionamento

Associação entre **informações** de **diferentes entidades** (ou de uma mesma entidade).

           **Departamento**                                                                                       **Funcionário**

| Cod_Departamento | nome |
| --- | --- |
| 012 | Tecnologia |
| 013 | Produto |
| 014 | Atendimento |

**Relacionamento**

![](../imagens/aula-23-12.png)

| Cod_funcionario | nome | Cod_Departamento |
| --- | --- | --- |
| 001 | Ana | 014 |
| 002 | Gabriel | 012 |
| 003 | Beatriz | 013 |
- **Relacionamento unário** (auto relacionamento): apenas uma entidade participa do relacionamento.

![](../imagens/aula-23-13.png)

- **Relacionamento binário:** duas entidades participam do relacionamento.

![](../imagens/aula-23-14.png)

- **Relacionamento ternário**: três entidades participam do relacionamento.

![](../imagens/aula-23-15.png)

![](../imagens/aula-23-16.png)

- **Cardinalidade:** indica quantos registros de uma entidade se relacionam com outra entidade.

![](../imagens/aula-23-17.png)

**1:N (um-para-muitos):** 1 ocorrência de uma entidade relaciona-se com muitas ocorrências de outra entidade.

![](../imagens/aula-23-18.png)

**N:N (muito-para-muitos):** uma ou mais ocorrências de uma entidade relaciona-se com uma ou mais ocorrências da outra entidade.

![](../imagens/aula-23-19.png)

**1:N (um-para-um):** uma ocorrência de uma entidade relaciona-se com apenas uma ou ocorrência da outra entidade.

---

---

[← Sobrecarga de Métodos](22-sobrecarga-de-metodos.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Programação Orientada a Objetos VI →](24-programacao-orientada-a-objetos-vi.md)
