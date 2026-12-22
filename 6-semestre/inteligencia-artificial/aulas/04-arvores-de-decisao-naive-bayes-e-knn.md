# Árvores de Decisão, Naive Bayes e KNN

> 🤖 **Inteligência Artificial** · Aula 4 de 8  
> 📅 10/09/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-04-arvores-de-decisao-naive-bayes-e-knn.pdf)

## **Árvores de Decisão**

### Introdução

As árvores de decisão são um dos métodos mais utilizados na **aprendizagem indutiva**. Elas são mais robustas a ruídos nos dados do que os métodos de aprendizagem conceitual. As árvores de decisão aproximam funções alvo de valor discreto, onde a função aprendida é representada por uma árvore de decisão. Também podem ser representadas por um conjunto de regras **(IF-THEN)**. Elas são consideradas um **White model**, diferente de uma rede neural que é referenciada como um **Black-box**. Outras características importantes são:

- Não necessita de manipulação de dados, como a normalização.
- Pode receber dados tanto numéricos quanto simbólicos.
- Possui aplicações em diversas áreas, como auxílio a diagnóstico e análise de risco.

Entretanto, alguns conceitos são de difícil aprendizagem em árvores de decisão, gerando árvores extremamente grandes, como no caso do XOR. A aprendizagem de uma árvore ótima é conhecida como NP Completo, e por isso, o método utiliza heurísticas que podem não gerar a melhor árvore.

---

### Representação

![](../imagens/aula-04-01.png)

Árvores de decisão classificam instâncias ordenando-as em sub-árvores, começando da raiz até uma folha. Cada nó da árvore especifica o teste de algum atributo da instância, e cada ramificação corresponde a um dos valores possíveis para esse atributo. Uma instância é classificada começando no nó raiz, testando o atributo especificado e movendo-se pelo ramo correspondente ao valor do atributo. Esse processo se repete para a sub-árvore originada no novo nó.

![](../imagens/aula-04-02.png)

![](../imagens/aula-04-03.png)

Uma árvore de decisão representa uma disjunção de restrições sobre os valores dos atributos. Cada caminho da raiz até uma folha corresponde a uma **conjunção (E)** de testes de atributos, e a árvore inteira corresponde a uma **disjunção (OU)** dessas conjunções.

Exemplo:

`(Outlook = Sunny E Humidity = Normal)` 

`OU (Outlook = Overcast)` 

`OU (Outlook = Rainy E Wind = Weak)`

---

### Quando Considerar Árvores de Decisão

Considere usar árvores de decisão quando:

- Instâncias são descritas por pares atributo-valor, como um conjunto fixo de atributos com valores definidos (ex: Temperatura com valores como Quente, Frio).
- A classe tem valores de saída discretos (ex: Sim/Não).
- Os dados de treinamento podem conter erros ou valores de atributos faltantes.

Aplicações incluem:

- Diagnóstico de equipamentos médicos.
- Análise de Risco.
- Modelagem de preferências em agendamentos.

---

### Algoritmo Básico

A maioria dos algoritmos de aprendizagem de árvores de decisão deriva do algoritmo **ID3**. Outros como **C4.5** e **C5.0** são mais recentes. O ID3 aprende a árvore usando uma estratégia **top-down**. A questão inicial é qual atributo deve ser testado na raiz da árvore. Para cada atributo `A`, avalia-se como ele classifica o conjunto de treinamento (`Train set`). O algoritmo utiliza uma busca gulosa (**greed**), o que significa que ele não volta para reconsiderar escolhas anteriores. O **Ganho de Informação** é a medida quantitativa utilizada para selecionar o melhor atributo.

---

### Entropia

Entropia é uma medida de aleatoriedade de uma variável. A entropia de uma variável nominal

$X$ que pode assumir $i$ valores é dada por:

**Exemplo**: Entropia$([9+,5−])=−(149log_2149+145log_2145)=0.94$. A entropia é máxima se todas as probabilidades forem iguais e é zero se a probabilidade de um valor for 1.

$$
Entropia(X)=-\sum_{i}p_{i}\times log_{2}p_{i}
$$

![](../imagens/aula-04-04.png)

---

### Ganho de Informação

No contexto de árvores de decisão, a entropia é usada para estimar a aleatoriedade da variável a ser prevista: a classe. O **ganho de informação** mede a redução da entropia causada pela partição dos exemplos de acordo com os valores de um atributo. A fórmula para o ganho é:

$$
Ganho(S,A)=Entropia(S)-\sum_{v\in Valores(A)}\frac{|S_{v}|}{|S|}Entropia(S_{v})
$$

A construção de uma árvore de decisão é guiada pelo objetivo de diminuir a entropia, ou seja, a dificuldade de previsão da variável objetivo.

