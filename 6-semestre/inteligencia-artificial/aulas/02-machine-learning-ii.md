# Machine Learning II

> 🤖 **Inteligência Artificial** · Aula 2 de 8  
> 📅 27/08/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-02-machine-learning-ii.pdf)

## Aprendizado de Máquina

- O aprendizado de máquina é amplamente dividido em várias categorias. No entanto, as duas principais são o **aprendizado supervisionado (supervised learning)** e o **aprendizado não supervisionado (unsupervised learning)**.
- O aprendizado supervisionado lida com **dados rotulados** e pode ser um problema de classificação ou de regressão.
- O aprendizado não supervisionado envolve **dados não rotulados**, e o algoritmo detecta padrões no conjunto de dados. Esse tipo de aprendizado é usado principalmente para problemas de agrupamento (clustering).
- O **aprendizado semi-supervisionado (semi-supervised learning)** é uma combinação das abordagens supervisionadas e não supervisionadas, usando uma pequena quantidade de dados rotulados e uma grande quantidade de dados não rotulados.
- No geral, o aprendizado de máquina é a transformação de uma ou mais entradas para uma ou mais saídas, e o modelo é uma equação matemática.

---

## Conjuntos de Dados

- Um conjunto de dados é obtido ao coletar e organizar dados de uma população estatística.
- A robustez de um modelo depende da preparação adequada do conjunto de dados.
- Alguns conjuntos de dados padronizados estão disponíveis para uso como bases de referência.
- Os valores nos conjuntos de dados geralmente são numéricos, mas também podem conter dados booleanos ou categóricos em formato de string.
- Um conjunto de dados é melhor organizado em uma estrutura tabular, onde as linhas são entradas de dados e as colunas são variáveis.
- Conjuntos de dados podem ser classificados por tamanho:
    - **Big data:** Volume muito grande (acima de um petabyte) com características complexas, exigindo alta capacidade computacional.
    - **Conjuntos grandes:** Variam de terabytes a megabytes.
    - **Conjuntos pequenos:** Na ordem de kilobytes.

---

### Tratamento de Dados (Data Wrangling)

- Também conhecido como **data munging**, o **data wrangling** é o processo de converter dados brutos em um formato mais útil para algoritmos de aprendizado de máquina.
- Esse processo refina os dados e os organiza para serem acessados e analisados pelo algoritmo.
- As etapas incluem:
    - Pré-processamento.
    - Compensação de dados ausentes.
    - Engenharia de atributos (feature engineering).
    - Conversão de dados para tipos apropriados.

---

### Pré-processamento (Preprocessing)

- É uma etapa essencial para transformar dados e torná-los compreensíveis e utilizáveis para as máquinas.
- Um **atributo (feature)**, também chamado de variável ou campo (field), é uma característica associada a cada ponto de dado.
- Um **rótulo (label)** é uma feature de saída que um algoritmo de aprendizado supervisionado tentará prever.
- Há uma imagem aqui que mostra um conjunto de dados com cinco atributos e alguns dados ausentes.

---

### Dados Ausentes (Missing Data)

- É inviável encontrar todos os dados ausentes em grandes conjuntos de dados, geralmente devido a erros na coleta, validação, erros humanos ou fusão de diferentes fontes.
- Dados ausentes podem causar erros em algoritmos de aprendizado de máquina.
- Eles devem ser corrigidos, substituídos ou removidos na etapa de pré-processamento.

---

### Eliminação de Dados Ausentes

- A biblioteca pandas oferece o método `dropna()` para manipular dados de forma prática.
- Comandos:
    - `ipAddress.dropna()`: Remove todas as linhas que contêm qualquer valor nulo (NaN).
    - `ipAddress.dropna([1, 2, 3])`: Remove linhas (ou colunas, se `axis=1`) especificadas por índices.
    - `ipAddress.dropna("email", axis=1)`: Remove a coluna "email" se ela tiver valores ausentes.
    - `ipAddress.dropna(df["email"] == "bsplaven7@nba.com")`: Remove linhas onde o valor da coluna "email" é igual ao especificado e há dados ausentes em outras colunas.
    - `ipAddress.dropna(df["email"].notnull())`: Mantém apenas as linhas onde o valor da coluna "email" não é nulo.

---

### Imputação

