# Machine Learning V

> 🤖 **Inteligência Artificial** · Aula 8 de 8  
> 📅 08/10/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-08-machine-learning-v.pdf)

## **Aprendizado Semissupervisionado**

O aprendizado semissupervisionado combina os paradigmas supervisionado e não supervisionado.

- **Definição:** Utiliza uma **pequena quantidade de dados rotulados** junto com uma **grande quantidade de dados não rotulados** durante o treinamento.
- **Motivação:** No mundo real, obter dados rotulados é caro e exige especialistas, enquanto dados não rotulados são abundantes e baratos.
- **Benefício:** Melhora significativamente a acurácia em relação ao uso apenas de poucos dados rotulados.
- **Aplicações:** Classificação de páginas web, análise de fala e classificação de sequências proteicas.

### **Redes Adversariais Generativas Semissupervisionadas (SGAN)**

Uma evolução das GANs tradicionais para tarefas de classificação com poucos dados.

- **Arquitetura:** Possui três componentes principais: Gerador, Discriminador e Classificador.
- **Papel do Discriminador:** No SGAN, o discriminador tem função dupla: diferencia se uma imagem é "Real/Falsa" e atua como classificador para as categorias do dataset (ex: dígitos de 0 a 9 no MNIST).
- **Vantagem:** O modelo aprende representações e extração de características tanto na tarefa generativa quanto na classificação, sendo altamente eficiente em termos de dados.

### **Pseudo-rotulagem (Pseudo-labeling)**

Técnica para converter qualquer algoritmo supervisionado em semissupervisionado.

1. **Treinamento Inicial:** Treina-se o modelo com os dados rotulados disponíveis.
2. **Previsão:** O modelo prevê rótulos para os dados não rotulados.
3. **Filtragem por Confiança:** Apenas as observações com **alta pontuação de confiança** (ex: $> 0.9$) são incorporadas ao dataset.
4. **Re-treinamento:** O modelo é retreinado com o conjunto de dados aumentado (originais + pseudo-rotulados).

---

## **Aprendizado por Reforço (RL)**

Abordagem onde um agente aprende a tomar decisões para maximizar recompensas acumuladas através de interação direta com o ambiente.

### **Componentes Fundamentais**

- **Agente (Agent):** O tomador de decisões.
- **Ambiente (Environment):** O mundo onde o agente interage.
- **Estado ($s$):** A situação atual do ambiente.
- **Ação ($a$):** A decisão tomada pelo agente.
- **Recompensa ($r$):** Feedback numérico após a ação.
- **Política ($\pi$):** A estratégia que define a ação a ser tomada em cada estado.

### **Objetivo do Agente**

Maximizar o retorno acumulado a longo prazo ($G_t$), utilizando um **fator de desconto** ($\gamma$) para ponderar recompensas futuras:

$$
G_t = \sum_{k=0}^{\infty} \gamma^k r_{t+k}
$$

---

## Dilema Exploração vs. Explotação

O equilíbrio central para a inteligência adaptativa no RL.

- **Exploração (Exploration):** Experimentar ações desconhecidas para descobrir novos retornos e evitar ótimos locais subótimos.
- **Explotação (Exploitation):** Aproveitar o conhecimento já adquirido para maximizar a recompensa imediata.

### Estratégias de Resolução (Exemplo: Multi-armed Bandit)

| **Estratégia** | **Descrição** |
| --- | --- |
| **Guloso (Greedy)** | Escolhe sempre a ação com maior recompensa estimada. Não explora.+1 |
| **$\epsilon$-Gulosa** | Explora aleatoriamente com probabilidade $\epsilon$ e escolhe a melhor ação com $1-\epsilon$. |
| **UCB** | Escolhe ações com base na estimativa de valor somada a um termo de incerteza (otimismo perante o desconhecido).+1 |
| **Thompson Sampling** | Utiliza o Teorema de Bayes para amostrar distribuições de probabilidade das recompensas de cada ação . |

---

## Q-Learning

Um algoritmo de RL *off-policy* para encontrar a política ótima através de uma tabela de valores de estado-ação (Q-table).

### Equação de Atualização de Bellman

O valor de um par (estado, ação) é atualizado da seguinte forma:

$$
Q(s,a) \leftarrow Q(s,a) + \alpha [r + \gamma \max_{a'} Q(s',a') - Q(s,a)]
$$

**Onde:**

• $\alpha$: Taxa de aprendizado.

• $r$: Recompensa imediata.

• $\gamma$: Fator de desconto.

• $\max_{a'} Q(s',a')$: Estimativa do melhor valor futuro no próximo estado.

** Exemplo Prático: Frozen Lake** 

- O agente deve cruzar um lago congelado até um objetivo ("Presente") sem cair em buracos.
- O ambiente é **estocástico** (escorregadio), tornando as transições probabilísticas.
- O aprendizado é monitorado pela média de recompensas acumuladas ao longo de milhares de episódios.

---

---

[← Machine Learning IV](07-machine-learning-iv.md) | [📚 Inteligência Artificial](../README.md)