O processo de selecionar um novo atributo e particionar os exemplos de treinamento é repetido para cada nó descendente não-terminal. Apenas os exemplos associados a esse nó são utilizados. Atributos que já foram usados são excluídos, garantindo que qualquer atributo apareça somente uma vez em um caminho da árvore. O processo continua até que todos os atributos tenham sido incluídos ou todos os exemplos em um nó-folha tenham o mesmo valor de atributo alvo.

---

### Atributos de Valor Contínuo (C4.5)

Para atributos contínuos, como temperatura, o algoritmo C4.5 escolhe um limiar `c` que produza o maior ganho de informação. Esse limiar pode ser identificado entre exemplos adjacentes que diferem na classificação do alvo.

![](../imagens/aula-04-05.png)

---

### Busca no Espaço de Hipóteses

O algoritmo ID3 pode ser caracterizado como um método de busca em um espaço de hipóteses. Ele realiza uma busca simples tipo **hill climbing**, começando com uma árvore vazia e considerando progressivamente hipóteses mais elaboradas. O ganho de informação é usado para guiar essa busca.

---

### Bias Indutivo

Em um conjunto de treinamento, pode haver várias árvores de decisão consistentes. O algoritmo ID3 tem uma preferência implícita por árvores mais curtas e por aquelas com atributos de alto ganho de informação próximos da raiz. Esse **bias** é uma preferência, não uma restrição do espaço de hipóteses. Modelos menos complexos (árvores menores) são preferíveis, pois apresentam menor risco de **overfitting**.

---

### Overfitting

O overfitting ocorre quando uma hipótese `h` se ajusta muito bem aos dados de treinamento, mas tem um erro maior nos dados gerais (`err_all`) do que uma hipótese alternativa `h'`.

![](../imagens/aula-04-06.png)

---

### Evitando o Overfitting

O overfitting pode ser evitado de duas formas:

1. Parar o crescimento da árvore quando a partição dos dados não for mais estatisticamente significante.
2. Desenvolver uma árvore completa e então fazer uma **poda (Pruning)**. A poda pode ser feita diretamente na árvore ou no conjunto de regras geradas. A melhor árvore é selecionada com base em uma medida de desempenho sobre um conjunto de dados de validação.

---

### Resumo das Árvores de Decisão

A aprendizagem de árvores de decisão é um método prático para a aprendizagem de conceitos e outras funções de valor discreto. A família de algoritmos ID3 infere árvores de decisão de forma **top-down**. O **bias indutivo** do ID3 favorece árvores menores , e o **overfitting** é um aspecto importante a ser considerado.

---

## **Aprendizagem Bayesiana**

### Introdução

A aprendizagem Bayesiana é uma abordagem probabilística baseada na suposição de que as quantidades de interesse são reguladas por distribuições de probabilidades. Ela quantifica o custo/benefício entre diferentes decisões de classificação usando probabilidades e custos associados.

---

### Teorema de Bayes

O teorema de Bayes mostra como alterar as probabilidades `a priori` com base em novas evidências para obter probabilidades `a posteriori`. A terminologia principal inclui:

- **Classes $ω_i$** (variável aleatória).
- **Probabilidades a priori P($ω_i$)**: Conhecimento prévio sobre a ocorrência das classes.
- **Função de Densidade Probabilidade P($x$)**: Frequência com que uma característica é encontrada (Evidências).
- **Densidade de Probabilidade Condicional P($x∣ω_j$) (Likelihood)**: Frequência com que uma característica é encontrada, dado que pertence à classe $ω_j$.

![](../imagens/aula-04-07.png)

A **Probabilidade a posteriori** P($ω_j∣x$) é a probabilidade de um padrão pertencer à classe $ω_j$ dada a característica $x$. A regra de decisão é simplesmente escolher a classe com a maior probabilidade.

O Teorema de Bayes é formulado como:

$$
P(A|B)=\frac{P(A)\times P(B|A)}{P(B)}
$$

Onde:

- $P(A∣B)$ é a probabilidade a posteriori.
- $P(A)$ é a probabilidade a priori.
- $P(B∣A)$ são as verossimilhanças (likelihoods).
- $P(B)$ são as evidências.

---

## **Classificador Naïve Bayes**

### O que é o Naïve Bayes

É um dos algoritmos de aprendizagem mais práticos e utilizados. É chamado de "ingênuo" porque assume que os atributos são **condicionalmente independentes**, ou seja, a informação de um evento não é informativa sobre nenhum outro. Apesar dessa premissa simplista, o classificador apresenta bom desempenho em várias tarefas de classificação onde há dependência. Aplicações incluem diagnóstico e classificação de documentos textuais.

---

### Aplicação

O classificador Naïve Bayes se aplica a tarefas em que cada instância $x$ é descrita por uma conjunção de valores de atributos $f(x)$ e a função alvo pode assumir valores de um conjunto $V$. O objetivo é prever o valor alvo para uma nova instância.

