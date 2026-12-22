# Arquitetura RISC CISC

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 20 de 21  
> 📅 23/11/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-20-arquitetura-risc-cisc.pdf)

## Computador

- Uma máquina digital que pode resolver problemas executando um programa (software).

- **Software** é um conjunto de instruções que descrevem a maneira de realizar determinada tarefa.

- **Hardware** é responsável por reconhecer e executar o conjunto de instruções.

![](../imagens/aula-20-01.png)

- O computador só entende sinais elétricos (**dois valores!**).
- Ligado (*on*)/Desligado (*off*).
- Zeros e uns (números binários).
- As instruções para o computador são sequências de números binários (**linguagem de máquina!**).
- A linguagem de máquina está muito distante de uma linguagem natural (**linguagem humana!**).
- Programar em linguagem de máquina é **impraticável!**

---

### Instrução de um Computador

- Criar uma **organização estruturada de computadores** para facilitar a comunicação **homem-computador**.
- Criando uma hierarquia de abstrações de níveis mais alto baseados nos níveis mais baixos.
    - Um conjunto de subsistemas inter-relacionados, onde, cada qual, possui uma estrutura hierárquica, que contém em seu nível mais baixo subsistemas elementares.
    - Cada nível depende apenas de uma caracterização abstrata e simplificada do sistema de nível imediatamente inferior.
    - Abstraindo os conceitos de hardware.

---

### Sistema Hierárquico de um Computador

Linguagens de programação:

![](../imagens/aula-20-02.png)

---

## Níveis de Abstração

- As linguagens de programação podem ser classificadas em **6 níveis**.
    - Nível lógico digital (Nível 0).
    - Nível de microarquitetura (Nível 1).
    - Nível de conjunto de instruções (Nível 2).
    - Nível de sistema operacional (Nível 3).
    - Nível de montagem (Nível 4).
    - Nível de aplicação (Nível 5).
- Cada linguagem usa a sua linguagem antecessora como base, de modo que um computador que use essa técnica pode ser visto como um conjunto de camadas ou níveis.

---

### Nível 0: Nível Lógico Digital

- Nível mais **baixo da estrutura**.
- Os objetos de interesse são conhecidos como **portas lógicas**.
- Cada porta lógica possui 1 ou mais entradas digitais (aceitam 0 ou 1) e calculam funções lógicas simples sobre essas entradas:
- AND, OR, XOR…

---

### Nível 1: Nível de Microarquitetura

- Uma **memória local** (8 a 32 registradores) e uma **ULA** (Unidade Lógica e Aritmética) que realiza operações aritméticas muito simples.
- O caminho dos dados é formado pela conexão dos registradores com a ULA.
- As **operações são controladas por um micro programa** ou diretamente por hardware.
    - O micro programa é um interpretador para as instruções no **Nível 2**.
    - **Busca, decodifica e executa** as instruções, uma a uma, usando o caminho de dados para a realizações desta tarefa.

---

### Nível 2: Nível de Conjunto de Instruções

- Nível ISA (***Instruction Set Architecture***).
- Definida pelo fabricante e depende da arquitetura da máquina.
- O fabricante disponibiliza o **manual de referência da linguagem de máquina** ou o **princípios de operações do computador modelo XYZW**.
    - Os manuais descrevem como as instruções são executadas interpretativamente pelo micro programa ou como são executadas diretamente pelo hardware.
    - Essas informações são necessárias para os desenvolvedores de sistemas operacionais.

---

### Nível 3: Nível de Sistema Operacional

- Instruções da linguagem deste nível também **podem conter instruções do nível ISA**.
    - Suporta uma organização diferente de memória.
    - Suporta capacidade de rodar 2 ou mais programas simultaneamente.
    - Suporta sistemas de comandos ou de janelas (*windows*).
- Os programadores deste nível, e também dos níveis mais baixos, são conhecidos como programadores de sistema.
    - Os programadores dos níveis mais altos que este são chamados de programadores de aplicações.

---

### Nível 4: Nível de Montagem

- A **linguagem de montagem é uma forma simbólica** de representação das linguagens do nível mais baixo.
- Programas em linguagem de montagem são, inicialmente, traduzidos para as linguagens dos nível 1, 2 e 3 e depois interpretados pela máquina.
    - O programa que realiza essa tradução é chamado de montador.

---

### Nível 5: Nível de Aplicação

- Nesse nível as linguagens são conhecidas como linguagens de alto nível.
    - C.
    - Python.
    - Java.
- Os programas são geralmente traduzidos para o nível 3 e 4 por **compiladores**.
    - Alguns desses programas podem ser interpretados, como os programas em Java.

