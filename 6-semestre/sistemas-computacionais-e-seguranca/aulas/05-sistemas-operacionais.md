# Sistemas Operacionais

> 🔐 **Sistemas Computacionais e Segurança** · Aula 5 de 9  
> 📅 16/09/2025 · 👤 Inês Brosso  
> 📎 [Material da aula (PDF)](../materiais/aula-05-sistemas-operacionais.pdf)

## **Perspectiva Histórica – A Chave Tecnológica**

O desenvolvimento dos computadores está diretamente ligado à evolução de suas chaves tecnológicas.

- **Chaves mecânicas:** usavam engrenagens.
- **Chaves eletromecânicas:** usavam relés.
- **Chaves a vácuo:** usavam válvulas diodos e tríodos. A válvula é um tubo de vidro, parecido com uma lâmpada, sem ar e com eletrodos para controlar o fluxo de elétrons.
- **Chaves eletrônicas:** usam transistores MOSFET (Metal-Oxide-Semiconductor Field Effect Transistor) e BJT (Bipolar Junction Transistor).

---

## **Gerações de Computadores**

As gerações de computadores são classificadas pelas suas principais mudanças tecnológicas.

---

### **Geração Zero: Mecânicos e Relés (Anterior a 1943)**

- Estes computadores, baseados em mecânica e relés, não fazem parte da classificação principal de gerações.
- **Exemplos:** Máquinas mecânicas de Babbage, Havard Mark 1, Zuze Z1 a Z4 e o Bell Labs Complex Number Computer.

---

### **1ª Geração: Válvulas (1943 - 1955)**

- Marcada pelo uso de **válvulas**.
- **Programação:** Em linguagem de máquina, com o surgimento das linguagens de montagem (assembly) em 1949 e o speedcoding em 1953.
- **Armazenamento:** Inicialmente, em cartões perfurados, depois em fita magnética.
- **Sistemas Operacionais:** Não existiam sistemas operacionais nessa geração.
- **Exemplos:** Colossus Mark 1 e Mark 2, ENIAC, EDVAC e UNIVAC.

---

### **2ª Geração: Transistores e Sistemas em Lote (1955 - 1965)**

- Marcada pela substituição das válvulas por **transistores**.
- **Vantagens dos transistores:**
    - Muito menores que as válvulas.
    - Não exigiam tempo de pré-aquecimento.
    - Consumiam menos energia.
    - Geravam menos calor.
    - Eram mais rápidos e confiáveis.
- **Programação:** Além de linguagem de máquina e assembly, surgem linguagens de alto nível como o **FORTRAN** (1957) e o **ALGOL** (1958).
- **Surgimento dos SOs:** Surgem os ancestrais dos sistemas operacionais, como os **sistemas em lote (batch)**.
- **Exemplos de SO em lote:** FMS (FORTRAN Monitor System) e o IBSYS da IBM para o IBM 7094.
- **Processo de um sistema em lote antigo:** O programador escrevia o programa em papel, perfurava os cartões e os levava para um computador IBM 1401, que gravava as tarefas em fitas. Um operador levava a fita para o computador principal (IBM 7094) para o processamento. Depois, a fita de saída era levada de volta para o 1401 para a impressão.

---

### **3ª Geração: Circuitos Integrados (1964 - 1971)**

- Marcada pelo uso de **Circuitos Integrados (CIs)**, também conhecidos como microchips, feitos de silício.
- **Vantagens dos CIs:** Robustos, de baixo consumo e tornavam os equipamentos menores e mais baratos.
- **Conceitos Importantes:**
    - **Multiprogramação:** Enquanto uma tarefa esperava pela entrada e saída (E/S), outra podia usar a CPU, mantendo-a ocupada a maior parte do tempo.
    - **Spooling (Simultaneous Peripheral Operations On-line):** Transferia dados para uma área de trabalho temporária (disco) para serem processados mais tarde. Isso eliminou a necessidade de fitas e computadores auxiliares como o IBM 1401.
    - **Timesharing (Compartilhamento de tempo):** Uma CPU era compartilhada por vários usuários em terminais. O primeiro sistema desse tipo foi o
        
        **CTSS** (Compatible Time Sharing System) no MIT.
        
- **Sistemas Operacionais:** Surgem sistemas como o **MULTICS** e o **UNIX**.
- **Computadores:** A IBM introduziu o System/360 para unificar suas linhas de computadores. Também houve o crescimento dos **minicomputadores**, como o DEC PDP-1.

![](../imagens/aula-05-01.png)

---

### **4ª Geração: Microprocessadores e PCs (1971 - 1991)**

- Marcada pelo uso de **microprocessadores** e pela intensificação do uso de **computadores pessoais (PCs)**.
- **Linguagens e SOs:** Linguagem C (1972) e Pascal (1970). Sistemas como o UNIX e o
    
    **DOS** (Disk Operating System).
    