A fórmula de Bayes para múltiplas evidências é:

$$
P(H|E_{1},E_{2},...,E_{n})=\frac{P(E_{1},E_{2},...,E_{n}|H)\times P(H)}{P(E_{1},E_{2},...,E_{n})}
$$

Considerando a suposição de independência, a fórmula pode ser reescrita:

$$
P(H|E_{1},E_{2},...,E_{n})=\frac{P(E_{1}|H)\times,P(E_{2}|H)\times,...,P(E_{n}|H)\times P(H)}{P(E_{1},E_{2},...,E_{n})}
$$

O denominador pode ser ignorado, pois é um termo comum ao comparar classes.

---

### Predição

Após construir o modelo, ele pode ser usado para prever um evento com base em um conjunto de evidências.

O resultado da predição é comparado para as duas classes possíveis, e a classificação final é a que tiver o valor mais alto.

---

### Técnica de Suavização

Em alguns casos, a frequência de uma evidência para uma classe pode ser zero, o que leva a uma probabilidade nula para essa classe, criando um problema. Uma técnica comum para resolver isso é a **estimação de Laplace**. A fórmula é:

$$
P'(H|E) = \frac{n_{c} + \mu p}{n + \mu}
$$

Onde:

$n_c$ é o número de hipóteses para a classe, $n$ é o total de exemplos, $p$ é a probabilidade assumida para a evidência (se distribuída uniformemente), e $μ$ é o número de exemplos virtuais.

---

### Atributos Contínuos

Para atributos contínuos, há duas maneiras de lidar com eles:

1. **Discretizar** os atributos em categorias (ex: Temperatura acima de 80F como "alta").
2. Usar uma **função de densidade de probabilidade (PDF)** para preservar os valores contínuos. Nesse caso, assume-se que as variáveis contínuas seguem uma **distribuição normal** e a probabilidade é estimada usando a fórmula:

$$
f(x)=\frac{1}{\sigma\sqrt{2\pi}}exp^{-\frac{(x-\mu)^{2}}{2\sigma^{2}}}
$$

Outra forma é a **Mistura de Gaussianas (GMM)**, que ajusta várias gaussianas aos dados.

---

## **Aprendizado por Instâncias**

### Introdução

A teoria de decisão Bayesiana assume que a distribuição do problema é conhecida, mas em problemas reais, a forma da função de densidade de probabilidade (fdp) é desconhecida. O aprendizado por instâncias utiliza **métodos não paramétricos** que não fazem essa suposição. Exemplos incluem histogramas, Janelas de Parzen e k-NN.

---

### Histograma

É o método mais antigo e simples para estimação de densidade. A estimação depende da largura ($h$) dos intervalos, que controla a granularidade. Se $h$ é largo, a probabilidade é mais confiável, mas a estrutura fina da distribuição é perdida. Se $h$ é estreito, a estrutura fina é preservada, mas a confiabilidade diminui. Raramente são usados em espaços multidimensionais devido ao grande número de intervalos necessários.

---

### Estimação de Densidade

A probabilidade de um vetor $x$ cair em uma região $R$ de volume $V$ pode ser estimada por:

$$
p(x)\approx\frac{k/n}{V}
$$

Onde: $k$ é o número de pontos que caem na região e $n$ é o número total de pontos.

![](../imagens/aula-04-08.png)

Em problemas reais, há duas abordagens:

1. **k-Vizinho Mais Próximo (k-NN)**: Fixa o valor de $k$ e determina o volume $V$ a partir dos dados.
2. **Janela de Parzen**: Fixa o volume $V$ e determina $k$ a partir dos dados.

![](../imagens/aula-04-09.png)

---

### Janelas de Parzen

Nessa abordagem, o tamanho da região de estimação é fixo. Assumindo que a região é um hipercubo de tamanho $h$, seu volume é hd. A densidade em um ponto $x$ é estimada centralizando o hipercubo em $x$, contando o número de exemplos ($k$) e aplicando a fórmula. Uma alternativa à janela quadrada é a **Janela Gaussiana**, onde pontos mais próximos recebem um peso maior, suavizando a estimação.

![](../imagens/aula-04-10.png)

A escolha do tamanho da janela $h$ não é trivial. Um $h$ muito pequeno leva a fronteiras especializadas (**overfitting**), enquanto um $h$ muito grande generaliza demais. O valor ideal pode ser estabelecido através de uma base de validação.

![](../imagens/aula-04-11.png)

---

## **Os k-Vizinhos Mais Próximos (k-NN)**

### O que é o k-NN

No k-NN, fixamos o número de vizinhos $k$ e encontramos o volume $V$ que os contém. O volume é estimado em função dos dados.