- A maioria dos algoritmos de machine learning exige dados completos.
- A **imputação** é uma alternativa para preencher valores faltantes sem descartar amostras.
- Consiste em substituir os valores ausentes por estimativas plausíveis baseadas em:
    - **Estatísticas simples:** Média, mediana, moda (para variáveis numéricas ou categóricas).
    - **Modelos de regressão:** Como KNNImputer ou regressão linear.
    - **Métodos de séries temporais:** forward-fill, backward-fill (para dados sequenciais).
- Tabela de estratégias de imputação:
    - **mean:** Substitui valores ausentes pela média de cada coluna. Apenas para dados numéricos. Deve ser evitada para variáveis com distribuição assimétrica.
    - **median:** Substitui valores ausentes pela mediana de cada coluna. Apenas para dados numéricos.
    - **most_frequent:** Substitui valores pelos mais frequentes (moda) de cada coluna. Para dados numéricos e categóricos. Recomendada para colunas com categorias nominais ou ordinais.
    - **constant:** Substitui todos os valores ausentes por um valor constante. Para dados numéricos e categóricos. Útil para padronizar a ausência com um valor como "Desconhecido" ou 0.

| Estratégia | Descrição | Dados Suportados |
| --- | --- | --- |
| mean | Substitui os valores ausentes pela média de cada coluna | Apenas dados numéricos |
| median | Substitui os valores ausentes pela mediana de cada coluna | Apenas dados numéricos |
| most_frquent | Substitui pelos valores mais frequentes (moda) de cada coluna | Numéricos e categóricos |
| constant | Substitui todos os valores ausentes por um valor constante definido pelo usuário | Numéricos e categóricos |

---

### Redimensionamento de Atributos (Feature Scaling)

- Quando os atributos de um conjunto de dados estão em escalas diferentes, eles não podem ser comparados diretamente.
- Essa diferença de escala é inadequada para o funcionamento de algoritmos de aprendizado de máquina.
- **Redimensionamento de atributos** é a transformação aplicada aos valores para que fiquem em uma faixa comparável.

---

### Padronização (Standardization)

- É um método de redimensionamento em que os dados têm uma média igual a zero e um desvio padrão igual a um.
- É usado quando a distribuição dos dados se aproxima de uma distribuição normal.
- Não é sensível a valores extremos (outliers).
- A fórmula é:
    
    $$
    z = \frac{x-\mu}{\sigma}
    $$
    

---

### Normalização (Normalization)

- Converte valores numéricos para uma faixa comum, como [0, 1] ou [-1, 1], sem distorcer as diferenças relativas.
- É sensível a valores extremos (outliers), que podem afetar o resultado.
- É útil quando a distribuição dos dados é desconhecida ou não se aproxima de uma distribuição normal.
- A fórmula é:
    
    $$
    x' = \frac{x-x_{min}}{x_{max}-x_{min}}
    $$
    

---

### Aumento de Dados (Data Augmentation)

- É uma técnica para aumentar artificialmente o tamanho do conjunto de dados de treinamento.
- Cria versões modificadas dos dados existentes para melhorar a generalização e a robustez dos modelos.
- Técnicas comuns, especialmente para imagens, incluem:
    - Rotação (rotation).
    - Desfoque (blurring).
    - Alteração de contraste (contrast).
    - Redimensionamento (scaling).
    - Alteração de iluminação (illumination).
    - Projeções geométricas (projection).

---

### Tipos de Dados (Data Types)

- Os tipos de dados são classificados em:
    - Sequenciais e não sequenciais.
    - Estacionários e não estacionários.

**Sequenciais vs. Não Sequenciais**

- **Dados sequenciais:** Têm uma ordem definida ou uma sequência explícita, como listas, strings, tuplas, sequências de bytes e arrays. Cada elemento pode ser acessado por seu índice.
- **Dados não sequenciais:** Não têm uma ordem específica entre os elementos, como dicionários (dict) e conjuntos (sets). Não há indexação ordenada.

**Estacionários vs. Não Estacionários**

- **Conjunto de dados estacionário:** Possui propriedades estatísticas (média, variância, auto-correlação) constantes ao longo do tempo.
- **Conjunto de dados não estacionário:** Apresenta mudanças em suas propriedades estatísticas ao longo do tempo, como tendências, ciclos econômicos e sazonalidades.
- Dados não estacionários são mais difíceis de prever e requerem técnicas como:
    - Diferençamento.
    - Remoção de tendência ou sazonalidade.
    - Transformações de Box-Cox ou logarítmicas.
    - Modelos de séries temporais não estacionárias (SARIMA, Prophet, LSTM).
