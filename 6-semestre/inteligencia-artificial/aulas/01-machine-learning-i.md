# Machine Learning I

> 🤖 **Inteligência Artificial** · Aula 1 de 8  
> 📅 20/08/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-01-machine-learning-i.pdf)

## Critérios de Avaliação e Seleção de Modelos

### O que é Machine Learning?

Machine Learning (Aprendizado de Máquina) é um subconjunto da Inteligência Artificial (IA). Ele envolve algoritmos que aprendem regras automaticamente a partir de dados. O objetivo do ML é tornar as máquinas inteligentes e capazes de automatizar tarefas que, de outra forma, seriam tediosas e propensas a erros humanos.

---

### **O Fluxo de Trabalho em Machine Learning**

O processo de ML segue um fluxo de trabalho com várias etapas:

1. **Coleta de Dados (Dataset Collection)**: Esta é a etapa inicial, onde os dados são coletados. O tipo e a natureza dos dados (numéricos ou categóricos) dependem do projeto ou experimento que se deseja realizar.
2. **Pré-processamento dos Dados (Data Preprocessing)**: Os dados brutos geralmente são desorganizados e precisam ser processados antes de serem usados para treinar modelos. Isso inclui:
    - Lidar com dados ausentes (missing data) ou ruidosos (noisy data).
    - Padronizar dados que estão em diferentes escalas.
    - Identificar e selecionar os dados mais relevantes para prever a variável-alvo.
    - Dividir o conjunto de dados em subconjuntos:
        - **treinamento (training set)**, **teste (test set)** e, em alguns casos, **validação (validation set)**. Uma divisão comum é 80% para treinamento e 20% para teste, mas isso pode variar. O conjunto de treinamento é usado para ajustar os modelos, o de teste para avaliar o desempenho , e o de validação para ajustar hiperparâmetros.
3. **Treinamento do Modelo (Train Model)**: Nesta etapa, o tipo de modelo apropriado é selecionado com base no problema e nos dados disponíveis. A análise numérica é crucial para que o modelo se ajuste ou aprenda com os dados. O desempenho do modelo depende muito de quão bem os dados foram ajustados.
4. **Avaliação do Modelo (Model Evaluation)**: Após o treinamento, o modelo é avaliado usando o conjunto de teste para entender seu desempenho e utilidade. Métricas de avaliação comuns incluem **acurácia (accuracy)** e **precisão (precision)**.

---

### Linguagem do Machine Learning

- **Variáveis de Entrada (Features)**: Também conhecidas como atributos, variáveis preditoras ou variáveis independentes, são as características ou rótulos de um conjunto de dados. Por exemplo, em um conjunto de dados de estudantes, a altura e a massa são as *features*.
- **Variável-Alvo (Target Variable)**: São as saídas esperadas que o modelo deve fornecer. Em uma análise de sentimento, a variável-alvo pode ser "positivo" ou "negativo".
- **Problema de Otimização (Optimization Problem)**: Uma classe de problemas que busca a melhor solução dentro de um conjunto de restrições. Geralmente, envolve um *trade-off* entre diferentes critérios.
- **Função Objetivo (Objective Function)**: É a medida padrão usada para avaliar o desempenho de uma solução. O objetivo pode ser maximizar ou minimizar um parâmetro específico.
- **Função de Custo (Cost Function)**: Avalia o desempenho do modelo em todo o conjunto de dados. Ela calcula a diferença entre os valores previstos e os valores reais.
- **Função de Perda (Loss Function)**: Calcula o erro para um único ponto de dado após uma única iteração de treinamento. A função de custo é a média das funções de perda sobre todo o conjunto de dados.

---

### Algoritmo, Modelo e Técnica

- **Algoritmo**: Um conjunto de instruções passo a passo, codificado como um programa, que é executado sobre os dados. O objetivo de um algoritmo é aprender os parâmetros do modelo a partir dos dados.
- **Modelo/Hipótese**: Um conjunto de parâmetros que são aprendidos a partir dos dados disponíveis. Por exemplo, em uma função $f(x)=xθ, θ$ é o parâmetro do modelo.
- **Técnica**: Uma abordagem ou estratégia geral para resolver um problema. Pode envolver a combinação de diferentes algoritmos.