- **Eventos Chave:**
    - **1971:** A Intel lança o **Intel 4004**, o primeiro microprocessador comercial em um único chip.
    - **1974:** A Intel lança o **Intel 8080**, a primeira CPU de 8 bits de uso geral. Gary Kildall cria o sistema operacional **CP/M** para o 8080.
    - **Início de 1980:** A IBM procura um SO para seu PC, mas Kildall recusa negociar. Bill Gates compra o **MS-DOS** de uma empresa de Seattle e o oferece à IBM. O MS-DOS se torna o SO padrão dos PCs.
    - **Interface Gráfica (GUI):** A Xerox desenvolve a primeira interface gráfica (GUI), mas ignora seu potencial. Steve Jobs da Apple visita a Xerox, percebe o valor da GUI e a implementa no
        
        **Apple Lisa** (1983) e, mais tarde, no bem-sucedido **Apple Macintosh** (1984).
        
    - **Windows:** A Microsoft, influenciada pelo sucesso do Macintosh, lança o **Windows**, que inicialmente era um ambiente gráfico executado sobre o MS-DOS.
    - **Linux:** Em 1987, Andrew Tanenbaum lança o **MINIX**, um clone educacional do UNIX. Em 1991, Linus Torvalds, um estudante finlandês, cria o SO **Linux**.

---

### **5ª Geração: Processadores U/VLSI (1990 - Presente)**

- Marcada pela utilização de microprocessadores com **altas densidades de componentes** (U/VLSI - Ultra/Very Large Scale Integration).
- **Novas tecnologias:** A era dos **computadores móveis** (notebooks, ultrabooks, smartphones) e dos **aceleradores GPU**.
- **Sistemas Operacionais:** O mercado de dispositivos móveis foi dominado pelo **Symbian OS**, mas atualmente é dominado pelo **Android** (baseado em Linux) e pelo **iOS** da Apple.

---

## **A Complexidade dos Sistemas Operacionais**

A complexidade dos SOs modernos é enorme. Estima-se que um SO como o Windows ou Linux tenha cerca de **cinco milhões de linhas de código**. Se incluídas as bibliotecas, o Windows pode ter mais de **70 milhões de linhas de código**.

- Para entender a dimensão, cinco milhões de linhas de código seriam equivalentes a 100 volumes de livros de 1.000 páginas.
- Devido a essa complexidade, os programadores não interagem diretamente com o hardware. Eles usam **drivers de dispositivo**, que são softwares que se comunicam com o hardware e fornecem uma interface simplificada para o programador.

---

### **Tipos de Sistemas Operacionais**

Existem diversos tipos de SOs, cada um com uma função específica:

- **Sistemas de computadores de grande porte (mainframes):** Máquinas do tamanho de uma sala, usadas em grandes corporações. Exemplos: LinuxONE e z/OS.
- **Sistemas de servidores:** Computadores que servem a múltiplos usuários por meio de uma rede, permitindo o compartilhamento de recursos. Exemplos: Solaris, FreeBSD, Linux e Windows Server.
- **Sistemas de multiprocessadores:** Conectam múltiplas CPUs em um único sistema para aumentar a capacidade computacional. Exemplos: Linux e Windows.
- **Sistemas de computadores pessoais:** Suportam multiprogramação, com dezenas de programas rodando ao mesmo tempo. Exemplos: Linux, FreeBSD, Windows e OS X da Apple.
- **Sistemas de computadores portáteis:** Pequenos computadores que podem ser segurados na mão, como smartphones e tablets. Os mais conhecidos são o **Android** e o **iOS**.
- **Sistemas embarcados:** Controlam dispositivos que não são vistos como computadores (TVs, geladeiras, carros, etc.) e não aceitam softwares instalados pelo usuário. Exemplos: VxWorks, QNX e Embedded Linux.
- **Sistemas de nós sensores (sensor-node):** Controlam computadores minúsculos que se comunicam via wireless. Exemplos: TinyOS e Zephyr.
- **Sistemas de tempo real (RTOS):** Caracterizados por um tempo de execução de tarefa definido, onde a falha em cumprir o prazo é considerada uma falha do sistema. Exemplos: ECOS, FreeRTOS e QNX.
- **Sistemas de cartões inteligentes (smart cards):** Usam o Chip Operating System (COS) para funcionalidade básica como acesso seguro, autenticação e criptografia. Exemplos: JavaCard, CardOS e MULTOS.

![](../imagens/aula-05-02.png)

| Item | Multiprocessador | Multicomputador | Sistema Distribuído |
| --- | --- | --- | --- |
| Configuração do nó | CPU | CPU, RAM, interface de rede | Computador completo |
| Periféricos do nó | Tudo compartilhado | Compartilhados, talvez exceto o disco | Conjunto completo por nó |
| Localização | Mesmo rack | Mesma sala | Possivelmente espalhado pelo mundo |
| Comunicação entre nós | RAM compartilhada | Interconexão dedicada | Rede tradicional |
| Sistemas operacionais | Um, compartilhado | Múltiplos, mesmo | Possivelmente todos diferentes |
| Sistemas de arquivos | Um, compartilhado | Um, compartilhado | Cada nó tem seu próprio |
| Administração | Uma organização | Uma organização | Várias organizações |

---

## **Revisão de Hardware de Computador**

