# Ferramentas de Dados e Relacionamentos

> 📈 **Automação de Indicadores e Criação de Dashboards em Power BI** · Aula 2 de 4  
> 📅 06/11/2024 · 👤 Alexandre Iartelli  
> 📎 [Material da aula (PPTX)](../materiais/aula-02-ferramentas-de-dados-e-relacionamentos.pptx)  
> 📎 [Material da aula (XLSX)](../materiais/aula-02-ferramentas-de-dados-e-relacionamentos-2.xlsx)  
> 📎 [Material da aula (XLSX)](../materiais/aula-02-ferramentas-de-dados-e-relacionamentos-3.xlsx)  
> 📎 [Material da aula (XLSX)](../materiais/aula-02-ferramentas-de-dados-e-relacionamentos-4.xlsx)

## **Ferramentas de Dados**

Continuando no **Power Query** com a BaseFuncionarios da aula passada, agora juntando outras bases: **BaseCargos**, **BaseNivel** e **BaseClientes**.

### **Agrupar Por**

- Cria uma **tabela resumo** a partir da tabela principal, parecido com uma **Tabela Dinâmica** do Excel.
- Antes, **duplicamos** a BaseFuncionarios (botão direito > Duplicar) para não alterar a original. A cópia virou **ResumoPorArea**.

| Modo | Uso | Exemplo |
| --- | --- | --- |
| **Básico** | Agrupa por **uma** coluna | Quantidade de funcionários por área (contagem de linhas) |
| **Avançado** | Agrupa por **várias** colunas e várias operações | Por Área e Cargo: quantidade de funcionários, total de impostos e total de salário base |

- Resultado do básico: a **Área 10** tem **119 funcionários**.

---

### **Mesclar Consultas (o "PROCV" do Power Query)**

- Na BaseFuncionarios só temos códigos (cargo **OPV**, área **10**). O significado está em outra tabela: a **BaseCargos**.
- **Mesclar Consultas** puxa colunas de uma tabela para outra a partir de uma **coluna em comum** (a chave). Aqui, a chave é o **Cargo**.

Passo a passo:

1. Importar a BaseCargos (*Nova Fonte > Excel*), usar a primeira linha como cabeçalho e renomear a consulta.
2. Selecionar a **BaseFuncionarios** (a tabela que vai **receber** as informações).
3. *Página Inicial > Combinar > Mesclar Consultas*, escolher a BaseCargos e clicar na coluna **Cargo** nas duas tabelas.
4. Aparece uma coluna com o valor **Table**: clicar no filtro dela e marcar só o que queremos (Nível, Área, Quadro, Bônus, Contratação).
5. Desmarcar **"Usar o nome da coluna original como prefixo"**, senão todas as colunas ficam com "BaseCargos." na frente.

---

### **Acrescentar Consultas**

| Mesclar | Acrescentar |
| --- | --- |
| Junta **colunas** de outra tabela (lado a lado) | Junta **linhas** de outra tabela (uma embaixo da outra) |
| Precisa de uma chave em comum | Precisa que os **nomes das colunas sejam iguais** |

- Exercício: juntar **FuncionariosAtuais** e **FuncionariosAntigos** em uma única tabela com *Acrescentar Consultas como Novas*.

> [!NOTE]
> **Atenção:** se uma tabela tem "Nome Completo" e a outra "Nome do Funcionário", o Power BI cria **duas colunas** diferentes, cada uma preenchida pela metade. Por isso é importante manter um **padrão de nomes**.

- Para excluir depois, é preciso apagar primeiro a tabela combinada (FuncionariosTotais), porque ela **depende** das outras duas.

### **Importar uma Pasta Inteira**

- *Nova Fonte > Pasta*: importa **vários arquivos de uma vez** (exercício com a pasta *Bases Divididas*).
- A tabela vem com uma coluna **Content** (Binary). Clicando no filtro dela, escolhemos a aba (Plan1) e os arquivos são combinados em uma tabela só.

### **Atualizando as Bases**

- Não precisa refazer nada quando a planilha muda: *Página Inicial > Atualizar* reaplica todas as **Etapas Aplicadas**.
- Se os arquivos mudarem de pasta, o Power BI não os encontra. Solução: *Transformar Dados > Configurações da fonte de dados* e atualizar o caminho.

---

## **Relacionamentos**

- Em vez de trazer tudo para uma tabela só (Mesclar), o jeito mais inteligente é **conectar** as tabelas na aba **Modelo**.
- Por isso, apagamos da BaseFuncionarios as colunas que vieram do Mesclar e as colunas de data criadas na aula passada.

### **Tabela Calendário**

- Uma tabela à parte, só com **datas** e suas características (ano, mês, dia da semana...), que serve de **referência de tempo** para todas as análises.
- Criada com uma **Consulta em branco** e uma fórmula em **linguagem M**:

```text
= List.Dates(#date(1900,1,1),
             Number.From(DateTime.LocalNow()) - Number.From(#date(1900,1,1)),
             #duration(1,0,0,0))
```

- Gera uma lista de datas de **01/01/1900 até hoje**, um dia após o outro, **sem buracos**. Depois: *Para a Tabela*, renomear para **BaseCalendario**, coluna **Data**, tipo **Data**, e adicionar as colunas de ano, mês etc.

### **Chave Primária x Chave Estrangeira**

| Chave Primária | Chave Estrangeira |
| --- | --- |
| Valores **únicos**, não se repetem | Valores que **se repetem** |
| Cargo na **BaseCargos** (cada cargo aparece uma vez) | Cargo na **BaseFuncionarios** (vários funcionários no mesmo cargo) |

- Na aba Modelo, basta **arrastar** a coluna de uma tabela para a coluna correspondente da outra.
- As colunas **não precisam ter o mesmo nome**, mas precisam ter o **mesmo tipo de conteúdo**. Ex.: *Data* (BaseCalendario) com *Data de Nascimento* (BaseFuncionarios).
- Para corrigir: botão direito na linha > Excluir, ou *Página Inicial > Gerenciar Relações*.

### **O Modelo Final**

```text
BaseNivel ──(COD Nível)── BaseCargos ──(Cargo)── BaseFuncionarios ──(Data Nasc.)── BaseCalendario
                              │                                                       │
                              └──────(Cargo)── BaseClientes ──(Data Início Contrato)──┘
```

- **Relação indireta:** a BaseNivel não está ligada direto à BaseFuncionarios, mas como as duas se ligam à BaseCargos, dá para contar funcionários por **Setor Responsável** (da BaseNivel).
- Teste na aba Relatório: uma **matriz** com *Nível* (BaseCargos) nas linhas e *Salário Base* (BaseFuncionarios) nos valores funciona **por causa do relacionamento**.

### **Como Saber se as Relações Estão Certas**

| Sintoma | Causa |
| --- | --- |
| **Mesmo valor em todas as linhas** | Não existe relação entre as tabelas |
| **Só uma linha com valor** | A relação foi feita pela **coluna errada**: excluir e refazer |

---

[← Introdução ao Power BI e Tratamento de Dados](01-introducao-ao-power-bi-e-tratamento-de-dados.md) | [📚 Automação de Indicadores e Criação de Dashboards em Power BI](../README.md) | [Medidas e Cálculos com DAX →](03-medidas-e-calculos-com-dax.md)
