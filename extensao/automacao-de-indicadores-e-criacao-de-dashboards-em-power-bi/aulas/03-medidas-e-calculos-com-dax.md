# Medidas e Cálculos com DAX

> 📈 **Automação de Indicadores e Criação de Dashboards em Power BI** · Aula 3 de 4  
> 📅 13/11/2024 · 👤 Alexandre Iartelli

## **Colunas Calculadas x Medidas**

- Com as tabelas tratadas e relacionadas, o próximo passo da **modelagem** é criar os **cálculos**, usando a linguagem **DAX** (*Data Analysis Expressions*).
- O DAX parece com as fórmulas do Excel, mas trabalha com **tabelas e colunas inteiras**, e não com células.

| Coluna calculada | Medida |
| --- | --- |
| Calculada **linha a linha** e guardada na tabela | Calculada **na hora**, conforme os filtros do relatório |
| Ocupa memória | Não ocupa espaço na tabela |
| Bom para **classificar** cada linha (faixa salarial, ativo/demitido) | Bom para **resumir** (totais, médias, contagens, percentuais) |
| Usada em filtros, linhas e eixos | Usada nos **valores** dos visuais |

> [!NOTE]
> **Regra prática:** se o resultado precisa mudar quando o usuário filtra o relatório (por área, por ano...), é uma **medida**.

- Boa prática: criar uma tabela vazia só para guardar as medidas (por exemplo, **_Medidas**), para não misturá-las com as colunas das bases.

---

## **Primeiras Medidas**

Criadas em *Página Inicial > Nova Medida*, usando a **BaseFuncionarios**:

```text
Total Funcionários = COUNTROWS(BaseFuncionarios)

Gasto Salarial = SUM(BaseFuncionarios[Salario Base])

Salário Médio = AVERAGE(BaseFuncionarios[Salario Base])

Total Impostos = SUM(BaseFuncionarios[Impostos])
```

| Função | O que faz |
| --- | --- |
| `SUM` | Soma uma coluna |
| `AVERAGE` | Média |
| `COUNT` / `COUNTA` | Conta valores (números / qualquer valor) |
| `COUNTROWS` | Conta as linhas de uma tabela |
| `DISTINCTCOUNT` | Conta valores **distintos** |
| `MIN` / `MAX` | Menor e maior valor |

- Resultado com a base do curso: **539 funcionários** e um salário base médio de cerca de **R$ 12,7 mil**.

---

## **CALCULATE: o Coração do DAX**

- `CALCULATE` faz um cálculo **mudando o filtro**. É a função mais importante do DAX.

```text
Funcionários Ativos =
    CALCULATE( [Total Funcionários], BaseFuncionarios[Data de Demissao] = BLANK() )

Funcionários Desligados = [Total Funcionários] - [Funcionários Ativos]
```

- Na base do curso: **103 desligados** e **436 ativos**.

### **DIVIDE e Percentuais**

```text
% Turnover = DIVIDE( [Funcionários Desligados], [Total Funcionários] )
```

- `DIVIDE` é melhor que o operador `/` porque **não dá erro** quando o denominador é zero.
- Depois, formatar a medida como **percentual** na guia *Ferramentas de Medida*.

---

## **Colunas Calculadas Úteis**

```text
Status = IF( ISBLANK(BaseFuncionarios[Data de Demissao]), "Ativo", "Desligado" )

Custo Total = BaseFuncionarios[Salario Base] + BaseFuncionarios[Impostos]
            + BaseFuncionarios[Beneficios] + BaseFuncionarios[VT] + BaseFuncionarios[VR]
```

### **Trazendo Dados de Outra Tabela**

- `RELATED` busca uma coluna da tabela do **lado "um"** do relacionamento (como um PROCV, mas usando o relacionamento já criado):

```text
Nível = RELATED( BaseCargos[Nível] )
```

> [!NOTE]
> **Por isso os relacionamentos da aula passada importam:** sem eles, o `RELATED` não funciona, e as medidas não respeitam os filtros de outras tabelas.

---

## **Inteligência de Tempo**

- Com a **BaseCalendario** relacionada, o DAX consegue fazer cálculos por período:

```text
Contratos Acumulados no Ano =
    TOTALYTD( SUM(BaseClientes[Valor Contrato Anual]), BaseCalendario[Data] )

Contratos Ano Anterior =
    CALCULATE( SUM(BaseClientes[Valor Contrato Anual]), SAMEPERIODLASTYEAR(BaseCalendario[Data]) )
```

| Função | Retorna |
| --- | --- |
| `TOTALYTD` | Acumulado do ano até a data |
| `SAMEPERIODLASTYEAR` | O mesmo período no ano anterior |
| `DATESBETWEEN` | Um intervalo de datas |

- Esse é o motivo de a tabela calendário ser **contínua, sem buracos**: as funções de tempo dependem disso.

---

[← Ferramentas de Dados e Relacionamentos](02-ferramentas-de-dados-e-relacionamentos.md) | [📚 Automação de Indicadores e Criação de Dashboards em Power BI](../README.md) | [Criando o Dashboard →](04-criando-o-dashboard.md)