- Há um gráfico aqui que mostra um exemplo de série temporal estacionária e uma não estacionária.

---

### Divisão de Dados (Data Splitting)

- Dividir os dados corretamente é essencial para treinar modelos de machine learning, prevenindo o overfitting e garantindo uma avaliação precisa.
- Formas comuns de divisão:
    - **Divisão binária:** Conjunto de **treinamento (training)** e conjunto de **teste (test)**. O conjunto de treinamento é usado para treinar o modelo, e o de teste para avaliar o desempenho em dados "novos".
    - **Divisão ternária:** Conjunto de **treinamento (training)**, **validação (validation)** e **teste (test)**. O de validação é usado para ajustar hiperparâmetros e verificar o overfitting, enquanto o de teste é para a avaliação final.
- O conjunto de treinamento geralmente representa 60% a 80% do total dos dados.
- O conjunto de teste é reservado exclusivamente para a avaliação final e nunca foi visto pelo modelo.

---

### Validação Cruzada k-Fold

- Método robusto em que o conjunto de dados é dividido em **k subconjuntos (folds)**.
- O processo se repete k vezes: 1 fold é usado para validação e os (k-1) restantes para treinamento.
- No final, os resultados são calculados para fornecer uma estimativa mais estável do desempenho.

---

### Categorias de Algoritmos de Aprendizado de Máquina

- **Supervised Learning:** Com rótulos conhecidos (regressão linear, SVM, árvores de decisão).
- **Deep Learning:** Subcampo que usa redes neurais profundas (visão computacional, processamento de linguagem natural).
- **Time Series Forecasting:** Técnicas para dados temporais (ARIMA, LSTM).
- **Unsupervised Learning:** Sem rótulos (clustering, PCA).
- **Semi-Supervised Learning:** Usa poucos dados rotulados e muitos não rotulados.
- **Reinforcement Learning:** Agentes aprendem por tentativa e erro, com recompensas para boas decisões (Q-learning).

---

### Aprendizado Supervisionado

- Caracterizado pelo uso de um **conjunto de dados rotulado**.
- Cada exemplo tem variáveis de entrada (**features**) e uma variável de saída (**label** ou **target**).
- O objetivo é aprender uma função para prever a saída para dados não vistos.
- Para saber se um problema é supervisionado, verifique se ele possui dados rotulados.

---

### Subcategorias

- **Regressão:** Previsão de variáveis **contínuas**.
    - Exemplos: Previsão de preços de casas, estimativa de temperatura.
    - Algoritmos: Regressão Linear, Regressão Ridge, SVR, Random Forest Regressor.
- **Classificação:** Previsão de variáveis **discretas** (categorias).
    - Exemplos: Diagnóstico de doenças (sim/não), classificação de e-mails (spam/não spam).
    - Algoritmos: Regressão Logística, KNN, SVM, Árvores de Decisão, Random Forest.

---

## Regressão - Análise Detalhada

- É um método para prever o valor de uma variável numérica contínua, modelando a relação entre uma variável dependente (target) e uma ou mais variáveis independentes (features).
- Modelos típicos incluem:
    - Regressão Linear Simples e Múltipla.
    - Regressão Polinomial.
    - Árvores de Regressão.
    - Random Forest Regressor.
    - Gradient Boosting Regressor.
    - Support Vector Regressor (SVR).
    - Redes Neurais (MLPRegressor).

---

### Regressão Linear Simples

- Modela a relação entre uma variável independente ($x$) e uma dependente ($y$) com a equação $y=β_0+β_1x$.
- $β_0$ é o intercepto e $β_1$ é o coeficiente angular (inclinação).
- O objetivo é minimizar o erro entre os valores reais e os previstos, geralmente usando o método **Ordinary Least Squares (OLS)**, que minimiza a soma dos quadrados dos resíduos (RSS).
- Há uma imagem aqui que mostra o ajuste de uma linha reta a pontos de dados.

---

### Regressão LASSO

- Acrônimo para **Least Absolute Shrinkage and Selection Operator**.
- Utiliza a técnica de **regularização L1** para reduzir o overfitting e melhorar a acurácia.
- É útil para modelos simples com alta multicolinearidade.
- A função de penalidade L1 é o valor absoluto do `slope`.
- A equação é:
    
    $$
    L_{lasso}(\hat{\beta}) = \sum_{i=1}^n (y_i - \sum_{j} x_i\hat{\beta_j})^2 + \lambda \sum_{j=1}^m |\hat{\beta_j}|
    $$
    