---

### Observações Importantes

- Os computadores são projetados como uma série de níveis, onde **cada nível é construído em cima de seus precursores**.
    - O **programador de um nível**, em geral, **não deve se preocupar com implementações de níveis inferiores**.
    - Do **ponto de vista do programador**, **não tem muita importância a maneira como uma instrução é realmente implementada**.
- Cada nível representa uma abstração distinta, com diferentes objetivos e operações.
    - A abstração **permite ignorar, abstrair, temporariamente detalhes irrelevantes**, de níveis mais baixos, **reduzindo uma questão complexa a algo muito mais fácil de ser entendido**.
- Atualmente é muito difícil separar o **hardware** do **software**.
    - Nos primeiros computadores essa fronteira era muito bem definida.
    - Hoje, **o hardware e o software são equivalentes logicamente**.
        - Qualquer operação realizada por software pode ser realizada diretamente por hardware.
        - Qualquer instrução executada por hardware pode ser simulada em software.
        - Uma implementação em software poderá em breve ter uma implementação em hardware (**o software hoje pode ser o hardware de amanhã e vice-versa**).

---

## Como o computador entende uma linguagem de programação

- A linguagem de programação deve ser traduzida para linguagem de máquina.
    - Usando um **compilador** (tradutor) ou um **interpretador**.
    - Pode ser utilizada uma **metodologia híbrida** que utilizada um compilador e um interpretador.

---

### Compilador

- O compilador é um programa (**software**) que **traduz um programa** escrito em uma linguagem de programação de alto nível (código fonte) em uma **linguagem de montagem (*assembly*)**.
    - Cada instrução da linguagem é substituída por um **conjunto de instruções equivalentes da linguagem de montagem.**
    - Todo o programa em linguagem de montagem é **carregado em memória e executado**.
    - O programa pode ser **traduzido uma única vez e executado várias vezes**.

---

### Interpretador

- O interpretador **traduz instrução por instrução de um programa** escrito em linguagem de programação em **linguagem de máquina e imediatamente executa a instrução**.
    - Cada instrução da linguagem de programação é substituída por um **conjunto de instruções equivalentes da linguagem de máquina**.
    - Cada instrução da linguagem de programação transformada para linguagem de máquina é **carregada na memória e executada**.
    - **Não é criado um programa em linguagem de máquina.**
    - **O programa deve ser novamente interpretado para ser executado.**

---

### Compilação X Interpretação

- Existem vários exemplos tanto de **linguagens compiladas** como de **linguagens interpretada**.
    - **A linguagem C** é um exemplo de linguagem compilada.
    - A linguagem Java é uma linguagem de programação que utiliza um **processo híbrido de tradução**.
        - **O compilador Java** traduz o código-fonte em um formato intermediário independente de máquina chamado ***bytecode***.
        - **O interpretador Java** específico da máquina (onde irá rodar o programa) traduz o ***bytecode*** para linguagem de máquina.

---

## Repertório de Instruções

- É a **última abstração** do Hardware vista pelo software.
- É a **interface entre o software e o hardware (arquitetura da máquina)**.

- **Provê a informação necessária** para que se escreve um código em linguagem de máquina (ou montagem) que executa corretamente na arquitetura.
    - Instruções.
    - Registradores.
    - Acesso a memória.
    - Entrada/Saída.

![](../imagens/aula-20-03.png)

---

### Evolução da Interface Hardware/Software

- **Até metade da década de 1960**, os computadores tinham ***ISAs*** com **quantidades reduzida de instruções** e **instruções simples**.
- **No final da década de 1960** surge ***ISAs*** com **grande número de instruções complexas**.
    - ***Complex Instruction Set Computador*** **(CISC)**.
    - Difícil implementação e existência de muitas instruções pouco usadas.
- **Começo da década de 1980** surge ***ISAs*** com instruções simples.
    - Voltam a ser comuns.
    - ***Reduced Instruction Set Computador* (RISC)**.

---

## Definição e tipos de arquitetura

A arquitetura também é definida pelo conjunto de instruções que o processador pode executar.

- **Computador com um Conjunto Reduzido de Instruções** (RISC).
- **Computador com um Conjunto Complexo de Instruções** (CISC).

---

### Processadores RISC e CISC

                    **Arquitetura RISC**

- Poucas instruções.
- Instruções executadas pelo hardware.
- Instruções com formatos fixo.
- Instruções utilizam poucos ciclos de máquina.
- Instruções com pouco modos de endereçamento.
- Arquitetura com muitos registradores.
- Arquitetura ***pipeling***.

                        **Arquitetura CISC**