---

## Critérios de Erro

Critérios de erro, também conhecidos como funções de perda, são essenciais para avaliar o desempenho de modelos. O objetivo é que o valor do erro seja o menor possível.

---

### Erro Quadrático Médio (Mean Squared Error - MSE)

Calcula a média da soma dos quadrados das diferenças entre os valores reais e os preditos. É sensível a valores extremos (outliers).

$$
MSE = \frac{1}{n} \sum_{i=1}^{n} \left(y^{(i)} - \hat{y}^{(i)}\right)^{2}
$$

- **Fórmula**: $\frac{1}{n} \sum_{i} \left(y^{(i)} - \hat{y}^{(i)}\right)^{2}$
- **Sensibilidade a Outliers**: Alta
- **Unidade**: Igual à da saída (output)
- **Escala Relativa**: Não

---

### Raiz do Erro Quadrático Médio (Root Mean Squared Error - RMSE)

É a raiz quadrada do MSE. Assim como o MSE, é sensível a outliers.

$$
RMSE = \sqrt{\frac{1}{n} \sum_{i=1}^{n} \left(y^{(i)} - \hat{y}^{(i)}\right)^{2}}
$$

- **Fórmula**: $\sqrt{\frac{1}{n} \sum_{i=3}^{n} \left(y^{(i)} - \hat{y}^{(i)}\right)^{2}}$
    
    
    
- **Sensibilidade a Outliers**: Alta
- **Unidade**: Igual à da saída (output)
- **Escala Relativa**: Não

---

### Erro Absoluto Médio (Mean Absolute Error - MAE)

É a média da soma dos valores absolutos das diferenças. É mais robusto a outliers do que o MSE ou RMSE.

$$
MAE = \frac{1}{n} \sum_{i=1}^{n} \left| y^{(i)} - \hat{y}^{(i)} \right|
$$

- **Fórmula**: $\frac{1}{n} \sum_{i} \left| y^{(i)} - \hat{y}^{(i)} \right|$
- **Sensibilidade a Outliers**: Baixa
- **Unidade**: Igual à da saída (output)
- **Escala Relativa**: Não

---

### Erro Percentual Absoluto Médio (Mean Absolute Percentage Error - MAPE)

Calcula o erro como um valor percentual. Assim como o MAE, é robusto a outliers.

$$
MAPE = \frac{100}{n} \sum_{i=1}^{n} \left| \frac{y^{(i)} - \hat{y}^{(i)}}{y^{(i)}} \right|
$$

- **Fórmula**: $\frac{100}{n} \sum_{i=1}^{n} \left| \frac{y^{(i)} - \hat{y}^{(i)}}{y^{(i)}} \right|$
- **Sensibilidade a Outliers**: Baixa
- **Unidade**: Percentual (%)
- **Escala Relativa**: Sim

---

![](../imagens/aula-01-01.png)

![](../imagens/aula-01-02.png)

---

### Perda de Entropia Cruzada (Cross-Entropy Loss)

Utilizada em tarefas de classificação. O valor da entropia de uma variável aleatória representa a incerteza associada aos seus possíveis resultados. A função de perda por entropia cruzada busca minimizar a diferença entre a saída do modelo e os valores reais (ground truth).

$$
L_{CE} = - \sum_{i=1}^{n} y_i \log(\hat{y}_i)
$$

---

## Métricas de Distância

Métricas de distância quantificam a proximidade ou dissimilaridade entre pontos de dados. Elas são essenciais em algoritmos como KNN e K-Means Clustering.

---

### Distância Euclidiana

A métrica mais comum, que generaliza o conceito de distância geométrica.

$$
d(a, b) = \sqrt{(q_{1} - p_{1})^{2} + (q_{2} - p_{2})^{2} + \cdots + (q_{n} - p_{n})^{2}}
$$

