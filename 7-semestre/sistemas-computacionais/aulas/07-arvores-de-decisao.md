# Árvores de Decisão

> 💾 **Sistemas Computacionais** · Aula 7 de 8  
> 📅 17/04/2026 · 👤 Priscila Correa, Edgard Luiz  
> 📎 [Material da aula (PDF)](../materiais/aula-07-arvores-de-decisao.pdf)

## **Correção da Lista: Aprendizagem de Máquina**

A aula começou com a correção de uma lista de estudos de caso:

| Caso | Abordagem |
| --- | --- |
| **Prever evasão de alunos** | **Supervisionado** (classificação). Variáveis: frequência, notas, acessos ao ambiente virtual. Limitação: dados desbalanceados e fatores que não aparecem nos dados (problemas pessoais). |
| **Crédito: acerta no treino e erra na prática** | **Overfitting**. Soluções: mais dados, validação cruzada, simplificar o modelo, regularização. |
| **Recomendação em e-commerce** | **Filtragem colaborativa** ou agrupamento de clientes parecidos. Dados: histórico de compras, buscas, avaliações. |
| **Prever doenças por exames** | **Supervisionado**: coleta, limpeza, treino, teste e validação. Desafios: privacidade, vieses e explicar a decisão ao médico. |
| **Otimizar rotas em tempo real** | **Aprendizado por reforço**: o agente recebe recompensa quando escolhe rotas mais rápidas. |
| **Baixo desempenho no treino e no teste** | **Underfitting**. Soluções: modelo mais complexo, mais atributos, treinar mais. |
| **Dados sem rótulos** | **Não supervisionado**: agrupamento (*clustering*) para encontrar padrões e segmentos. |
| **Falha ao generalizar** | **Overfitting**: o modelo "decorou" o treino. Corrigir com mais dados, regularização ou poda. |
| **Prever falhas em máquinas** | **Supervisionado** com dados dos sensores (manutenção preditiva). |
| **Papel dos dados** | **Qualidade**, **quantidade** e **diversidade** dos dados definem o resultado. Dados ruins geram modelos ruins. |

---

## **O que é uma Árvore de Decisão**

- É uma técnica de **aprendizagem indutiva** e **simbólica**: aprende a partir de exemplos representados por pares **atributo-valor**.
- Usa a estratégia de **dividir para conquistar**: um problema complexo é quebrado em subproblemas mais simples, e a mesma estratégia é aplicada a cada um.

### **Estrutura**

| Parte | Significado |
| --- | --- |
| **Raiz** | O primeiro teste da árvore |
| **Nó de decisão** | Um **teste** em um atributo |
| **Ramo** | Um possível **valor** do atributo |
| **Folha** | A **classe** final (a resposta) |

- Cada caminho da raiz até uma folha é uma **regra de classificação**.

### **Quando Usar**

- Exemplos descritos por pares atributo-valor.
- A resposta (classe) tem valores **discretos**.
- Os dados podem ter ruído.
- Exemplos: diagnóstico médico, diagnóstico de equipamentos, análise de crédito.

---

## **Como a Árvore é Construída**

1. Escolher um atributo.
2. Criar um ramo para cada valor desse atributo.
3. Passar os exemplos para as folhas, de acordo com o valor.
4. Se todos os exemplos de uma folha são da **mesma classe**, ela vira uma folha com essa classe. Senão, repetir os passos 1 a 4 nessa folha.

> [!NOTE]
> **O grande problema:** qual atributo escolher em cada nó? Uma boa divisão é aquela em que cada parte fica com exemplos **da mesma classe**. Uma divisão que mantém as mesmas proporções em todas as partes é **inútil**.

---

## **Entropia**

- Mede a **impureza** (a desordem) de um conjunto de exemplos.

$$\text{Entropia}(S) = -p_{+} \log_2 p_{+} - p_{-} \log_2 p_{-}$$

- Se **todos** os exemplos são da mesma classe, a entropia é **0** (mínima).
- Se é **meio a meio**, a entropia é **1** (máxima).

**Exemplo:** 14 exemplos, 9 positivos e 5 negativos $[9+, 5-]$:

$$\text{Entropia} = -\tfrac{9}{14}\log_2\tfrac{9}{14} - \tfrac{5}{14}\log_2\tfrac{5}{14} = 0{,}940$$

---

## **Ganho de Informação**

- Mede o quanto a **entropia diminui** quando os exemplos são divididos por um atributo.
- O atributo escolhido em cada nó é o que tem o **maior ganho**.

$$\text{Ganho}(S, A) = \text{Entropia}(S) - \sum_{v} \frac{|S_v|}{|S|}\,\text{Entropia}(S_v)$$

### **Exemplo: "Jogar ou Não Jogar" pelo Tempo**

| Tempo | Exemplos | Entropia |
| --- | --- | --- |
| Sol | 2 sim, 3 não | 0,971 |
| Nublado | 4 sim, 0 não | 0,0 |
| Chuva | 3 sim, 2 não | 0,971 |

$$\text{Info(tempo)} = \tfrac{5}{14} \cdot 0{,}971 + \tfrac{4}{14} \cdot 0 + \tfrac{5}{14} \cdot 0{,}971 = 0{,}693$$

$$\text{Ganho(tempo)} = 0{,}940 - 0{,}693 = 0{,}247$$

### **Atributos Numéricos**

- O atributo é dividido em dois grupos por um **ponto de referência**: valores **menores** e **maiores** que ele.
- O ponto costuma ser a **média entre dois valores consecutivos** de classes diferentes.
- Exemplo: temperatura < 70,5 e temperatura > 70,5 deu **ganho de 0,045**, bem menor que o do tempo (0,247). Então o **tempo** é um atributo melhor para a raiz.

---

## **Critérios de Parada**

- Todos os exemplos são da mesma classe.
- Todos os exemplos têm os mesmos valores, mas classes diferentes.
- O número de exemplos ficou abaixo de um limite.
- Nenhuma divisão traz um ganho relevante.

> [!NOTE]
> **Curiosidade:** encontrar a menor árvore possível que acerta todos os exemplos é um problema **NP-completo**. Por isso, algoritmos como **ID3**, **C4.5** e **CART** usam heurísticas (como o ganho de informação) para escolher os atributos.

---

[← Sistemas de Numeração](06-sistemas-de-numeracao.md) | [📚 Sistemas Computacionais](../README.md) | [Hierarquia de Memória →](08-hierarquia-de-memoria.md)
