# Apresentação do Curso e a Era NISQ

> ⚛️ **Aplicações Inovadoras da Computação Quântica** · Aula 1 de 2  
> 📅 11/11/2025 · 👤 Fernando Mori  
> 📎 [Material da aula (PDF)](../materiais/aula-01-apresentacao-do-curso-e-a-era-nisq.pdf)

## **Sobre o Curso**

- Curso de extensão sobre as **aplicações** da computação quântica que já são possíveis hoje, baseado na apostila do professor (que está nos materiais da aula 2).
- Assim como nos outros cursos de extensão, teve a atividade de **mapeamento local** entregue pela plataforma **Dreamshaper** (o passo a passo está nos materiais desta aula): os itens do relatório ficam a critério do professor, e é preciso informar o **endereço** e a **geolocalização** do local da atividade.

### **Perguntas que o Curso Quer Responder**

1. Onde estamos no desenvolvimento dos computadores quânticos?
2. Quais são as plataformas mais promissoras para construí-los fisicamente?
3. Para quais problemas eles podem ser usados primeiro? Quais são os resultados mais promissores?
4. O custo da pesquisa se justifica a médio e longo prazo?

### **Estrutura**

| Unidade | Tema |
| --- | --- |
| **1** | NISQ: a fase atual e seus algoritmos |
| **2** | Novos materiais |
| **3** | Baterias de alta performance (baterias quânticas) |
| **4** | Aprendizado de máquina quântico |
| **5** | Supremacia quântica |

---

## **Onde Estamos: Ruído e Tolerância a Falhas**

- A promessa: resolver problemas **intratáveis** para qualquer computador clássico.
- O problema: a **decoerência**. O sistema quântico interage com o ambiente e **perde** suas propriedades quânticas com o tempo.
- Algoritmos famosos como **Shor**, **Grover** e **Deutsch-Jozsa** já foram demonstrados em pequena escala, mas não adianta aumentar a escala: o ruído **destrói** a precisão do resultado (ex.: Shor só fatorou números triviais, como o **15**).

| Conceito | Significado |
| --- | --- |
| **Tolerância a falhas** | Controlar e proteger os qubits o suficiente para rodar esses algoritmos de verdade |
| **Correção quântica de erros (QEC)** | Codificar **1 qubit lógico** em **vários qubits físicos** emaranhados (Shor, 1995) |
| **Mitigação de erros** | Levar o ruído em conta **dentro do próprio algoritmo**, sem redundância |

> [!NOTE]
> **Por que é difícil:** o teorema da **não clonagem** impede copiar um qubit, então a correção de erros clássica (repetir o bit) não funciona. E as estimativas falam em **milhões** de qubits físicos para ter qubits lógicos úteis, enquanto hoje temos **centenas**.

---

## **Unidade 1: a Era NISQ**

**NISQ** = *Noisy Intermediate-Scale Quantum* (quântico de escala intermediária **com ruído**), termo proposto por **John Preskill** em **2018**.

| Característica | Descrição |
| --- | --- |
| **Poucos qubits** | De dezenas a algumas centenas |
| **Ruído e erros** | Imperfeições e interação com o ambiente causam decoerência |
| **Sem correção de erros em larga escala** | Os erros não são corrigidos durante o cálculo |

- A era NISQ é um **passo intermediário** até os computadores tolerantes a falhas. Os algoritmos NISQ usam circuitos **pequenos** e são pensados para rodar **já**, nos dispositivos atuais.

---

## **Algoritmos Quânticos Variacionais (VQA)**

- São algoritmos **híbridos quântico-clássicos**. O primeiro foi o **VQE**, proposto em **2014**.

Todo VQA tem 4 partes:

| Parte | Função |
| --- | --- |
| **Função objetivo O** | Onde o problema está codificado |
| **Ansatz (PQC)** | Um circuito quântico **parametrizado** por θ, que prepara o estado $\lvert\Phi(\theta)\rangle = U(\theta)\lvert\Phi_0\rangle$ |
| **Medição** | Calcula O(θ) no computador quântico |
| **Otimizador clássico** | Ajusta os parâmetros θ para minimizar O(θ) |

```text
        ┌──────────────────────────┐
        │   Computador quântico    │
θ ────► │  ansatz U(θ) + medição   │ ────► O(θ)
▲       └──────────────────────────┘        │
│       ┌──────────────────────────┐        │
└────── │   Otimizador clássico    │ ◄──────┘
        └──────────────────────────┘
```

### **Exemplos de Algoritmos NISQ**

| Algoritmo | Para quê |
| --- | --- |
| **VQE** (*Variational Quantum Eigensolver*) | Encontrar o **estado fundamental** (menor energia) de um Hamiltoniano. Química quântica e simulação. |
| **VQLS** (*Variational Quantum Linear Solver*) | Resolver sistemas lineares $A\lvert x\rangle = \lvert b\rangle$ |
| **QAOA** (*Quantum Approximate Optimization Algorithm*) | Otimização combinatória, como **Max-Cut** e caixeiro-viajante |
| **Quantum Annealing** | Otimização heurística pelo resfriamento adiabático do sistema |
| **Boson Sampling** | Circuitos ópticos com fótons. Sem aplicação prática ainda, mas usado para demonstrar supremacia. |

### **QAOA e o Problema Max-Cut**

- Alterna dois blocos aplicados **p vezes**: a **Hamiltoniana de mistura** ($H_B$) e a **Hamiltoniana do problema** ($H_C$), com parâmetros (β, γ) ajustados pelo otimizador clássico.
- **Max-Cut:** dividir os nós de um grafo em dois grupos de forma a **maximizar** as arestas entre eles. Com 4 nós há **16** combinações. As soluções do exemplo foram **0101** e **1010**.

### **Quantum Annealing**

- O problema é escrito como **QUBO** (otimização binária sem restrições) e codificado no **estado fundamental** de uma Hamiltoniana (modelo de **Ising**).
- O sistema começa com grandes **flutuações quânticas** e vai sendo "resfriado" devagar. O **tunelamento quântico** faz o papel da temperatura e deixa o sistema escapar de mínimos locais. É a abordagem da **D-Wave**.

---

## **Plataformas Atuais**

### **Critérios de DiVincenzo**

Um computador quântico precisa de:

1. Um sistema físico **escalável** com qubits bem definidos.
2. Capacidade de **inicializar** os qubits em um estado conhecido.
3. Um conjunto de **portas quânticas** bem definido.
4. Tempos de **decoerência muito maiores** que o tempo das portas.
5. **Medição** do estado dos qubits com alta precisão.

- Hoje, as melhores plataformas estão entre o 3º estágio (medições sem destruição) e o 4º (**memória lógica**). Só os dois últimos estágios marcam o começo da era tolerante a falhas.
- Os **qubits supercondutores** são os principais candidatos. Usam a supercondutividade e as **junções Josephson** para criar um "**átomo artificial**" de dois níveis.

---

[📚 Aplicações Inovadoras da Computação Quântica](../README.md) | [Novos Materiais, Baterias Quânticas, Machine Learning e Supremacia →](02-novos-materiais-baterias-quanticas-machine.md)