- **Usos**: Classificadores KNN, clustering (K-means), redes neurais auto-organizáveis.

---

### Similaridade e Distância Cosseno

A similaridade cosseno mede a semelhança entre vetores com base no ângulo entre eles, ignorando suas magnitudes. A distância cosseno é o oposto.

$$
\cos(\theta) = \frac{A \cdot B}{\|A\| \|B\|} = \frac{\sum_{i=1}^{n} A_i B_i}{\sqrt{\sum_{i=1}^{n} A_i^{2}} \, \sqrt{\sum_{i=1}^{n} B_i^{2}}}
$$

- **Similaridade**: Varia de -1 (opostos) a 1 (mesma direção).
- **Distância**: $1−cos(θ)$.
- **Usos**: Algoritmos com dados esparsos e de alta dimensão, como em processamento de linguagem natural (NLP) e sistemas de recomendação.

---

### Distância de Manhattan

Mede a soma das diferenças absolutas entre os atributos. É como a distância percorrida em uma grade de cidade (city block).

- **Fórmula**: $d(a, b) = |x_{1} - y_{1}| + |x_{2} - y_{2}| + \cdots + |x_{n} - y_{n}|$
- **Vantagem**: Reduz o custo computacional por não usar raízes quadradas.
- **Usos**: Vantajosa em espaços de alta dimensionalidade e para atributos discretos.

---

### Distância de Chebyshev

Mede a maior diferença absoluta entre os atributos.

- **Fórmula**: $d(a, b) = \max \left( |x_{1} - y_{1}|, |x_{2} - y_{2}|, \ldots, |x_{n} - y_{n}| \right)$
- **Usos**: Métodos de clustering baseados em grids e logística urbana.

---

### Distância de Minkowski

Uma métrica generalizada que engloba as distâncias de Manhattan e Euclidiana.

$$
d(a, b) = \sqrt[h]{(x_{1} - y_{1})^{h} + (x_{2} - y_{2})^{h} + \cdots + (x_{n} - y_{n})^{h}}
$$

- **Casos Especiais**:
    - $h=1$: Distância de Manhattan.
    - $h=2$: Distância Euclidiana.
    - $h→∞$: Distância de Chebyshev.

---

### Distância de Hamming

Calcula a similaridade entre duas strings de mesmo comprimento. A métrica é aplicável a características binárias, contando o número de posições com valores diferentes.

- **Cálculo**: Realiza uma operação XOR e soma os bits diferentes de zero.

---

### Similaridade e Distância de Jaccard

Mede a similaridade entre conjuntos finitos. É a razão entre o tamanho da interseção e o tamanho da união dos conjuntos.

- **Similaridade**: $J(A, B) = \frac{|A \cap B|}{|A \cup B|}$
- **Distância**: $d(A,B)=1−J(A,B)$.
- **Usos**: Processamento de Linguagem Natural (PLN) para medir a similaridade entre sentenças ou documentos.

---

### Matriz de Confusão

Uma matriz de confusão é crucial para entender o desempenho de um modelo de classificação. A

**acurácia** por si só pode ser enganosa, especialmente em conjuntos de dados desbalanceados.

- **Verdadeiro Positivo (TP)**: Casos que são realmente positivos e foram classificados como positivos.
- **Falso Positivo (FP)**: Casos que não são positivos, mas foram classificados como positivos (Erro Tipo I).
- **Verdadeiro Negativo (TN)**: Casos que são realmente negativos e foram classificados como negativos.
- **Falso Negativo (FN)**: Casos que são realmente positivos, mas foram classificados como negativos (Erro Tipo II).

---

### Métricas de Avaliação

- **Acurácia**: Proporção de previsões corretas sobre o total de previsões.
    
    $$
    Accuracy = \frac{TP + TN}{TP + FP + TN + FN}
    $$
    
- **Precisão (Precision)**: Mede a confiabilidade do modelo quando ele prevê algo como positivo.
    
    $$
    Precision = \frac{TP}{TP + FP}
    $$
    
