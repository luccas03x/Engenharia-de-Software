# Regressão em Machine Learning

> 🤖 **Inteligência Artificial** · Aula 3 de 8  
> 📅 03/09/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-03-regressao-em-machine-learning.pdf)

## O que é Regressão em Machine Learning?

### 1. Definição

Regressão é uma técnica de **aprendizado de máquina supervisionado** usada para prever valores numéricos contínuos. Por exemplo, você pode usá-la para prever o preço de uma casa, a nota de um aluno ou a demanda futura por um produto. O termo "supervisionado" significa que o algoritmo aprende a partir de exemplos que já são conhecidos, onde existem variáveis de entrada (características) e a saída esperada (rótulo/alvo). No caso da regressão, o rótulo é um número real.

---

### 2. Diferença para Classificação

- **Classificação**: Prever categorias (por exemplo: spam/não-spam, doente/sadio).
- **Regressão**: Prever valores contínuos (por exemplo: preço, temperatura, peso).

Alguns exemplos práticos incluem:

- Previsão do preço de imóveis com base em área, localização, e número de quartos.
- Estimar o consumo de energia elétrica em função da temperatura.
- Previsão de vendas de um produto.

---

### 3. Modelos de Regressão

Os modelos de regressão mais comuns no aprendizado de máquina são:

- **Regressão Linear**: O objetivo é ajustar uma linha (ou hiperplano) para minimizar o erro entre os valores previstos e os valores reais. A fórmula é dada por:
    
    $$
    y=\beta_{0}+\beta_{1}x_{1}+\beta_{2}x_{2}+...+\beta_{n}x_{n}+\epsilon
    $$
    
- **Regressão Polinomial**: Uma extensão da regressão linear que inclui termos quadráticos, cúbicos, e outros para prever curvas mais complexas.
- **Regressão Logística**: Apesar do nome, é usada para **classificação binária**. Ela transforma a saída em uma probabilidade por meio de uma função sigmoide.

---

### 4. Erros e Avaliação

Para avaliar a qualidade de um modelo de regressão, são usadas algumas métricas comuns:

- **MSE** (Mean Squared Error): Média dos erros ao quadrado.
- **RMSE** (Root Mean Squared Error): A raiz do MSE, que tem a mesma escala do alvo.
- **MAE** (Mean Absolute Error): Média dos valores absolutos do erro.
- **R2** (Coeficiente de Determinação): Mede o quanto da variabilidade dos dados é explicada pelo modelo.

---

### 5. O Ciclo da Regressão no Machine Learning

O processo de regressão segue um ciclo com as seguintes etapas:

1. **Coleta de dados** (por exemplo: preços de casas e suas características).
2. **Pré-processamento** (limpeza, normalização, divisão entre dados de treino e teste).
3. **Treinamento do modelo** (por exemplo: regressão linear).
4. **Avaliação** (usando métricas como MSE, MAE, R2).
5. **Ajuste de hiperparâmetros** (por exemplo: regularização Ridge/Lasso).
6. **Implantação** (usar o modelo para prever novos dados).

---

## Ajuste de Parâmetros em Regressão

### 1. A Ideia Geral

Ao treinar um modelo de regressão, o objetivo é encontrar os valores ideais dos parâmetros (pesos) que minimizam a diferença entre as previsões do modelo e os valores reais. Essa diferença é medida por uma

**função de custo** (ou função de perda). O processo de ajuste busca encontrar o ponto mínimo dessa função de custo.

Exemplos de funções de custo incluem:

- **Regressão Linear**: O erro quadrático médio é usado.
    
    $$
    J(\beta)=\frac{1}{n}\sum_{i=1}^{n}(y_{i}-\hat{y}_{i})^{2}
    $$
    
- **Regressão Logística**: A entropia cruzada é usada.
    
    $$
    J(\beta)=-\frac{1}{n}\sum_{i=1}^{n}[y_{i}log(\hat{y}_{i})+(1-y_{i})log(1-\hat{y}_{i})]
    $$
    

---

### 2. Algoritmos de Ajuste

- **Solução Analítica (Equações Normais)**:
    - Usada na Regressão Linear.
    - Tem uma fórmula fechada que permite um cálculo direto, sem a necessidade de iterações.
        
        $$
        \hat{\beta}=(X^{T}X)^{-1}X^{T}y
        $$
        
    - Sua limitação é que se torna inviável para grandes conjuntos de dados, pois a matriz XTX pode ser gigante ou mal-condicionada.
- **Gradiente Descendente (GD)**:
    - É um método iterativo usado quando não há uma solução fechada ou quando os dados são grandes.
    - A atualização dos parâmetros é feita usando a fórmula:
        
        $$
        \beta:=\beta-\alpha\cdot\nabla J(\beta)
        $$
        
        - $α$ é a **taxa de aprendizado** e $∇J(β)$ é o gradiente.
    - Existem variantes, como o **Batch GD** (usa todo o dataset para cada atualização) , o **Stochastic GD (SGD)** (usa uma amostra por vez, sendo mais rápido, mas ruidoso) , e o **Mini-batch GD** (um meio-termo entre os dois).
- **Métodos de Otimização Avançados**:
    - São variações do Gradiente Descendente que aceleram a convergência.
    - **Momentum**: Acumula gradientes passados para evitar oscilações.
    - **AdaGrad**: Ajusta a taxa de aprendizado para cada parâmetro individualmente.
    - **RMSProp**: Normaliza os gradientes para evitar "explosões".
    - **Adam**: Combina Momentum e RMSProp, sendo o método mais usado atualmente.