- Onde λ é a quantidade de encolhimento.
    - Se $λ=0$: É o mesmo que a regressão linear simples, e todas as variáveis são consideradas.
    - Se $λ=∞$: Nenhuma variável é considerada.

---

### Regressão Ridge

- Caso especial da regularização de Tikhonov que ajuda a reduzir o overfitting.
- Utiliza a **regularização L2**.
- A função de penalidade para a regularização L2 é $bias\times slope^2$.
- A equação é:
    
    $$
    L_{ridge}(\hat{\beta}) = \sum_{i=1}^n (y_i - \sum_{j} x_i\hat{\beta_j})^2 + \lambda \sum_{j=1}^m \hat{\beta_j}^2
    $$
    

---

### Regressão Elastic Net

- Combinações convexas entre as regressões Ridge e LASSO.
- Permite ajustar um parâmetro de mistura (α), onde α=0 corresponde à regressão Ridge e α=1 à LASSO.

---

### Regressão com Árvore de Decisão

- O algoritmo de árvore de decisão tem dois tipos de nós:
    - **Nó de decisão:** Onde uma condição é verificada e uma decisão é tomada.
    - **Nó folha:** Onde se obtém um conjunto de dados puro e não há mais divisões.
- Para regressão, a condição decisiva é determinada pela redução da variância.

---

### Regressão com Floresta Aleatória

- O algoritmo de árvore de decisão é muito sensível a pequenas alterações nos dados de treinamento. A floresta aleatória atenua esse problema.
- Envolve o uso de várias árvores de decisão, cada uma treinada com um subconjunto de dados e características escolhidas aleatoriamente. Esse processo é chamado de **bootstrapping**.
- Vantagens:
    - O problema de overfitting é atenuado.
    - A precisão das previsões é alta.
    - Não é necessário escalonamento de dados.
- Desvantagens:
    - O algoritmo é complexo.
    - Requer mais recursos computacionais.
    - O processo de predição é mais demorado.

---

### Regressão Ridge Bayesiana

- É um tipo de regressão Ridge que usa o teorema de Bayes e termos probabilísticos para a análise.
- A função de penalidade da regularização L2 é estimada usando o teorema de Bayes.

---

### Regressão Linear Múltipla

- Estima o valor de uma variável dependente com base em duas ou mais variáveis independentes.
- A equação é $y = \beta_o + \beta_1X_1 + \cdots + \beta_nX_n + \epsilon$.

---

### Regressão Polinomial

- Usa um polinômio de grau n para ajustar todos os pontos de dados dispersos.

---

### Classificação

- É uma técnica de aprendizado supervisionado que atribui rótulos (classes) a instâncias de dados com base nas características fornecidas no conjunto de dados de treinamento.
- O objetivo é prever uma variável categórica com dois ou mais rótulos possíveis.
- Tipos de classificação:
    - **Binária:** Duas classes (ex: spam/não spam).
    - **Multiclasse:** Três ou mais classes exclusivas (ex: doença A, B ou C).
    - **Multirrótulo:** Uma instância pode pertencer a múltiplas classes simultaneamente (ex: gêneros de filme).
- Modelos comuns:
    - Regressão Logística.
    - K-Nearest Neighbors (KNN).
    - Decision Trees.
    - Random Forest.
    - SVM (Support Vector Machines).
    - Redes neurais.
    - Ensemble methods.

---

### Regressão Logística

- É um modelo linear para resolver problemas de classificação.
- Também conhecida como classificação por máxima entropia (MaxEnt) ou regressão logit.
- Utiliza a função logística para modelar as probabilidades de resultados de um experimento binário.
- A fórmula é:
    
    $$
    f(x) = \frac{L}{1+e^{-k(x-x_0)}}
    $$
    
- Há um gráfico aqui que mostra a curva da função logística (Fig. na p. 79).

---

### k-Vizinhos Mais Próximos (k-NN)