- **Revocação (Recall)**: Mede a capacidade do modelo de encontrar todos os casos positivos reais.
    
    $$
    Recall = \frac{TP}{TP + FN}
    $$
    
- **F1 Score**: A média harmônica entre precisão e recall, útil em classes desbalanceadas.
    
    $$
    F1_{score} = 2 \times \frac{Precision \times Recall}{Precision + Recall}
    $$
    

---

## Parâmetros e Hiperparâmetros de Modelo

- **Parâmetros do Modelo**: Valores que são aprendidos automaticamente durante o treinamento, como coeficientes de regressão, pesos e vieses de redes neurais, e centróides de clusters.
- **Hiperparâmetros**: Valores que controlam o processo de aprendizado e a estrutura do modelo, definidos antes do treinamento.
    - **Exemplos**: tamanho do lote, taxa de aprendizado, número de camadas, número de clusters, etc..

---

### Ajuste de Hiperparâmetros (Hyperparameter Tuning)

O processo de encontrar a combinação ideal de hiperparâmetros para otimizar o desempenho do modelo.

- **Busca Manual (Manual Search)**: Simples, baseada em tentativa e erro. Não é recomendada, pois a probabilidade de encontrar a combinação ideal é baixa.
- **Busca Exaustiva em Grade (Grid Search)**: Avalia sistematicamente todas as combinações possíveis. Pode ser muito demorada, mas garante a descoberta do melhor conjunto de hiperparâmetros dentro da grade.
- **Busca Aleatória (Random Search)**: Seleciona combinações aleatoriamente. É mais rápida que a busca em grade, especialmente em espaços de hiperparâmetros grandes.
- **Otimização Bayesiana (Bayesian Optimization)**: Usa inferência probabilística para escolher os próximos hiperparâmetros a serem testados, o que a torna mais eficiente do que a busca em grade ou aleatória, especialmente quando a avaliação do modelo é custosa.

---

### Viés e Variância

- **Viés (Bias)**: A diferença entre a previsão média do modelo e o valor real. Modelos simples tendem a ter um **viés alto**, resultando em **underfitting**.
- **Variância (Variance)**: A sensibilidade do modelo a pequenas variações nos dados de treinamento. Modelos complexos tendem a ter uma **variância alta**, resultando em **overfitting**.

---

### Overfitting e Underfitting

- **Overfitting**: Ocorre quando o modelo aprende o conjunto de treinamento em excesso, incluindo ruído, e perde a capacidade de generalizar para novos dados.
    - **Sinais**: Acurácia de treino muito maior que a de validação.
- **Underfitting**: O modelo não consegue capturar a estrutura dos dados, resultando em baixa acurácia tanto no treino quanto no teste.
    - **Sinais**: Acurácias de treino e teste igualmente baixas.

---

### Seleção de Modelo

A seleção de modelos é a técnica para escolher o modelo mais relevante e eficiente para resolver um problema.

- **Métodos Probabilísticos**: Baseiam-se no desempenho e na complexidade dos dados de treinamento.
    - **Critério de Informação de Akaike (AIC)**: O modelo com o menor valor de AIC é o selecionado.
    - **Critério de Informação Bayesiano (BIC)**: Semelhante ao AIC, mas penaliza mais modelos complexos.
- **Métodos de Reamostragem**: Baseiam-se no desempenho e na complexidade dos dados de teste.
    - **Divisão Aleatória em Treinamento/Teste**: Divide os dados em dois subconjuntos. É eficiente para grandes conjuntos de dados, mas pode ser distorcida com conjuntos pequenos.
    - **Validação Cruzada (Cross-Validation)**: Divide o conjunto de dados em K partes (folds), treinando o modelo em K-1 partes e testando na restante. Isso torna a avaliação mais robusta.
- **Bootstrap**: Gera diversas amostras "artificiais" com reposição a partir do conjunto original. Os dados que ficam de fora (out-of-bag) podem ser usados para validação.

---

---

[📚 Inteligência Artificial](../README.md) | [Machine Learning II →](02-machine-learning-ii.md)
