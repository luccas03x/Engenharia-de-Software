# Algoritmos Genéticos

> 🤖 **Inteligência Artificial** · Aula 5 de 8  
> 📅 17/09/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-05-algoritmos-geneticos.pdf)

## Algoritmos Genéticos

- Algoritmos Genéticos são técnicas de **busca e otimização**. Eles se baseiam na metáfora da teoria da evolução das espécies de **Charles Darwin**. O campo da **Computação Natural** se divide em diversas áreas, incluindo:
    - **Vida Artificial**.
    - **Inteligência Computacional**.
    - **Sistemas Dinâmicos Não-Lineares**.
- A Inteligência Computacional, por sua vez, abrange a **Lógica Nebulosa** (LN), as **Redes Neurais** (RN), a **Computação Evolucionária** e a **Inteligência Artificial** (IA). A Computação Evolucionária inclui:
    - **Algoritmos Genéticos** (AG).
    - **Programação Genética**.
    - **Hardware Evolucionário**.
- A teoria de evolução por seleção natural de Charles Darwin foi apresentada em 1858. Ele introduziu a ideia de que a evolução acontece a partir de um ancestral comum. Anteriormente, os naturalistas acreditavam que cada espécie havia sido criada separadamente por um ser supremo ou por geração espontânea. A teoria de Darwin enfrentou oposição religiosa.
- Os Algoritmos Genéticos foram desenvolvidos por **John Holland** (1975) e seus alunos e popularizados por **David Goldberg** (1989).

---

### Otimização

**Otimização** é a busca pela melhor solução para um problema. Isso consiste em tentar várias soluções e usar a informação obtida para encontrar soluções cada vez melhores. Um exemplo simples é quando um telespectador ajusta a antena da televisão para otimizar a imagem.

As técnicas de otimização geralmente apresentam:

- **Espaço de busca:** onde estão todas as possíveis soluções para o problema.
- **Função objetivo:** utilizada para avaliar as soluções, associando a cada uma delas uma nota.

---

### Características dos AGs

Um Algoritmo Genético (AG) é um algoritmo **estocástico**, ou seja, não é determinístico. Ele trabalha com uma população de soluções simultaneamente. Além disso, utiliza apenas informações de custo e recompensa, não necessitando de informações auxiliares, como o gradiente.

| Biologia - Genética | Algoritmos Genéticos |
| --- | --- |
| **Cromossomo** | Estrutura de dados. |
| **Gene** | Elemento ocupando uma dada posição da estrutura de dados. |
| **Locus** |  Posição ocupada por um gene numa estrutura de dados. |
| **Alelo** | Variações de um elemento que pode ocupar um locus. |
| **Crossover** | Troca de partes entre estruturas de dados. |
| **Mutação** | Substituição de um ou mais genes. |
| **Fitness** | Valor que indica a qualidade de um indivíduo como solução do problema. |
| **Seleção** | Processo que permite a sobrevivência e reprodução de indivíduos. |
| **Genótipo** | Codificação de uma solução-candidata. |
| **Fenótipo** | Valor decodificado do cromossomo. |

O AG trabalha com uma população de tamanho fixo, cujas cadeias de caracteres são binariamente codificadas. A seleção natural é proporcional ao **fitness** e ocorre pelo algoritmo da roleta. O cruzamento é simples, de um ponto, seguindo uma probabilidade pré-determinada. A mutação é pontual, também com uma probabilidade pré-determinada. O problema é capturado em uma **função objetivo** que indica a aptidão de cada candidato à solução.

---

### Conceitos Básicos

O AG manipula uma população de indivíduos, que são possíveis soluções para um problema. Os indivíduos são combinados (crossover) para produzir filhos, que podem sofrer mutação. As populações evoluem através de sucessivas gerações até encontrarem a solução ótima.

Os AGs são fáceis de implementar e se adaptam bem a computadores paralelos. Eles podem ser facilmente hibridizados com outras técnicas e funcionam com parâmetros contínuos ou discretos.

---

### Aplicações

Alguns dos problemas onde os Algoritmos Genéticos são aplicados incluem:

- Problemas de otimização difíceis.
- Otimização de funções numéricas em geral.
- Otimização combinatória, como o **Problema do Caixeiro Viajante**.
- Alocação de recursos.
- Aprendizado de Máquina.

---

## O Algoritmo Genético Tradicional

O algoritmo genético tradicional segue os seguintes passos:

1. Gerar a **população inicial**.
2. **Avaliar** cada indivíduo da população.
3. Enquanto o critério de parada não for satisfeito, faça:
a. **Selecionar** os indivíduos mais aptos.
    
    b. Criar novos indivíduos aplicando os operadores **crossover e mutação**.
    
    c. Armazenar os novos indivíduos em uma nova população.
    
    d. **Avaliar** cada cromossomo da nova população.
    

Para um problema onde se busca o ponto máximo da função $f(x)=x^{2}$ , com $0\le x\le31$ e $x$ sendo um número inteiro, os cromossomos podem ser representados por **5 bits binários**. A aptidão pode ser a própria função objetivo. Por exemplo, a aptidão de 00011 é igual a $f(3)=9$.

A **população inicial** é geralmente aleatória, mas o conhecimento da aplicação pode ser usado para defini-la. A probabilidade de seleção proporcional à aptidão é dada por:

$$
p_i=∑_k=1Nf(x_k)f(x_i)
$$

---

### Crossover e Mutação

O **crossover** é aplicado com uma probabilidade (taxa de crossover), que geralmente varia de **60% a 90%**. Se aplicado, os pais trocam suas "caudas" gerando dois filhos; caso contrário, os filhos são cópias exatas dos pais.

