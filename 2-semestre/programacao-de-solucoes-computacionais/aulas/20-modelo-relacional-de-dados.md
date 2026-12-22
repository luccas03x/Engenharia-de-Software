# Modelo Relacional de Dados

> 💻 **Programação de Soluções Computacionais** · Aula 20 de 32  
> 📅 03/10/2023 · 👤 Danilo de Souza  
> 📎 [Material da aula (PPTX)](../materiais/aula-20-modelo-relacional-de-dados.pptx)

- O paradigma **relacional**, é uma coleção de relações que também podem ser chamadas de tabelas.
- Características:
    - Os dados são agrupados em relações/tabelas (relações de colunas e linhas).
    - As colunas representam os atributos da entidade.
    - As linhas ou tuplas representam instâncias da entidade.
    - Cada relação possui um conjunto de atributos (colunas ou campos).
    - Cada relação irá possuir registros/tuplas em suas linhas.

![](../imagens/aula-20-01.png)

| Nome | RA | Idade | Endereço | Nota |
| --- | --- | --- | --- | --- |
| Fernando | 123564 | 20 | Rua 12 | 9 |
| Juan | 125635 | 19 | Rua 10 | 5 |
| Maria | 125362 | 18 | Rua 20 | 10 |
| Clara | 1253952 | 23 | Rua 15 | 8 |
| Mariza | 1548363 | 17 | Rua 23 | 10 |
| Thiago | 1253426 | 25 | Rua 45 | 7 |

![](../imagens/aula-20-02.png)

---

## Conceitos básicos

- O modelo relacional é um conjunto de relações.
- Cada relação é uma tabela com valores, na qual cada linha é uma coleção de dados relacionados.
- Cada registro inserido na representa algo do mundo real que armazenamos na nossa base de dados, para consulta posterior.
- O modelo relacional se baseia em álgebra relacional e cálculo relacional.

---

## Estrutura da tabela em banco de dados relacional.

- <u>**Tabela**</u> — Estrutura bidimensional composta por linhas (tuplas) e campos (atributos).

                                                                 **Departamento** 

*Campo ou Atributo* →

*Linha ou tupla* →

| Cod_departamento | Nome |
| --- | --- |
| D001 | Financeiro |
| D002 | Engenharia |
| D003 | Comercial |
- <u>**Chave primária</u> (PK — Primary Key):** Atributo identificador de um determinado registro. A chave primária não pode ser repetida, ou seja, o conjunto de valores que constituem a chave primária deve ser único dentro de uma tabela.
    - **Chave primária simples:** apenas um atributo (campo) compõe a chave primária.
    - **Chave primária composta:** mais de um atributo compõe a chave primária.

                                                                 **Departamento** 

*Chave Primária* →

| Cod_departamento | Nome |
| --- | --- |
| D001 | Financeiro |
| D002 | Engenharia |
| D003 | Comercial |
- <u>**Chave Estrangeira</u> (FK — Foreign Key):** Utilizada quando precisamos que o valor de um atributo seja validado (reconhecido, identificado) a partir do valor do atributo de uma outra tabela. Estabelece uma relação de dependência entre as tabelas.

          **Departamento                                                                 Funcionário** 

| (PK) 
Cod_departamento | 
Nome |
| --- | --- |
| D001 | Financeiro |
| D002 | Engenharia |
| D003 | Comercial |

| (PK) Cod_Funcionario | 
Nome | 
        CPF | (FK) Cod_departamento |
| --- | --- | --- | --- |
| 12 | Ana | 02359803260 | D001 |
| 13 | Caio | 24685760263 | D002 |
| 14 | Denis | 14692045113 | D003 |
- <u>**Chave, Integridade**</u> — devem ser observadas dois tipos de integridade:
    - **Integridade de Entidades** (cada tabela deve ter exatamente uma chave primária).
    - **Integridade Referencial** (cada chave estrangeira deve ser consistente com sua chave primária correspondente).

                                                                                       **Tabela disciplina** 

*chave primária* →

| id_disciplina | nome_disciplina | dia | horário |
| --- | --- | --- | --- |

                                           **Tabela aluno** 

| id_aluno | nome_aluno | ra | id_disciplina |
| --- | --- | --- | --- |

← *chave estrangeira*

- <u>**Chaves, Integridade Referencial:**</u>
    - O valor da **chave estrangeira** deve **existir na tabela empresa** ou ser NULO.
    - Quando um registro da tabela **empresa for excluído**, todos os registros da tabela pessoa que façam referência a esse registro devem **ter o valor da sua chave estrangeira alterado para NULO**.

---

## Mapeamento de tipos entidade

- **Entidade forte**, não depende de outras entidades para existir, cria-se a entidade, define-se os atributos e escolhe a chave primária.

![](../imagens/aula-20-03.png)

- **Entidade fraca**, (D) depende de outras entidades para existir, cria-se uma relação com a outra entidade (E), inclui-se a chave primária de (E) como chave estrangeira de (D).

![](../imagens/aula-20-04.png)

 

---

## Grau de Relacionamento

- Relacionamento unário, ou auto relacionamento. É quando existe relacionamento entre apenas uma entidade.

![](../imagens/aula-20-05.png)

- Relacionamento binário. É quando existe relacionamento entre apenas duas entidades.

![](../imagens/aula-20-06.png)

- Relacionamento ternário, ou auto relacionamento. É quando existe relacionamento entre três entidades.

![](../imagens/aula-20-07.png)

---

## Mapeamento de relacionamento

- **Relacionamento Binário 1:1**, apenas um registro de entidade (E) é referenciado na outra (D).
    - Incluir a chave primária de D como chave estrangeira em E.

![](../imagens/aula-20-08.png)

- **Relacionamento Binário 1:N**, um reigstro de uma entidade (E) pode referenciar vários registros na outra (D).
    - Incluir a chave primária de D como chave estrangeira em E.

![](../imagens/aula-20-09.png)

- **Relacionamento Binário N:N**, neste tipo de relacionamento cada entidade pode referenciar múltiplas unidades da outra.
    - **Cria-se uma nova relação** para representar o tipo de relacionamento.
    - **Inclui-se as chaves primárias duas entidades** como chaves estrangeiras na nova entidade.

![](../imagens/aula-20-10.png)

---

---

[← Mapeamento de Entidades](19-mapeamento-de-entidades.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Programação Orientada a Objetos V →](21-programacao-orientada-a-objetos-v.md)
