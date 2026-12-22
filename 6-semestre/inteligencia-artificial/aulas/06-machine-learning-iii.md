# Machine Learning III

> 🤖 **Inteligência Artificial** · Aula 6 de 8  
> 📅 24/09/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-06-machine-learning-iii.pdf)

## Fundamentos e Inspiração Biológica

- O aprendizado profundo (Deep Learning) utiliza modelos de inteligência artificial conhecidos como redes neurais profundas, que demonstram alto desempenho em tarefas complexas como reconhecimento de imagens e fala.
- O cérebro humano serviu de inspiração por ser um sistema não-linear, paralelo e complexo que aprende pela experiência.
- Em simulação à biologia, os dendritos recebem sinais (íons) e geram um potencial de membrana; se este ultrapassar um limite (limiar de disparo), gera-se um potencial de ação pelo axônio.
- A aprendizagem física nas redes ocorre através da plasticidade sináptica, que é a capacidade das sinapses sofrerem modificações e adaptações, formando a "memória" da rede.

---

## **O Perceptron e MLP (MultiLayer Perceptron)**

- O **Perceptron** é um classificador binário e a unidade básica da rede.
- Ele calcula uma previsão baseada na soma ponderada das entradas:
    
    $$
    y = f(\sum \omega_i x_i + b)
    $$
    
    - Onde $w$ representa os pesos, $x$ as entradas, $b$ o bias e $f$ a função de ativação.
- O **bias** atua como um ajuste para o limiar de ativação (threshold) do neurônio.
- **O Problema do XOR:** O Perceptron simples possui uma limitação severa, pois só consegue classificar problemas que sejam linearmente separáveis por uma reta, o que significa que ele não consegue resolver a função lógica XOR (Ou-Exclusivo).
- **Solução (MLP):** Para lidar com não-linearidades, utilizam-se Redes Perceptron Multicamadas (MLP), que combinam funções elementares usando mais neurônios e funções de ativação não-lineares nas camadas intermediárias.

---

## Funções de Ativação

As funções de ativação introduzem a não-linearidade necessária para resolver problemas complexos.

| **Função** | **Características e Casos de Uso** |
| --- | --- |
| **Degrau Binário (Step)** | Retorna 1 se o limiar for atingido, senão 0. Não é ideal para aprendizado profundo pois a sua derivada (gradiente) é zero, impedindo a retropropagação. |
| **Sigmoide** | Tem formato em "S" com saídas entre 0 e 1, ideal para previsões probabilísticas, mas pode sofrer com o gradiente desvanecente. |
| **Tanh** | Saídas no intervalo de -1 a 1. Fornece uma representação centrada na origem, o que ajuda na convergência. |
| **ReLU** | Retorna a própria entrada se $> 0$, ou zero caso contrário. É muito popular e eficiente em redes profundas (Deep Learning) pois seu gradiente permite a retropropagação. |
| **GELU** | Define limiares baseados na distribuição Gaussiana (combinando não-linearidade e estocasticidade). Usada em modelos avançados de PNL como BERT e GPT. |

---

## Otimização e Treinamento

- **Retropropagação (Backpropagation):** Algoritmo que utiliza regras da cadeia para calcular o gradiente da função de erro em relação aos parâmetros da rede.
- **Descida do Gradiente:** Busca minimizar a função de custo (erro) ajustando os pesos. A desvantagem é que é lento para o dataset completo e pode ficar preso em mínimos locais.
- **SGD (Stochastic Gradient Descent):** Otimiza a velocidade usando apenas uma partição aleatória dos dados em cada iteração, porém pode ser sensível a ruídos.
- **MB-SGD (Mini Batch):** Divide os dados em subconjuntos (lotes) e tira a média dos gradientes, combinando estabilidade e velocidade.
- **Adam:** Otimizador veloz que utiliza correção de viés estimando a média e variância dos gradientes, sendo altamente eficiente para grandes conjuntos de dados.

---

## Arquiteturas de Redes

- **CNN (Redes Convolucionais):** Arquiteturas ideais para classificação de imagens pois extraem características locais preservando a topologia espacial.
    - Utilizam convoluções com kernels/filtros, seguidas de camadas de **Pooling** (para reduzir o tamanho do mapa de ativação e o consumo de memória).
- **RNN (Redes Recorrentes):** Feitas para dados sequenciais (áudio, texto, vídeo) onde a ordem temporal importa. Elas combinam o estado oculto anterior com a entrada atual.
- **GAN (Redes Generativas Adversárias):** Consiste em um jogo minimax entre duas redes. O **Gerador** cria imagens falsas a partir de ruídos, enquanto o **Discriminador** atua tentando descobrir se a imagem é real ou falsa.

---

## Regularização e Transfer Learning

- **Dropout:** Técnica para evitar o sobreajuste (overfitting). Desativa ("desliga") neurônios aleatoriamente com uma taxa predefinida durante o treinamento, forçando a rede a generalizar melhor.
- **Batch Normalization (BN):** Normaliza e escala as saídas dentro dos lotes de treinamento para acelerar e estabilizar o modelo.
- **Transfer Learning (Aprendizado por Transferência):** Método para reaproveitar modelos pré-treinados em novos problemas. Geralmente, congela-se os pesos das primeiras camadas (que capturam padrões universais como bordas) e treina-se apenas a última camada (camada de saída) com os novos dados de classificação.

---

---

[← Algoritmos Genéticos](05-algoritmos-geneticos.md) | [📚 Inteligência Artificial](../README.md) | [Machine Learning IV →](07-machine-learning-iv.md)