Embora o k-NN não funcione bem como um estimador de densidade em casos práticos , ele pode ser usado para estimar diretamente a probabilidade a posteriori $P(c_i∣x)$.

A interpretação do k-NN é: para um exemplo não rotulado $x$, encontre os $k$ exemplos mais próximos na base de dados rotulada e atribua a $x$ a classe mais frequente entre eles. A medida de proximidade mais utilizada é a **distância Euclidiana**:

$$
d(x,y)=\sqrt{\sum_{i=1}^{n}(x_{i}-y_{i})^{2}}
$$

A escolha de $k$ é importante, pois a classificação pode mudar dependendo do valor escolhido.

---

### Matriz de Confusão

A **matriz de confusão** é uma matriz que permite visualizar as principais confusões do sistema.

![](../imagens/aula-04-12.png)

---

### Desempenho do k-NN

Se houver um número ilimitado de exemplos, o erro do k-NN é menor que duas vezes o erro Bayesiano ideal. Isso significa que, com muitos exemplos, o k-NN funciona bem. Ele é particularmente bem-sucedido em classificar distribuições **multi-modais**, que são complexas.

---

### Complexidade

O algoritmo básico do k-NN armazena todos os exemplos. A complexidade para encontrar o vizinho mais próximo é **O($n$)**, e para encontrar os $k$ vizinhos mais próximos é **O($nk$)**. Como o k-NN requer um $n$ grande para funcionar bem, a complexidade pode se tornar um problema.

A complexidade pode ser reduzida de algumas formas:

- Remover células redundantes em um **Diagrama de Voronoi**.
- Usar **protótipos (centróides)** para representar a base, embora isso não garanta as mesmas fronteiras.

---

### Distância e Normalização

É possível **ponderar a contribuição** de cada vizinho de acordo com sua distância, dando maior peso aos mais próximos.

A **distância Euclidiana** dá a mesma importância a todas as características, o que pode ser um problema se as características estiverem em escalas diferentes. A **normalização** é uma forma de resolver isso.

Uma maneira simples de normalizar é dividir cada característica pela soma de todas as características. Outra forma é deixar cada característica centrada na média 0 e com desvio padrão 1, usando a fórmula $X′=(X−μ)/σ$.

Em altas dimensões, a normalização pode não ser suficiente se houver muitas características irrelevantes, pois a distância Euclidiana será dominada por elas.

---

## **Aprendizagem Não Supervisionada**

### O que é

A aprendizagem não supervisionada é usada quando se tem um conjunto de exemplos, mas não se conhecem as categorias envolvidas. É útil em situações onde rotular dados é caro, ou para trabalho exploratório (Data Mining). Também pode ser usada para **pré-classificação**.

---

### Clustering

**Clustering** é a organização de objetos similares em grupos. Um cluster é uma coleção de objetos que são similares entre si e diferentes dos objetos de outros clusters.

---

### k-Means Clustering

O **k-Means Clustering** é a técnica mais simples de aprendizagem não supervisionada. O algoritmo consiste em:

1. Fixar $k$ centróides aleatoriamente.
2. Associar cada objeto ao seu centróide mais próximo.
3. Recalcular os centróides com base nos objetos classificados.
4. Repetir os passos 2 e 3 até que os centróides não se movam mais.

A inicialização aleatória dos centróides pode impactar o resultado final, gerando fronteiras diferentes. A execução do algoritmo várias vezes pode ajudar a mitigar esse problema.

---

### Calculando Distâncias

Além da distância Euclidiana, outras distâncias podem ser usadas, como:

- **Manhattan (City Block)**.
- **Minkowski**: Um parâmetro $r$ permite que seja a Euclidiana ($r=2$) ou a City Block ($r=1$).
- **Mahalanobis**: Leva em consideração as variações estatísticas dos pontos.

---

### Critérios de Otimização

O clustering busca otimizar um critério. O mais comum é a **Soma dos Erros Quadrados**, que é a soma dos quadrados das distâncias dos pontos aos centróides de seus respectivos clusters. É adequado para dados com separação natural, mas pode ser afetado por **outliers**.

Outros critérios são os **Critérios de Dispersão**, que analisam a dispersão `within-cluster` (dentro do cluster) e `between-cluster` (entre clusters). O caso ideal é ter uma dispersão `within` baixa (boa compactação) e uma dispersão `between` alta (clusters distantes).

---

### **Normalização em Clustering**

É importante evitar que uma característica se sobressaia a outras. A normalização Min-Max, Z-Score e TanhSoma são técnicas que resolvem esse problema.

---

---

[← Regressão em Machine Learning](03-regressao-em-machine-learning.md) | [📚 Inteligência Artificial](../README.md) | [Algoritmos Genéticos →](05-algoritmos-geneticos.md)