- **Regularização (Ridge, Lasso, Elastic Net)**:
    - Introduz um termo de penalização para evitar o **overfitting** (quando o modelo se ajusta demais aos dados de treino, perdendo a capacidade de generalizar).
    - **Ridge (L2)**: Adiciona uma penalização com a soma dos quadrados dos pesos.
    - **Lasso (L1)**: Adiciona uma penalização com a soma dos valores absolutos dos pesos, podendo zerar coeficientes e, assim, fazer seleção de variáveis.
    - **Elastic Net**: Combina as penalizações do L1 e L2.

---

### 3. Comparação dos Métodos

Aqui está uma tabela que resume a comparação entre os métodos:

| Método | Onde se aplica | Vantagens | Limitações |
| --- | --- | --- | --- |
| **Equações Normais** | Regressão Linear | Rápido em datasets pequenos | Ineficiente para grandes dados |
| **Gradiente Descendente** | Linear e Logística | Escalável, flexível | Depende da taxa de aprendizado |
| **SGD / Mini-batch** | Grandes datasets | Mais rápido, eficiente | Mais ruidoso |
| **Adam / RMSProp** | Redes neurais, Logística | Converge rápido, robusto | Mais complexo |
| **Ridge / Lasso** | Linear e Logística | Evita overfitting, seleciona variáveis | Precisa escolher o hiperparâmetro λ |

---

### 4. Intuição Visual

Imagine que a função de custo é uma "montanha" invertida.

- **Equações normais**: Encontram diretamente o ponto mais baixo da "montanha".
- **GD/SGD**: Descendem a montanha passo a passo, ajustando o tamanho do passo.
- **Adam**: Desce mais rapidamente, adaptando os passos de forma inteligente.
- **Regularização**: Evita que os passos fiquem muito distantes da origem, penalizando pesos grandes e promovendo a generalização.

Ajustar os parâmetros de regressão no Machine Learning significa minimizar a função de custo. Para problemas pequenos, a solução analítica é uma boa opção, enquanto para problemas grandes, o gradiente descendente e suas variações são preferíveis. Para melhorar a capacidade do modelo de generalizar, a regularização é uma ferramenta essencial.

---

## Regressão Linear Múltipla

### 1. Definição

A regressão linear múltipla é uma extensão da regressão linear simples. Enquanto a regressão simples usa apenas uma variável preditora, a múltipla utiliza várias variáveis para prever uma variável resposta $y$. A fórmula é:

$$
\hat{y}=b_{0}+b_{1}x_{1}+b_{2}x_{2}+\cdot\cdot\cdot+b_{p}x_{p}
$$

- $y$: variável dependente (o que se quer prever).
- $x_j$: variáveis independentes (atributos ou *features*).
- $b_j$: coeficientes (pesos) a serem ajustados.
- $b_0$: o intercepto.

Um exemplo prático é prever o preço de uma casa usando área, número de quartos, localização e idade do imóvel.

---

### 2. Intuição

Cada coeficiente $b_j$ indica o efeito médio de uma variável sobre o resultado, mantendo as outras variáveis fixas. Por exemplo, se $b_1$=200, isso significa que cada metro quadrado extra aumenta o preço da casa em R$ 200, considerando que todo o resto é igual. Dessa forma, é possível isolar o efeito de cada variável.

---

### 3. Ajuste dos Parâmetros

O ajuste dos parâmetros na regressão múltipla segue a mesma lógica da regressão simples: minimizar o erro quadrático médio.

- **Solução Analítica (Equações Normais)**:
    - A forma matricial é a mesma da regressão linear simples.
        
        $$
        \hat{\beta}=(X^{T}X)^{-1}X^{T}y
        $$
        
    - A matriz X contém uma coluna para cada variável x_j e uma coluna de 1s para o intercepto.
    - A vantagem é o cálculo direto, mas a limitação é a necessidade de inverter a matriz XTX, o que se torna inviável para conjuntos de dados muito grandes.
- **Gradiente Descendente**:
    - Ajusta os coeficientes iterativamente usando a fórmula.
        
        $$
        \beta:=\beta-\alpha\nabla J(\beta)
        $$
        
    - Funciona bem em grandes bases de dados ou quando não há uma solução fechada. A variante SGD é a mais utilizada no aprendizado de máquina moderno.
- **Métodos Avançados**:
    - Como Adam, RMSProp e AdaGrad, são otimizadores que ajustam as taxas de aprendizado. A ideia é descer no "vale" do erro até encontrar o ponto mínimo.
- **Regularização**:
    - É usada para evitar o overfitting quando há muitas variáveis.
    - **Ridge (L2)**: Penaliza coeficientes grandes.
    - **Lasso (L1)**: Pode zerar coeficientes, realizando a seleção de variáveis.
    - **Elastic Net**: Combina as abordagens L1 e L2.

---

### 4. Avaliação

Após ajustar o modelo, é importante avaliá-lo:

- **MSE, RMSE, MAE**: Medidas de erro.
- **$R^2$**: Proporção da variabilidade de y explicada pelo modelo.
- **Análise de resíduos**: É importante para verificar se há algum padrão não explicado, como não-linearidade, heterocedasticidade ou a presença de outliers.

É crucial verificar se não há **multicolinearidade**, que acontece quando variáveis são muito correlacionadas e podem dificultar a interpretação do modelo. Você deve sempre analisar os resíduos para garantir que o modelo linear é adequado.

---

---

[← Machine Learning II](02-machine-learning-ii.md) | [📚 Inteligência Artificial](../README.md) | [Árvores de Decisão, Naive Bayes e KNN →](04-arvores-de-decisao-naive-bayes-e-knn.md)
