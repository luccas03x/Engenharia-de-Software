# Machine Learning IV

> 🤖 **Inteligência Artificial** · Aula 7 de 8  
> 📅 01/10/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-07-machine-learning-iv.pdf)

## **Definição e Paradigma**

O aprendizado não supervisionado é o paradigma onde os dados de entrada **não possuem rótulos** ou categorias pré-definidas.

- **Objetivo:** Descobrir padrões ocultos, estruturas latentes ou agrupamentos naturais.
- **Transição Matemática:** Enquanto o supervisionado busca $f:X \rightarrow Y$, o não supervisionado lida com $f:X \rightarrow Z$, onde $Z$ representa as estruturas aprendidas (projeções ou clusters).
- **Aplicações Reais:** Legendagem de imagens, carros autônomos, sistemas de recomendação e tradução automática.

---

## Técnicas de Agrupamento (Clustering)

Visa identificar subconjuntos coesos de dados (**clusters**) onde a similaridade intra-grupo é máxima e a dissimilaridade inter-grupo também é máxima.

### K-Means (Centrado em Partições)

Algoritmo eficiente para clusters esféricos e bem separados.

- **Função Objetivo (SSE):** Minimizar a soma total dos erros quadráticos:
    
    $$
    SSE = \sum_{i=1}^{k} \sum_{x \in C_{i}} ||x - \mu_{i}||^{2}
    $$
    
- **Algoritmo:**
    1. Inicializar $k$ centróides aleatoriamente.
    2. Atribuir cada ponto ao centróide mais próximo.
    3. Atualizar os centróides como a média dos pontos do cluster.
    4. Repetir até a convergência.
- **Escolha do K:** Utiliza-se o **Método do Cotovelo**, onde o ponto ideal é a "inflexão" no gráfico de SSE vs. Número de Clusters.

### DBSCAN (Baseado em Densidade)

Ideal para identificar clusters de formas arbitrárias e detectar ruídos.

- **Parâmetros:** $\epsilon$ (raio de vizinhança) e $MinPts$ (mínimo de pontos para densidade).
- **Classificação de Pontos:**
    - **Core Point:** Possui pelo menos $MinPts$ vizinhos no raio $\epsilon$.
    - **Border Point:** Está no raio $\epsilon$ de um Core Point, mas não é core.
    - **Noise (Ruído):** Não é core nem alcançável por densidade.

### Affinity Propagation

Diferencia-se por determinar o número de clusters automaticamente através da troca de mensagens.

- **Responsabilidade $r(i, k)$:** O quanto o ponto $i$ acredita que $k$ é um bom exemplar:
    
    $$
    r(i,k) \leftarrow s(i,k) - \max[a(i,k') + s(i,k') \forall k' \neq k]
    $$
    
- **Disponibilidade $a(i, k)$:** O quanto o ponto $k$ está disponível para ser o exemplar de $i$:
    
    $$
    a(i,k) \leftarrow \min[0, r(k,k) + \sum_{i' s.t. i' \notin \{i,k\}} r(i',k)]
    $$
    

---

### Mean-Shift

Algoritmo que não exige o número de clusters e desloca candidatos a centróides para regiões de maior densidade local (modos).

- **Vetor de Deslocamento $m(x_i)$:**
    
    $$
    m(x_{i}) = \frac{\sum_{x_{j} \in N(x_{i})} K(x_{j} - x_{i}) x_{j}}{\sum_{x_{j} \in N(x_{i})} K(x_{j} - x_{i})}
    $$
    
- **Kernel Gaussiano:** Frequentemente usado para ponderar pontos pela proximidade.

---

## Redução de Dimensionalidade

Processo de projetar dados em espaços menores preservando informações essenciais e removendo redundâncias.

### PCA (Principal Component Analysis)

Transforma dados em uma nova base ortogonal que maximiza a variância.

- **Etapas principais:**
    1. Centralização dos dados (subtração da média).
    2. Cálculo da matriz de covariância $C$:
        
        $$
        C = \frac{1}{N-1} \sum_{i=1}^{N} (\overline{y} - y)(\overline{y} - y)^{T}
        $$
        
    3. Cálculo de autovalores e autovetores.
    4. Projeção nos $q$ maiores componentes.

### LDA (Linear Discriminant Analysis)

Ao contrário do PCA, busca uma projeção que maximize a separação entre classes conhecidas.

- **Critério:** Maximizar a variância interclasse e minimizar a variância intraclasse simultaneamente.

### SVD (Singular Value Decomposition)

Técnica geral que decompõe qualquer matriz $A$ em três componentes:

$$
A = U \Sigma V^{T}
$$

- $U$, $V$: Matrizes ortogonais (colunas são autovetores de $AA^T$ e $A^TA$).
- $\Sigma$: Matriz diagonal com valores singulares ordenados ($\sigma_1 \ge \sigma_2 \ge \dots$).
- **Usos:** Compressão de dados (como .jpeg), sistemas de recomendação e remoção de ruído.

---

## Regras de Associação

Mineração de padrões em dados transacionais (Cesta de Compras).

### Métricas de Avaliação

- **Suporte:** Frequência da regra na base de dados.
    
    $$
    Support(X \rightarrow Y) = \frac{freq(X, Y)}{total\_transações}
    $$
    
- **Confiança:** Força da relação dado o antecedente.
    
    $$
    Confidence(X \rightarrow Y) = \frac{freq(X, Y)}{freq(X)}
    $$
    
- **Lift (Elevação):** Mede se a associação é coincidência ou correlação real.
    
    $$
    Lift(X \rightarrow Y) = \frac{Support(X \cup Y)}{Support(X) \times Support(Y)}
    $$
    
- $Lift > 1$: Correlação Positiva.
- $Lift = 1$: Independentes.
- $Lift < 1$: Correlação Negativa.

### Algoritmos

- **Apriori:** Baseia-se na propriedade antimonótona (subconjuntos de itens frequentes também devem ser frequentes) para podar a busca.
- **ECLAT:** Utiliza representação **vertical** (TID-sets) e interseções de conjuntos, sendo muito rápido para bases esparsas.

---

## Autoencoders e Modelos de Tópicos

### Autoencoders (Redes Neurais Autoassociativas)

Arquiteturas treinadas para reconstruir seus próprios inputs, forçando a rede a aprender representações compactas.

- **Aplicações:** * Compressão de dados.
    - Detecção de anomalias (erros de reconstrução altos indicam anomalias).
    - Denoising (redução de ruído).
- **Estrutura:** Geralmente compostos por uma camada de entrada, camadas ocultas (Dense/LSTM) e uma camada de saída que tenta espelhar a entrada.

### Modelagem de Tópicos (LDA - Latent Dirichlet Allocation)

Voltada para análise de texto, trata documentos como distribuições de tópicos e tópicos como distribuições de palavras.

---

---

[← Machine Learning III](06-machine-learning-iii.md) | [📚 Inteligência Artificial](../README.md) | [Machine Learning V →](08-machine-learning-v.md)