- Muitas instruções.
- Instruções executadas por microcódigos.
- Instruções com diversos formatos.
- Instruções utilizam múltiplos ciclos.
- Instruções com diversos modos de endereçamento.
- Arquitetura com poucos registradores.
- Pouco uso da técnica de pipeling.

---

### Exemplos de Processadores RISC e CISC

                      **Arquitetura RISC**

- MIPS.
- SPARC.
- ARM.
- PowerPC.

![](../imagens/aula-20-04.png)

  ***Muito utilizado em sistemas embarcados.***

                     **Arquitetura CISC**

- Intel x86.
- Pentium.
- AMD x86.
- AMD Athlon.

![](../imagens/aula-20-05.png)

              ***Muito utilizados em PCs.***

---

### Arquitetura CISC

- Microprocessadores CISC (Complex Instruction Set Computador) são fáceis de programar e permitem um uso eficiente de memória.
- A pouco tempo atrás as máquinas eram programadas única e exclusivamente em linguagem Assembly (linguagem de máquina), e as memórias eram lentas e caras, o que justificou a filosofia CISC.
- Assim, projetos de microprocessadores clássicos, tais como o Intel 80x86 e o Motorola 68K series, seguiram a filosofia CISC.
- Mudanças recentes na tecnlogia de software e hardware forçou uma reavaliação em termos da arquitetura.
- Assim, muitos processadores CISC mais modernos têm implementado alguns princípios RISC (Reduced Instruction Set Computador), tornando-se arquiteturas híbridas mais convenientes.
- No fundo, a ideia CISC ganhou força devido ao fato de ela gerar a necessidade de compiladores de simples desenvolvimento, uma vez que muitas instruções de máquina são realizadas pelo próprio processador.

---

### Atributos do CISC

- Possui um formato de 2 operandos, onde as instruções têm uma fonte e um destino, permitindo:
    - Comandos de registrador-registrador, registrador-memória, e memória-registrador.
    - Múltiplos modos de endereçamento para acesso à memória.
    - Instruções de tamanho variável de acordo com o modo de endereçamento.
    - Instruções que requerem múltiplos ciclos de clock para executar.

---

### Características de Processadores CISC

- Possuem uma lógica de decodificação de instrução complexa, originada pela necessidade de suportar modos de endereçamento múltiplos.
- Possuem um número pequeno de registradores de propósito geral, devido ao fato de as instruções poderem operar diretamente na memória, além de uma quantidade limitada de espaço em chip não dedicada.
- Possuem muitos registradores de propósito específico tais como, apontadores de pilha, tratadores de interrupção, etc.
- Possuem um registrador “Condition code” alterado de acordo com efeitos causados por algumas instruções (menor do que, é igual a, a maior do que, e gravação de ocorrência de certas condições de erros).

---

### Desvantagens de CISC

- Como as novas gerações de uma família de processador geralmente envolve a geração antecessora, tanto o conjunto de instruções quanto o hardware do novo chip tornam-se mais complexos.
- Instruções diferentes levam quantidades diferentes de período de relógio para executar, o que pode tornar a máquina excessivamente lenta.
- Instruções muito especializadas não são usadas com a frequência suficiente a ponto de justificar sua existência — aproximadamente 20% das instruções disponíveis são usadas em programa típico.
- Instruções CISC típicas setam “condition codes”, o que demanda tempo de execução, além do fato de os programadores terem um esforço extra em lembrar de examiná-las.

![](../imagens/aula-20-06.png)

---

### Arquitetura RISC

- Microprocessadores RISC (Reduced Instruction Set Computer) são aqueles que utilizam um pequeno conjunto de instruções altamente otimizado.
- Os primeiros projetos RISC foram desenvolvidos nos anos 70 e 80 pelas universidades de Stanford e Berkeley, respectivamente.
- Algumas características RISC importantes são:
- Execução em um clico de clock. Esta característica é resultado da otimização de cada instrução, aliada a uma técnica chamada de ***Pipelining***.
- Pipelining é uma técnica que permite execução simultânea de partes, ou estágios, de instruções, tornando o processo mais eficiente.
- Grande número de registradores para evitar uma quantidade elevada de interações com a memória.

---

### Desvantagens da Arquitetura RISC

- É fato que máquinas RISC são mais baratas e mais rápidas do que as CISC, o que pode nos induzir a pensar que elas são as máquinas do futuro.
- Entretanto, o custo de um hardware mais simples é a necessidade de um software mais complexo. Isto é bom ou ruim?

---

---

[← Processos e Estruturas de Controle](19-processos-e-estruturas-de-controle.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Prova A2 →](21-prova-a2.md)
