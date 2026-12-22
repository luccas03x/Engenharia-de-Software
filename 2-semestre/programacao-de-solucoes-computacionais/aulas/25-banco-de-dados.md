# Banco de Dados

> 💻 **Programação de Soluções Computacionais** · Aula 25 de 32  
> 📅 17/10/2023 · 👤 Danilo de Souza  
> 📎 [Material da aula (PPTX)](../materiais/aula-25-banco-de-dados.pptx)

## Banco de Dados

- **DDL — Linguagem de Definição de Dados:** criação (`create`) de tabelas, *views*, índices, atualização dessas estruturas (`alter`), assim como a remoção (`drop`).
- **DML — Linguagem de Manipulação de Dados:** manipulação de dados no banco (`insert`, `update`, `delete`).
- **DQL — Linguagem de Consulta de Dados:** consultar (`select`) os dados armazenados no banco.
- **DCL — Linguagem de Controle de Dados:** controlar o acesso aos dados do banco, adicionando (`grant`) e removendo (`revoke`) permissões de acesso.
- **DTL — Linguagem de Transação de Dados:** gerenciar as transações executadas no banco de dados, como iniciar (`begin`) uma transação, confirmá-la (`commit`) ou desfazê-la (`rollback`).

---

### DDL

#### Criando o Banco de Dados

- A primeira coisa a se fazer é criar o banco de dados. Para isso, é só digitar o comando abaixo:
    
    ```sql
    create database primeirobanco;
    ```
    
- Para verificar se o banco foi criado ou quais os bancos existentes, digite o comando:
    
    ```sql
    show databases;
    ```
    
- Após digitar um comando, execute o comando `CRTL + ENTER` ou clicando no ícone do raio na barra superior.

---

#### Criando Tabelas

- Para verificar quantas tabelas existem no banco de dados selecionados é só digitar:
    
    ```sql
    show tables;
    ```
    
- Para criar tabelas é só digitar o comando abaixo:
    
    ```sql
    CREATE TABLE primeira tabela (
    id int(30) NOT NULL, /** o NOT NULL define que campo não pode ser nulo */
    campo2 int(11) NOT NULL auto_increment, /** auto_increment o campo se preenche auto */
    campo3 decimal(5,2) NOT NULL
    primary key (id) /** define o campo id como chave primária */
    ) DEFAULT CHARSET = utf8; /** isso é uma constraint, define o conjunto de caracteres que vamos utilizar */
    ```
    
- A sequência apresentada no slide anterior mostra o comando `CREATE TABLE`, seguido do nome da tabela e entre parênteses, os campos da tabela separados por vírgula com exceção do último. Os campos devem ter o tipo definido, como mostrado.
- Para descrever a tabela criada, verificando sua estrutura interna, execute o seguinte comando :
    
    ```sql
    describe primeiratabela;
    ```
    
- **Obs.**: Ao tentar criar uma tabela como o mesmo nome de uma já existente na database, você irá apagar tudo sobrescrever esta tabela, para evitar isso, crie a tabela da seguinte forma:
    
    ```sql
    create table if not exists primeiratabela
    ```
    

---

#### Deletando o banco de dados

- Usando *constraints*, definindo a codificação de caracteres padrão para o nosso cenário, Brasil.

```sql
create database primeirobanco
default character set utf8
default collate utf8_general_ci;
```

- Apagando a database, para isso é só digitar o comando:

```sql
drop database primeirobanco;
```

---

#### Tipos de Dados

O tipo de dados de cada objeto (colunas).

Os tipos de dados SQL, alguns SGBD apresentam diferenças quantas às possibilidades de tipos de dados:

- <u>**Numéricos:**</u>
    
    
    | Tipo de Dado | Vai de | Até |
    | --- | --- | --- |
    | bit | 0 | 1 |
    | tinyint | 0 | 255 |
    | smallint | -32,768 | 32,767 |
    | int | -2,147,483,648 | 2,147,483,647 |
    | bigint | -9,223,372,036,854,775,808 | 9,223,372,036,854,775,807 |
    | decimal | -10^38+1 | 10^38-1 |
    | float | -1.79E + 308 | 1.79E + 308 |
    | real | -3.40E + 38 | 3.40E + 38 |
- <u>**Tipos de dados de data e hora:**</u>
    
    
    | Tipos de Dados | Descrição |
    | --- | --- |
    | DATE | Armazena data no formato YYYY-MM-DD. |
    | TIME | Armazena hora no formato HH:MI:SS. |
    | DATETIME | Armazena data e hora no formato YYYY-MM-DD HH:MI:SS |
    | TIMESTAMP | É um número que determina um momento específico (’1970-01-01 00:00:00’ UTC). |
    | YEAR | Armazena o ano no formato de 2 ou 4 dígitos. De 1901 a 2155 no formato de 4 dígitos. Faixa de 70 a 69, representando 1970 e 2069, dois dígitos. |