- Algoritmo popular de aprendizado supervisionado, usado principalmente para classificação.
- É um **modelo não paramétrico** (não assume hipóteses sobre a distribuição dos dados) e um **aprendizado preguiçoso** (memoriza os dados e aprende no momento da predição).
- Geralmente utiliza a **distância euclidiana** para medir a proximidade entre os pontos.
- Para classificar um novo ponto, ele calcula a distância aos **k pontos de dados mais próximos** do conjunto de treinamento e atribui a classe da maioria desses vizinhos.
- Vantagens:
    - Implementação simples.
    - Adequado para grandes volumes de dados de treino.
- Desvantagens:
    - Alto custo computacional.
    - Requer a determinação do valor ótimo de k a cada execução.

---

### Classificação por Vetores de Suporte (SVC)

- O uso de SVM (Máquinas de Vetores de Suporte) para classificação é chamado de SVC.
- O algoritmo cria uma **fronteira de decisão ou hiperplano** para separar as classes.
- O ponto de dado mais próximo ao hiperplano é chamado de **vetor de suporte**.
- Para dados não lineares, são utilizados **núcleos (kernels)** para criar hiperplanos com diferentes formas. Tipos de kernel incluem: sigmoide, linear, não linear, polinomial e funções de base radial (RBFs).

---

### Naive Bayes

- Família de algoritmos de aprendizado supervisionado que usa o teorema de Bayes com a suposição "ingênua" de independência condicional entre as variáveis preditoras.
- A fórmula é:
    
    $$
    P(y|x_1, x_2, ..., x_n) = \frac{P(y)P(x_1, x_2, ..., x_n|y)}{P(x_1, x_2, ..., x_n)}
    $$
    
- Vantagens:
    - Funciona bem em aplicações reais, apesar das suposições simplificadas.
    - Requer pouca quantidade de dados de treinamento.
    - Alta velocidade de treinamento e predição.
    - Evita problemas de alta dimensionalidade.
- Limitação: É um estimador fraco em muitos cenários, pois a suposição de independência condicional raramente é satisfeita em dados reais.

---

### Gaussian Naive Bayes

- Variação do Naive Bayes que assume que as variáveis contínuas seguem uma **distribuição normal (Gaussiana)**.
- O conjunto de dados é separado por classes, e a média e a variância são estimadas para cada classe.

---

### Classificação por Árvore de Decisão

- Divide repetidamente o conjunto de dados até que um nó folha puro seja obtido em cada ramo.
- Para classificação, os algoritmos usam diferentes métodos de seleção de atributos (Attribute Selection Measures – ASM).
- Métodos de seleção de atributos:
    - **Entropia:** Medida de aleatoriedade ou desordem.
    - **Ganho de Informação (Information Gain):** Quantifica quanta informação é obtida de um atributo, com base em sua entropia.
    - **Informação de Divisão (Split Information):** Quantifica a "entropia da partição" causada por um atributo.
    - **Ganho Relativo (Gain Ratio):** Utilizado para compensar o viés do Ganho de Informação.
    - **Índice de Gini (Gini Index):** Mede a impureza de um conjunto de dados e não usa logaritmos.

---

## Revisão

- **Problema univariado:** Uma única saída, valor real.
- **Visão geral do aprendizado supervisionado:**
    - Um modelo de aprendizado supervisionado é o mapeamento de uma ou mais entradas para uma ou mais saídas.
    - O modelo é uma equação matemática ou uma família de equações.
    - A inferência é o cálculo das entradas a partir das saídas.
    - O modelo também inclui **parâmetros** (notação de letras gregas), que afetam o resultado da equação.
    - **Treinar um modelo** é encontrar os parâmetros que preveem bem as saídas a partir das entradas em um conjunto de dados de treinamento.
- **Função de perda (Loss function):** Mede o quão "ruim" é o modelo. Retorna um valor escalar que é menor quando o modelo é melhor.
- **Treinamento:** Encontrar os parâmetros que minimizam a função de perda. Uma técnica para isso é o **gradiente descendente (gradient descent)**.
- **Teste:** É a execução do modelo em um conjunto de dados de teste separado para ver como ele se **generaliza** para novos dados.
- **Overfitting:** Quando o modelo é muito complexo e se ajusta a peculiaridades estatísticas dos dados de treinamento, não generalizando bem para novos dados.
- Há uma série de gráficos aqui que ilustram o funcionamento do gradiente descendente no contexto de uma regressão linear 1D.

---

---

[← Machine Learning I](01-machine-learning-i.md) | [📚 Inteligência Artificial](../README.md) | [Regressão em Machine Learning →](03-regressao-em-machine-learning.md)
