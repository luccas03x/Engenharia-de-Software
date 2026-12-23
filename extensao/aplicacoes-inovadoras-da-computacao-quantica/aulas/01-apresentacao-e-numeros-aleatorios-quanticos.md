# Apresentação e Números Aleatórios Quânticos

> 🌌 **Aplicações Inovadoras da Computação Quântica** · Aula 1 de 7  
> 📅 21/10/2025 · 👤 Ricardo Mendes

## **Sobre o Curso**

- Curso de extensão híbrido, com encontros ao vivo às **terças, das 14:00 às 16:30**, de 21/10 a 25/11/2025, mais atividades de **busca ativa** (30h). Carga total de **48 horas**.
- O foco são as **aplicações** da computação quântica que já são possíveis hoje, com estudos de caso de empresas reais. A base teórica é a apostila do curso, escrita pelo professor Fernando Mori (nos materiais da aula 5).
- Assim como nos outros cursos de extensão, teve a atividade de **mapeamento local**, entregue pela plataforma **Dreamshaper** (o passo a passo está nos materiais da aula 4).

### **Perguntas que o Curso Quer Responder**

1. Onde estamos no desenvolvimento dos computadores quânticos?
2. Quais são as plataformas mais promissoras para construí-los fisicamente?
3. Para quais problemas eles podem ser usados primeiro? Quais são os resultados mais promissores?
4. O custo da pesquisa se justifica a médio e longo prazo?

### **Roteiro dos Encontros**

| Encontro | Tema | Estudos de caso |
| --- | --- | --- |
| **1** | Números aleatórios quânticos | |
| **2** | A era NISQ | |
| **3** | Novos materiais | BASF, Bosch, NASA, Airbus |
| **4** | Baterias de alta performance | Daimler AG, Volkswagen |
| **5** | Machine Learning quântico | BMW, Goldman Sachs |
| **6** | Supremacia quântica | Google |

---

## **Gerador de Números Aleatórios Quânticos (QRNG)**

### **O Problema dos Números "Aleatórios" do Computador**

- Computadores clássicos são **determinísticos**: o mesmo programa, com a mesma entrada, dá sempre a mesma saída.
- Por isso, o que usamos normalmente são números **pseudoaleatórios** (PRNG): uma fórmula gera uma sequência que *parece* aleatória a partir de uma **semente**.

| Pseudoaleatório (PRNG) | Quântico (QRNG) |
| --- | --- |
| Gerado por um **algoritmo** | Gerado por um **fenômeno físico** |
| Com a mesma semente, a sequência se **repete** | **Imprevisível** por natureza |
| Pode ser previsto se a semente ou o estado vazar | Não existe "semente" para descobrir |
| Rápido e barato | Precisa de hardware dedicado |

> [!NOTE]
> **Por que isso importa:** chaves de **criptografia**, senhas, sorteios e simulações dependem de aleatoriedade. Se o número puder ser previsto, a segurança cai.

### **Como Funciona**

- A mecânica quântica é **intrinsecamente probabilística**: o resultado de uma medição não pode ser previsto, só a sua probabilidade.
- Exemplo clássico com **fótons**: um fóton é enviado a um **divisor de feixe** (*beam splitter*), com 50% de chance de ser transmitido e 50% de ser refletido.

```text
                 ┌──► Detector A  →  bit 0
Fóton ──► [divisor de feixe]
                 └──► Detector B  →  bit 1
```

- Em um circuito quântico, o mesmo efeito vem de colocar um qubit em **superposição** com a porta **Hadamard** e medir:

$$H\lvert 0\rangle = \frac{\lvert 0\rangle + \lvert 1\rangle}{\sqrt{2}} \;\Rightarrow\; P(0) = P(1) = 50\%$$

- Repetindo para **n qubits**, obtemos um número aleatório de n bits.

### **Onde Já É Usado**

- Geração de **chaves criptográficas** e distribuição quântica de chaves (**QKD**).
- Chips QRNG já existem comercialmente, inclusive em alguns **celulares**, para proteger autenticação e pagamentos.
- **Simulações de Monte Carlo** e jogos de azar regulamentados.

> [!NOTE]
> **Curiosidade:** é uma das poucas aplicações quânticas que **já funcionam hoje**, porque não precisa de muitos qubits nem de correção de erros.

---

[📚 Aplicações Inovadoras da Computação Quântica](../README.md) | [A Era NISQ e os Algoritmos Variacionais →](02-a-era-nisq-e-os-algoritmos-variacionais.md)