- <u>**Caracteres:**</u>
    
    
    | Tipos de Dados | Descrição |
    | --- | --- |
    | CHAR | Armazenamento fixo de até 8000 caracteres (preenche os espaços com zeros). |
    | VARCHAR | Armazenamento variável de até 8000 caracteres. |
    | VARCHAR (máx.) | Tamanho variável com caracteres máximos fornecidos, não suportado no MySQL. |
    | TEXT | Tamanho variável com tamanho máximo de 2GB de dados. |
- <u>**Unicode SQL e tipos de dados de String:**</u>
    
    
    | NCHAR | Armazenamento fixo de até 4000 caracteres. |
    | --- | --- |
    | NVARCHAR | Armazenamento variável de até 4000 caracteres. |
    | NVARCHAR (máx.) | Armazenamento variável de até 2GB. |
    | NTEXT | Dados unicode de armazenamento variável de até 2GB. |
- <u>**Tipos de dados binários:**</u>
    
    
    | BINARY | Armazenamento fixo de até 8000 bytes. |
    | --- | --- |
    | VARBINARY | Armazenamento variável de até 8000 bytes. |
    | VARBINARY (máx.) | Armazenamento variável de até 2GB. |
    | IMAGE | Armazenamento variável de até 2GB. |
- <u>**Tipos de dados variados:**</u>
    
    
    | CLOB | Objetos grandes de caracteres que podem contem até 2GB. |
    | --- | --- |
    | BLOB | Objetos grandes. |
    | XML | Armazenar XML. |
    | JSON | Armazenar JSON. |

---

### DML

#### Inserindo dados na tabela

```sql
insert into primeira tabela (campo2, campo3)
values (Danilo, Professor);
```

- Descrição do comando acima:
    - `INSERT INTO` = insira na tabela primeiratabela nos campos (campo2, campo3).
    - `values` = os valores (Danilo, Professor).
- Verificando o que foi inserido:

```sql
select * from primeiratabela;
```

---

#### Alterando a estrutura da tabela

- **Adicionando uma coluna à tabela:**
    
    ```sql
    ALTER TABLE primeira tabela add column campo4 int(11);
    ```
    
- **Removendo uma coluna da tabela:**
    
    ```sql
    ALTER TABLE primeiratabela drop column campo4;
    ```
    
- **Adicionando uma coluna em posições específicas da tabela:**
    
    ```sql
    ALTER TABLE primeiratabela add column campo4 int(11) AFTER campo2;
    ```
    
- Por padrão o ALTER coloca o campo na última posição. Para colocar a tabela em primeiro lugar:
    
    ```sql
    ALTER TABLE primeira add column campo4 int(11) FIRST;
    ```
    
- **Alterando o tipo de dados do campo e as constraints.**
    - A primeiratabela possui o campo4 int(11) definido nesta forma. Para alterar o tipo de dados deste campo e adicionar constraints, digite o comando a seguir:
    
    ```sql
    ALTER TABLE primeiratabela modify column campo4 varchar(11) not null;
    ```
    
    - `ALTER TABLE` = altere a primeiratabela, `modify column` = modificando a coluna campo4, mudando o tipo de dados de int para varchar e inserindo a *constraint not null*.
- **Alterando o nome do campo ou coluna.**
    - A primeiratabela possui o campo4, para alterar o nome deste campo, digite o comando a seguir:
    
    ```sql
    ALTER TABLE primeiratabela change column campo 4 campo 5 varchar(11) not null;
    ```
    
    - `ALTER TABLE` = altere a primeiratabela, `change column` = modificando a coluna campo4, mudando seu nome para campo5.
    - NOTA: O comando `change` também altera o tipo de dados e as constraints.
- **Alterando o nome da tabela.**
    
    ```sql
    ALTER TABLE primeiratabela rename to segundatabela;
    ```
    
- **Adicionando primary key, caso tenha esquecido.**
    
    ```sql
    ALTER TABLE primeiratabela add primary key id(11);
    ```
    
    - `ALTER TABLE` = altere a primeiratabela, adicionando a primary key ao campo id.
- **Apagando a tabela.**
    
    ```sql
    DROP TABLE if exists segundatabela;
    ```
    

---

---

[← Programação Orientada a Objetos VI](24-programacao-orientada-a-objetos-vi.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Prova A1 →](26-prova-a1.md)
