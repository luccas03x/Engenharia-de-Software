# Introdução a Sistemas Computacionais

> 💾 **Sistemas Computacionais** · Aula 2 de 8  
> 📅 20/02/2026 · 👤 Priscila Correa, Edgard Luiz  
> 📎 [Material da aula (PDF)](../materiais/aula-02-introducao-a-sistemas-computacionais.pdf)

## **A Era da Informação**

- As bases tradicionais da economia eram a **terra** (meios de produção), o **trabalho** e o **capital financeiro**.
- Com a **Terceira Revolução Industrial** (técnico-científica), surge um novo elemento: a **informação**.
- A **Era da Informação** nasce da união entre **computação** e **telecomunicações**.

### **Transformações na Sociedade**

| Área | Exemplos |
| --- | --- |
| **Comunicação** | E-mail, chat, videoconferência, redes sociais |
| **Entretenimento** | Videogame, música eletrônica, edição de imagem e vídeo |
| **Empresas e governo** | Automação, documentação digital, redução da burocracia |
| **Indústria** | Máquinas autônomas e de precisão |
| **Comércio** | Vendas pela internet, logística |

---

## **Características dos Sistemas Computacionais**

- Alta velocidade de processamento.
- Alta capacidade de armazenamento.
- Possibilidade de replicar a informação.
- Processamento ininterrupto.
- São **programáveis**.

| Benefícios | Desvantagens |
| --- | --- |
| Confiabilidade e exatidão | Limitados ao que está programado |
| Precisão no controle de processos | Sem criatividade |
| Aumento da produtividade | Dificuldade com ambiguidade |
| Análise de grandes volumes de dados (Big Data) | Obsolescência |
| Auxílio à tomada de decisão | Dependência |

---

## **Computador x Processador**

- **Processador:** é o principal componente do computador. É ele que executa os programas (navegador, editor de texto, WhatsApp etc.). Hoje é um **chip**, mas no passado podia ser uma placa ou até um armário inteiro de componentes.
- **Computador:** é o **equipamento completo**, com pelo menos um processador principal e, muitas vezes, vários outros processadores auxiliares.

### **Tipos de Computadores**

| Tipo | Características |
| --- | --- |
| **Desktop (PC)** | Computador de mesa, de uso pessoal |
| **Notebook** | Portátil, com capacidade parecida com a do desktop |
| **Tablets e smartphones** | Computadores de mão, com acesso sem fio à internet |
| **Servidores e mainframes** | Multiusuário: bancos de dados, sistemas bancários, reservas aéreas |
| **Supercomputadores** | Processam **petaflops**: previsão do tempo, simulações, IA |
| **Sistemas embarcados** | Computadores que o usuário nem percebe que existem (carro, micro-ondas) |
| **Nós de IoT** | Dispositivos conectados da Internet das Coisas |

- **FLOPS** (*Floating Point Operations per Second*): operações com ponto flutuante por segundo, a medida de desempenho dos supercomputadores.

### **Cluster, Grid e Cloud**

- **Cluster:** vários computadores iguais conectados, no mesmo local, com um servidor de controle.
- **Grid:** união de vários computadores diferentes formando um sistema distribuído.
- **Cloud:** rede de servidores distribuídos pelo mundo que oferece armazenamento e processamento pela internet.

---

## **Estrutura Interna: Entrada, Processamento e Saída**

```text
Entrada  ──►  Processamento  ──►  Saída
(dados)       (operações)        (informação)
```

### **Terminologia**

| Termo | Significado |
| --- | --- |
| **Dado** | Valor trabalhado durante o processamento. Ex.: 10 (idade), 1,99 (altura), Maria (nome) |
| **Instrução** | Operação **atômica** que o computador consegue executar: entrada e saída, transferência, aritmética, comparação |
| **Programa** | Sequência de instruções que comanda a CPU |
| **Hardware** | A parte física: componentes eletrônicos, elétricos e mecânicos |
| **Software** | O conjunto de programas que permite usar o hardware |

- Um **Sistema Computacional** é formado por **hardware**, **software** e **usuário**.

---

## **Organização do Hardware**

- **Sistema central** (placa-mãe):
    - **UCP / CPU** (Unidade Central de Processamento):
        - **Unidade de Controle:** controla o fluxo de informações e executa as instruções na ordem certa.
        - **ULA** (Unidade Lógica e Aritmética): faz as operações aritméticas (+, −, ×, ÷) e lógicas (AND, OR, XOR, NOT).
        - **Registradores:** pequenas memórias muito rápidas dentro do processador.
    - **Clock:** gera pulsos em intervalos regulares. A cada pulso, uma ou mais operações são realizadas.
    - **Memória principal.**
- **Periféricos:** entrada, saída, armazenamento e comunicação.

### **Memória Principal**

| ROM | RAM |
| --- | --- |
| Somente leitura | Leitura e escrita |
| **Não volátil**: não perde os dados ao desligar | **Volátil**: perde os dados ao desligar |
| Gravada pelo fabricante | Usada para executar programas |
| Guarda a **BIOS** (rotinas de inicialização) | Guarda programas, dados e resultados intermediários |

---

## **Representação dos Dados**

- **Bit** (*BInary digiT*): a menor unidade de informação. Pode valer **0** (desligado) ou **1** (ligado).
- **Byte:** um grupo de **8 bits**. Com um byte é possível representar $2^8 = 256$ símbolos diferentes.
- Para representar caracteres, são usados códigos como **ASCII**, **EBCDIC** e **Unicode**.

| Prefixo | Nome | Potência | Valor |
| --- | --- | --- | --- |
| **K** | Quilo | $2^{10}$ | 1.024 |
| **M** | Mega | $2^{20}$ | 1.048.576 |
| **G** | Giga | $2^{30}$ | 1.073.741.824 |
| **T** | Tera | $2^{40}$ | 1.099.511.627.776 |
| **P** | Peta | $2^{50}$ | 1.125.899.906.842.624 |

---

[← Apresentação da Disciplina](01-apresentacao-da-disciplina.md) | [📚 Sistemas Computacionais](../README.md) | [Uma Breve História da Computação →](03-uma-breve-historia-da-computacao.md)
