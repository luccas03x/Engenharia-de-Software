# Machine Learning Quântico

> 🌌 **Aplicações Inovadoras da Computação Quântica** · Aula 5 de 7  
> 📅 18/11/2025 · 👤 Ricardo Mendes  
> 📎 [Material da aula (PDF)](../materiais/aula-05-machine-learning-quantico.pdf)

## **Unidade 4: Aprendizado de Máquina Quântico**

| Algoritmo | Ideia |
| --- | --- |
| **QSVM** | SVM quântico: mapeia os dados para o **espaço de Hilbert** e calcula o **kernel** pela sobreposição dos estados |
| **GAL** | Usa a busca de **Grover** para acelerar o treino e a seleção de atributos |
| **QBM** | Máquina de **Boltzmann** quântica, para aprender distribuições de probabilidade |
| **QBP** | **Backpropagation** quântico, para treinar redes neurais |
| **QNN** | Rede neural quântica com portas parametrizadas, como a **RY(θ)** |

### **QSVM**

1. Revisão do **SVM** clássico: encontrar o **hiperplano** que separa duas classes com a maior margem.
2. **Mapeamento quântico:** cada vetor de características vira um estado quântico.
3. **Kernel quântico:** $K(A,B) = \langle A \vert B \rangle$, a semelhança entre os estados.
4. A otimização do hiperplano continua sendo **clássica**.

### **Grover**

- Busca um elemento em uma lista **não ordenada** de N itens em $O(\sqrt{N})$, contra $O(N)$ no clássico.

> [!NOTE]
> **Na prática:** essas vantagens ainda são **teóricas**. Os computadores atuais têm poucos qubits e muito ruído, e a medição quântica é **probabilística**, então cada cálculo precisa ser repetido várias vezes.

---

## **Estudos de Caso: Machine Learning e Finanças**

| Empresa | Aplicação |
| --- | --- |
| **BMW** | Organizou o **BMW Group Quantum Computing Challenge** (2021, com a AWS), com quatro problemas: configuração de veículos de pré-produção, deformação de materiais na produção, posicionamento de sensores nos carros e **machine learning para inspeção de qualidade**. Também pesquisou ML quântico para carros autônomos com a QC Ware. |
| **Goldman Sachs** | Com a **QC Ware**, pesquisa **Monte Carlo quântico** para precificar derivativos. O Monte Carlo clássico precisa de **milhões** de simulações; a versão quântica precisaria de **milhares**, mas exige computadores mais avançados que os atuais. |

> [!NOTE]
> **Por que finanças:** o setor depende de simulações pesadas (risco, carteiras, derivativos), e qualquer ganho de velocidade vale muito dinheiro.

---

[← Baterias de Alta Performance](04-baterias-de-alta-performance.md) | [📚 Aplicações Inovadoras da Computação Quântica](../README.md) | [Supremacia Quântica →](06-supremacia-quantica.md)
