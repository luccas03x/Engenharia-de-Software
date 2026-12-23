# Novos Materiais, Baterias Quânticas, Machine Learning e Supremacia

> ⚛️ **Aplicações Inovadoras da Computação Quântica** · Aula 2 de 2  
> 📅 18/11/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-02-novos-materiais-baterias-quanticas-machine.pdf)

## **Unidade 2: Novos Materiais**

### **Materiais Quânticos Topológicos**

São materiais cujas propriedades eletrônicas dependem da **topologia**, ou seja, de propriedades que **não mudam** com deformações contínuas (esticar, comprimir).

| Tipo | Característica |
| --- | --- |
| **Isolantes topológicos** | Isolantes por dentro, mas **condutores na superfície**. Esses estados são resistentes a defeitos e impurezas. |
| **Semimetais topológicos** | As bandas de condução e valência se tocam em pontos (**pontos de Dirac e de Weyl**) |
| **Supercondutores topológicos** | Podem abrigar estados de **Majorana**, candidatos a **qubits topológicos** |
| **Líquidos de Hall quântico** | Sistemas 2D com condutância de Hall quantizada e estados de borda protegidos |

> [!NOTE]
> **Por que isso importa:** os **qubits topológicos** são protegidos pela própria estrutura do material, então são **mais resistentes a erros** que os qubits convencionais. Isso ataca justamente o maior problema da era NISQ.

- **Simetria + topologia:** o **grafeno** (rede hexagonal de carbono) tem simetria de rotação de 60° e pontos de Dirac, onde as bandas de energia se encontram.

### **QCAD**

**Quantum Computer-Aided Design**: usar computação quântica para projetar e simular.

| Aplicação | Exemplo |
| --- | --- |
| **Circuitos quânticos** | Otimizar a conectividade dos qubits e o controle de erros |
| **Simulação de materiais** | Supercondutores, materiais topológicos, semicondutores |
| **Catalisadores e moléculas** | Modelar elétrons em reações químicas, descoberta de medicamentos |
| **Redes quânticas** | Projetar a distribuição de **emaranhamento** para comunicação segura |

### **Quantum Autoencoder**

- Versão quântica do **autoencoder**: **comprime** estados quânticos em menos qubits e depois **reconstrói**.

```text
Estado de entrada ──► Codificador (PQC) ──► Estado compacto ──► Decodificador ──► Estado reconstruído
```

- O treino otimiza os parâmetros dos circuitos para **perder o mínimo** de informação.
- Usos: compressão de dados quânticos, classificação, detecção de anomalias e redução de erros.

---

## **Unidade 3: Baterias de Alta Performance**

### **Computação Quântica x Baterias**

| Direção | Como uma ajuda a outra |
| --- | --- |
| **Quântica → baterias** | Simular materiais (ex.: íons de lítio com **VQE**), otimizar a fabricação e analisar dados experimentais |
| **Baterias → quântica** | Alimentar os computadores quânticos e seus **sistemas de resfriamento** |

### **Baterias Quânticas**

- A ideia é armazenar energia em **sistemas quânticos** (átomos ou qubits), usando **superposição** e **emaranhamento**.
- Um átomo de dois níveis funciona como uma bateria: no estado |1⟩ está **carregado**, no |0⟩ está **descarregado**.
- Para extrair energia, aplica-se uma **evolução unitária**, $U(t) = e^{-iHt/\hbar}$, que leva o sistema de |1⟩ para |0⟩ e libera o trabalho.
- Com **N átomos emaranhados** (via portas **CNOT**), a ideia é carregar e descarregar de forma **coletiva**, potencialmente mais rápido que N baterias independentes.

> [!NOTE]
> **Desafio:** de novo, a **decoerência**. Os estados quânticos perdem a energia armazenada ao interagir com o ambiente, e a pesquisa ainda está nos estágios iniciais.

---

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

## **Unidade 5: Supremacia Quântica**

- **Supremacia quântica** é quando um computador quântico resolve uma tarefa que seria **impossível ou extremamente demorada** para um computador clássico.

### **O Experimento do Google (2019)**

| Item | Valor |
| --- | --- |
| **Processador** | **Sycamore**, com **53 qubits** |
| **Tarefa** | Amostragem de circuitos quânticos aleatórios (**RCS**) |
| **Tempo do Sycamore** | Cerca de **200 segundos** |
| **Estimativa clássica** | Cerca de **10.000 anos** no supercomputador mais avançado da época |

### **Como Funciona o RCS**

1. Gerar um **circuito aleatório** com portas de um e dois qubits.
2. Executar e **medir** o circuito milhões de vezes.
3. Comparar a distribuição obtida com a esperada usando a **entropia cruzada** (*cross-entropy benchmarking*).
4. Quanto mais próximo, mais o processador está de fato fazendo computação quântica.

> [!NOTE]
> **Importante:** a supremacia foi demonstrada só para **essa tarefa específica**, que não tem uso prático. Ainda falta muito para os computadores quânticos superarem os clássicos em problemas reais.

### **Onde Deve Chegar Primeiro**

- **Química e materiais:** descoberta de medicamentos e novos materiais.
- **Otimização:** logística, cadeias de suprimento, estoque e previsão de demanda.
- **Finanças:** análise de risco e carteiras.
- **Criptografia:** o algoritmo de Shor ameaça a criptografia atual, o que motiva a criptografia **pós-quântica**.
- Empresas na corrida: **Google**, **IBM** (acesso a computadores quânticos pela nuvem), **D-Wave**, entre outras.

---

[← Apresentação do Curso e a Era NISQ](01-apresentacao-do-curso-e-a-era-nisq.md) | [📚 Aplicações Inovadoras da Computação Quântica](../README.md)