A **mutação** inverte os valores dos bits e é aplicada com uma probabilidade (taxa de mutação) de aproximadamente **1%** em cada bit do cromossomo. Uma taxa de mutação adequada é importante para assegurar a diversidade de cromossomos na população.

---

### Outros Tipos de Crossover

Existem outros tipos de crossover, como:

- **Crossover de 2 pontos:** considerado melhor que o de 1 ponto.
- **Crossover de n-Pontos**.
- **Crossover Uniforme:** o filho tem **50%** de chance de herdar um bit do pai 1 e 50% de chance de herdar um bit do pai 2.

Um exemplo de problema de otimização global é encontrar o máximo da função $f(x)=x \sin(10\pi x)+1,0$ no intervalo $-1,0 \le x \le 2,0$. Esta é uma **função multimodal**, com vários pontos de máximo, o que a torna difícil de resolver com a maioria dos métodos de otimização convencional.

Para este problema, o cromossomo é a variável x. A precisão numérica melhora com mais bits , mas cromossomos longos são difíceis de manipular. Um cromossomo com 22 bits pode ser usado.

---

### Elitismo

O crossover ou a mutação podem destruir o melhor indivíduo da população. Para evitar isso, o **Elitismo** transfere uma cópia do melhor indivíduo diretamente para a próxima geração, garantindo que a melhor solução encontrada não seja perdida.

---

### Critérios de Parada

O algoritmo pode parar com base em:

- Número de gerações.
- Se a solução ideal for encontrada.
- Perda de diversidade.
- **Convergência:** quando não há melhora na aptidão (média ou máxima) nas últimas `k` gerações.

---

### Terminologia

- **Indivíduo:** um membro simples da população.
- **Cromossomo/Genoma:** a estrutura de dados que codifica a solução de um problema.
- **Genótipo:** a informação contida no cromossomo que codifica a solução.
- **Fenótipo:** o objeto ou a estrutura construída a partir das informações do genótipo; é o cromossomo decodificado. Por exemplo, se o cromossomo codifica as dimensões de um prédio, o fenótipo é o prédio em si.
- **Gene:** codifica um parâmetro simples do problema.

---

### Aspectos Práticos

Alguns dos principais tópicos práticos a considerar ao usar AGs são:

- População Inicial.
- Funções Objetivo de Alto Custo.
- Convergência Prematura.
- Diversidade.
- Tipos de Substituição.
- Problemas na Aptidão.

---

### População Inicial

A população inicial pode ser gerada de forma aleatória , uniformemente em uma grade ou com tendências para regiões promissoras do espaço de busca. Uma técnica para garantir que todas as posições da cadeia tenham 0 e 1 é gerar a primeira metade aleatoriamente e depois inverter todos os bits para gerar a segunda metade.

O **seeding** é outra técnica que insere uma solução obtida por outro método de otimização na população inicial. Iniciar com uma população grande e depois reduzir o tamanho também é uma opção.

---

### Convergência Prematura

A **convergência prematura** acontece quando o AG converge para um mínimo/máximo local em vez de encontrar o global.

As causas da convergência prematura incluem:

- Um número excessivo de filhos de um mesmo indivíduo (“superindivíduo”).
- Perda de diversidade.
- **Drift Genético:** o desaparecimento de um gene na população, que ocorre principalmente em populações pequenas.
- Alta pressão de seleção.

Para combater a perda de diversidade, pode-se aumentar a taxa de mutação , evitar cromossomos duplicados , diminuir a pressão de seleção e controlar o número de filhos de um "superindivíduo" usando técnicas como **ranking**, **escalonamento** ou **seleção por torneio**.

---

### Tipos de Substituição

- **Substituição Geracional:** os $N$ pais são substituídos pelos $N$ filhos em cada geração.
- **Substituição Geracional com Elitismo:** os  $k < N$ melhores pais nunca são substituídos. Tipicamente $k=1$.
- Aumentar $k$ aumenta a pressão de seleção e o risco de convergência prematura.
- **Substituição de Estado Uniforme:** em cada "geração", apenas 2 (ou 1) filhos são gerados e substituem os 2 piores indivíduos da população, os pais ou os indivíduos mais velhos. A taxa de crossover geralmente é alta, próxima de 1.

---

### Problemas na Aptidão

- **Aptidão negativa:** não funciona com a seleção por roleta.
- **Aptidão excessivamente alta:** poucos indivíduos ocupam uma fatia grande da roleta, causando convergência prematura. A solução é controlar o número de filhos do superindivíduo.
- **Resolução insuficiente:** quando a aptidão não diferencia bem os melhores indivíduos dos piores, a seleção se torna aleatória e a convergência é lenta. Uma solução é expandir o intervalo da aptidão usando **ranking** ou **seleção por torneio**.

---

### Funções Objetivo de Alto Custo

Em muitos problemas, o maior custo computacional de um AG está na **avaliação do indivíduo**. Exemplos incluem a simulação completa de um processo ou o treinamento de uma rede neural.

Para reduzir o número de reavaliações, é possível:

- Evitar cromossomos duplicados na população inicial.
- Verificar se o filho já existe nas populações passadas e na atual.
- Manter a população com cromossomos distintos.

Também é útil simplificar a função objetivo nas gerações iniciais e usar um método de subida de encosta quando o AG já encontrou regiões promissoras do espaço de busca.

---

---

[← Árvores de Decisão, Naive Bayes e KNN](04-arvores-de-decisao-naive-bayes-e-knn.md) | [📚 Inteligência Artificial](../README.md) | [Machine Learning III →](06-machine-learning-iii.md)