Um sistema operacional está intimamente ligado ao hardware do computador.

![](../imagens/aula-05-03.png)

---

### **Processadores (CPU)**

A CPU (Central Process Unit) é o "cérebro" do computador. Ela executa um ciclo básico de buscar, decodificar e executar instruções.

- **Registradores:** Espaços de memória internos da CPU para armazenar variáveis e resultados temporários, tornando o processo mais rápido.
    - **Contador de programa (Program Counter):** Contém o endereço da próxima instrução a ser buscada.
    - **Ponteiro de pilha (Stack Pointer):** Aponta para o topo da pilha na memória, que contém informações de rotinas chamadas. A pilha é uma estrutura de dados **LIFO (Last In, First Out)**.
    - **Palavra de estado do programa (PSW):** Contém bits de controle como o modo de execução (núcleo ou usuário).
- **Modos da CPU:**
    - **Modo núcleo (kernel):** Onde o SO é executado.
    - **Modo usuário:** Onde os programas de usuário são executados.
- **Pipelining:** Técnica que permite à CPU executar múltiplas instruções simultaneamente, melhorando o desempenho.
- **Multinúcleos (Multicore):** Chips com múltiplos processadores completos (núcleos), que proporcionam **paralelismo real**.

---

### **Memória**

A memória é o segundo componente mais importante, seguindo uma hierarquia de velocidade e custo.

- **Registradores:** Os mais rápidos e caros, dentro da CPU.
- **Cache (L1, L2, L3):** Memória de alta velocidade, integrada à CPU, que armazena dados frequentemente usados para acesso rápido.
- **Memória Principal (RAM):** Onde o SO e os aplicativos são armazenados para acesso rápido pela CPU. Existem diferentes tipos como DDR SDRAM, com diferentes velocidades e pinagens.
- **Memória não volátil (ROM/BIOS):** Memória que não perde seu conteúdo ao ser desligada. O BIOS é o firmware em ROM que inicia o hardware na inicialização do computador.
- **Discos:**
    - **HDD (Hard Disk Drive):** Armazenamento magnético, mecânico e mais lento que as memórias.
    - **SSD (Solid State Disk):** Baseado em memória flash, é mais rápido que os HDDs.

---

### **Dispositivos de Entrada e Saída (E/S)**

Os dispositivos de E/S, como teclado e monitor, interagem com o SO através de um **controlador** e um **driver de dispositivo**.

- Existem três formas de comunicação entre a CPU e os dispositivos de E/S: instrução especial, E/S mapeada em memória e Acesso Direto à Memória (DMA).

---

### **Barramentos**

Os barramentos são a forma como os componentes do computador se comunicam. Computadores modernos têm múltiplos barramentos, cada um com uma taxa de transferência e função diferentes, e o SO precisa gerenciar todos eles.

---

### **O Papel do Sistema Operacional**

O sistema computacional é composto por hardware e software. O SO é o software mais importante, pois gerencia os recursos do hardware.

- O SO atua como uma **interface** entre o hardware e o software de aplicação.
- A parte central do SO é chamada de **núcleo (kernel)**, que gerencia os recursos do sistema.
- A parte do SO com a qual os usuários interagem é chamada de **shell**. Pode ser uma interface de linha de comando (CLI) ou uma interface gráfica (GUI).

---

### **Camadas de Abstração de um Sistema Computacional**

Quanto mais abaixo na hierarquia, maior a complexidade e menor o nível de abstração.

1. **Física (Physics):** A camada mais baixa, que lida com átomos, elétrons, campos elétricos e outras interações.
2. **Dispositivos (Devices):** Nível de componentes eletrônicos como transistores, que são a base dos microchips.
3. **Portas e Registradores (Gates/Registers):** Nível de lógica digital, onde os circuitos (portas lógicas) são compostos por transistores. Este nível é a base do hardware da máquina.
4. **Microarquitetura (microarchitecture):** A forma como um conjunto de instruções é implementado em um processador. Duas arquiteturas principais:
    - **CISC (Complex Instruction Set Computer):** Conjunto maior e mais complexo de instruções.
    - **RISC (Reduced Instruction Set Computer):** Conjunto menor e mais simples de instruções, que levam aproximadamente o mesmo tempo para serem executadas.
5. **Arquitetura do Conjunto de Instruções (ISA):** A interface entre o hardware e o software de baixo nível. Exemplos de arquiteturas RISC: MIPS, SPARC, DEC Alpha, PowerPC e ARM.
6. **Código de Máquina (Machine Code):** A linguagem de programação de baixo nível que controla diretamente a CPU. É específica para cada família de processadores.
7. **Linguagem de Montagem (Assembly Language):** Uma abstração do código de máquina, que usa códigos mnemônicos e nomes simbólicos para tornar a programação mais fácil.

---

---

[← Arquiteturas Computacionais, Memória e Processador](04-arquiteturas-computacionais-memoria-e-processador.md) | [📚 Sistemas Computacionais e Segurança](../README.md) | [Mecanismos de Segurança →](06-mecanismos-de-seguranca.md)
