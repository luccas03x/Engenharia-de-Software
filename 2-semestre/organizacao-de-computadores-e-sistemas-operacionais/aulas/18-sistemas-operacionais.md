# Sistemas Operacionais

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 18 de 21  
> 📅 09/11/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-18-sistemas-operacionais.pdf)

## Histórico dos Sistemas Operacionais

- 1º computador: Máquina analítica de Charles Babbage (1792-1871).
- Primeira Geração (1945-1955): Válvulas e painéis.
- Segunda Geração (1956-1965): Transistores e Sistemas Batch.
- Terceira Geração (1966-1980): Circuitos Integrados e Multiprogramação.
- Quarta Geração (1981-1990): Computadores Pessoais.
- Quinta Geração (1991- 20??): Atualidade; Sistemas Móveis.

---

## Introdução

- Um sistema computacional moderno é composto por um ou mais processadores, memória principal, dispositivos de entrada e saída, periféricos.
- Manter o **funcionamento eficiente** destes componentes, **coordenar suas tarefas e oferecer
uma interface com o hardware** é tarefa do sistema operacional.
- **Sistemas operacionais** são programas que **controlam** e **gerenciam** todos os recursos do computador. São gerenciadores de recursos responsáveis pela gerência do processador, da memória, dos arquivos, dos dispositivos de entrada e saída e dos mecanismos de acesso aos dados.
- O sistema operacional é um programa que **atua como intermediário entre o usuário e o hardware** de um computador.
- O propósito de um sistema operacional é oferecer um ambiente para que os usuários possam executar programas. O principal objetivo de um sistema operacional é, portanto, **permitir o uso do hardware de forma eficiente**.

---

## Visão de um Sistema Operacional

![](../imagens/aula-18-01.png)

---

## Conceito em camadas

![](../imagens/aula-18-02.png)

---

## O seu computador

![](../imagens/aula-18-03.png)

---

## Introdução

Sempre que o usuário necessita realizar alguma operação sobre qualquer componente do sistema computacional ele recorre ao sistema operacional.

**Transparência:** o usuário não precisa conhecer os detalhes associados a cada componente do hardware.

![](../imagens/aula-18-04.png)

O sistema operacional é o **elemento central do mecanismo que faz o computador funcionar**. Ele
intermedia as solicitações dos usuários e dos programas; gerencia e orienta o hardware do computador. Lê e grava dados de e para unidades de disco.

---

## Serviços oferecidos pelo sistema operacional

Há um conjunto básico de serviços oferecidos por quase todos os sistemas operacionais:

1. meios para que um programa seja carregado em memória e executado.
2. sistema de arquivos, permitindo criar, ler, escrever e destruir arquivos.
3. interface de acesso aos periféricos (impressoras, fitas, discos, etc).
4. mecanismos de monitoração de recursos, capazes de identificar possíveis gargalos no sistema.
5. meios para armazenar/manter o estado do sistema.
6. mecanismos de compartilhamento de hardware por usuários → necessidade de algum tipo de proteção.

---

## Monoprogramação e Multiprogramação

- Nos sistemas operacionais monoprogramados existe **um único programa de usuário em execução**. Exemplo: MS-DOS.
- Um sistema operacional multiprogramado (como o Windows, OS/2 e UNIX, etc) **suporta a execução de múltiplos programas de usuários**, em paralelo.
- O tempo do processador é distribuído entre os programas em execução. Cada programa executa por um certo tempo, ou até que solicite uma operação de entrada e saída, ou até que necessite esperar a ocorrência de algum outro evento.
- Nestes casos, o sistema operacional executa a rotina de tratamento referente ao pedido do processo e, após isso, um novo processo é selecionado e passa a ser executado.

---

## Alguns tipos de Sistemas Operacionais

Os sistemas operacionais podem ser classificados segundo diversos parâmetros e perspectivas, como **tamanho, velocidade, suporte a recursos específicos, acesso à rede**, etc.

A seguir são apresentados alguns tipos de sistemas operacionais usuais (muitos sistemas operacionais se encaixam bem em mais de uma das categorias apresentadas).

---

### Batch (de lote)

Os sistemas operacionais mais antigos trabalhavam “por lote”, ou seja, todos os programas a executar eram colocados em uma fila, com seus dados e demais informações para a execução. O processador recebia os programas e os processava sem interagir com os usuários, o que permitia um alto grau de utilização do sistema.

Atualmente, este conceito se aplica a **sistemas que processam tarefas sem interação direta com os usuários, como os sistemas de processamento de transações em bancos de dados**. Além disso, o termo “em lote” também é usado para designar um conjunto de comandos que deve ser executado em sequência, sem interferência do usuário. Exemplos desses sistemas incluem o OS/360 e VMS, entre outros.

![](../imagens/aula-18-05.png)

---

### De rede

Um sistema operacional de rede deve possuir suporte à operação em rede, ou seja, a **capacidade
de oferecer às aplicações locais recursos que estejam localizados em outros computadores da
rede, como arquivos e impressoras**. Ele também deve disponibilizar seus recursos locais aos demais computadores, de forma controlada. A maioria dos sistemas operacionais atuais oferece esse tipo de funcionalidade.

---

### Distribuído

Em um sistema operacional distribuído, **os recursos de cada máquina estão disponíveis globalmente, de forma transparente aos usuários**. Ao lançar uma aplicação, o usuário interage com sua janela, mas não sabe onde ela está executando ou armazenando seus arquivos: o sistema é quem decide, de forma transparente. Os sistemas operacionais distribuídos já existem há tempos (Amoeba e Clouds, por exemplo), mas ainda não são uma realidade de mercado.

---

### Multiusuário

Um sistema operacional multiusuário **deve suportar a identificação do “dono” de cada recurso dentro do sistema** (arquivos, processos, áreas de memória, conexões de rede) **e impor regras de controle de acesso para impedir o uso desses recursos por usuários não autorizados**. Essa funcionalidade é fundamental para a segurança dos sistemas operacionais de rede e distribuídos. Grande parte dos sistemas atuais são multiusuários.

---

### Desktop

Um sistema operacional “de mesa” **é voltado ao atendimento do usuário doméstico e corporativo
para a realização de atividades corriqueiras, como edição de textos e gráficos, navegação na Internet e reprodução de mídias simples**. Suas principais características são a interface gráfica, o
suporte à interatividade e a operação em rede. Exemplos de sistemas desktop são o Windows XP,
MacOS X e Linux.

---

### Servidor

Um sistema operacional servidor deve **permitir a gestão eficiente de grandes quantidades de recursos** (disco, memória, processadores), **impondo prioridades e limites sobre o uso dos recursos pelos usuários e seus aplicativos**. Normalmente um sistema operacional servidor também tem suporte a rede e multiusuário.

---

### Embarcado (Embedded)

Um sistema operacional é dito embarcado ou embutido quando **é construído para operar sobre um hardware com poucos recursos de processamento, armazenamento e energia**. Aplicações típicas desse tipo de sistema aparecem em telefones celulares, controladores industriais e automotivos, equipamentos eletrônicos de uso doméstico (leitores de DVD, TVs, fornos micro-ondas, centrais de alarme, etc.). Muitas vezes, um sistema operacional embutido se apresenta na forma de uma biblioteca a ser ligada ao programa da aplicação (que é fixa). Exemplos de sistemas operacionais embutidos são o _C/OS, Xylinx, LynxOS e VxWorks.

Utilizam Sistemas Operacionais Embarcados:

- Computadores de bordo automotivos
- Smartphones e PDAs
- Sistemas de controle de acesso biométrico
- Controle de temperatura de ar-condicionado
- Equipamentos de rede
- Equipamentos portáteis de medição
- Sistemas de monitoramento médico
- MP3 players
- Impressoras

---

### Tempo Real

Ao contrário da concepção usual, um sistema operacional de tempo real **não precisa ser necessariamente ultrarrápido; sua característica essencial é ter um comportamento temporal previsível** (ou seja, seu tempo de resposta deve ser conhecido no melhor e pior caso de operação).

A estrutura interna de um sistema operacional de tempo real deve ser construída de forma a **minimizar esperas e latências imprevisíveis**, como tempos de acesso a disco e sincronizações excessivas.

Existem duas classificações de sistemas de tempo real: ***soft real-time systems***, nos quais a perda de prazos implica na degradação do serviço prestado. Um exemplo seria o suporte à gravação de CDs ou à reprodução de músicas. Caso o sistema se atrase, pode ocorrer a perda da mídia em gravação ou falhas na música que está sendo tocada.

Nos ***hard real-time systems*** a perda de prazos pelo sistema pode perturbar o objeto controlado, com graves consequências humanas, econômicas ou ambientais. Exemplos desse tipo de sistema seriam o controle de funcionamento de uma turbina de avião a jato ou de uma caldeira industrial. Exemplos de sistemas de tempo real incluem o QNX, RT-Linux e VxWorks. Muitos sistemas embutidos têm características de tempo real, e vice-versa.

---

## Modo de execução do SO

**Modo usuário** → instruções associadas ao uso não privilegiado.

**Modo kernel** → instruções associadas ao uso privilegiado.

SO roda em **modo kernel**, supervisor ou núcleo para **proteger** o hardware da ação direta do usuário.

Os demais programas rodam em **modo usuário** e fazem chamadas ao kernel **para terem acesso aos dispositivos**.

---

## Arquiteturas de Sistemas Operacionais

- Sistemas monolíticos.
- Sistemas em camadas.
- Sistemas microkernel.

![](../imagens/aula-18-06.png)

---

### Arquitetura Monolítica

- Nesta abordagem o SO inteiro é executado **como um único programa no modo kernel**.
- A organização mais comum é aquela que **estrutura o sistema como um conjunto de rotinas** que podem interagir livremente umas com as outras.
- Pode ser comparada com **uma aplicação formada por vários procedimentos** que são compilados separadamente e depois linkados, **formando um grande e único programa executável.**
- Apresenta grande desempenho. Exemplo: Linux e FreeBSD.

![](../imagens/aula-18-07.png)

---

### Arquitetura do MS-DOS

Alguns sistemas operacionais comerciais não têm uma estrutura definida, e o MS-DOS é um deles. No MS-DOS as interfaces e níveis de funcionalidade não são bem separados nem estão unificados de forma monolítica.

![](../imagens/aula-18-08.png)

---

### Arquitetura em Camadas

O sistema é dividido em níveis sobrepostos. Cada nível oferece funções que só podem ser utilizadas pelas camadas mais externas.

![         Arquitetura do OpenVMS](../imagens/aula-18-09.png)

         Arquitetura do OpenVMS

- THE (Technische Hogeschool Eindhoven – 1968) – primeiro SO em camadas.
- MULTICS e OpenVMS foram os seguintes, projetando-as concêntricas.
- Atualmente a maioria adota 2 camadas (kernel – privilegiado e usuário – não privilegiado).
- Divide o sistema operacional em sistemas sobrepostos. **Cada módulo oferece um conjunto de funções que pode ser usado por outros módulos.**
- A **vantagem** da estruturação em camadas é **isolar o sistema operacional, facilitando sua alteração e depuração**, além de criar uma hierarquia de níveis de modos, protegendo as camadas mais internas.
- **Como as velocidades de execução dos diferentes processos que formam o sistema operacional são indeterminadas, existe a necessidade de mecanismos explícitos de sincronização, para estabelecer o perfeito funcionamento do sistema.**
- Uma camada somente solicita serviços da camada adjacente. Maior encapsulamento e modularidade.
    
    ![Sequências possíveis de funcionamento: 0-1-2-3 ou 3-2-1-0](../imagens/aula-18-10.png)
    
    Sequências possíveis de funcionamento: 0-1-2-3 ou 3-2-1-0
    

---

### Arquitetura de um UNIX tradicional

![](../imagens/aula-18-11.png)

![](../imagens/aula-18-12.png)

---

### Arquitetura Microkernel (cliente/servidor)

- Uma tendência dos sistemas operacionais é **tornar o núcleo menor e mais simples possível**
e para implementar esta ideia o sistema é **dividido em processos**.
- Desta forma, sempre que uma **aplicação deseja algum serviço** ela solicita ao processo
responsável, assim, a aplicação que solicita um serviço **é chamada de cliente e o processo que responde a solicitação é chamado de servidor.**
- É baseada no modelo cliente/servidor, na qual os **serviços do sistema são implementados por
servidores especializados.**
- No modelo cliente-servidor, **uma parte reduzida do sistema operacional (em especial aquela que manipula diretamente o hardware)** é colocada para trabalhar **no modo kernel** e o restante (os gerentes de recursos) **roda no modo usuário**.
- Um **Microkernel** (mínimo) é responsável pelo **tratamento das interrupções, pela gerência de
memória** nos seus aspectos mais básicos, e **pelas funções de mais baixo nível do escalonamento.**

![](../imagens/aula-18-13.png)

- Todos os serviços do sistema são implementados **por servidores especializados, em um nível lógico acima do Microkernel.**
- Os Clientes (programas de aplicação) solicitam os serviços ao SO **(Microkernel) que os encaminha aos servidores.**
- Os servidores executam um loop eterno, no qual **recebem a solicitação de um serviço, o executam, enviam o resultado ao Microkernel** e voltam a esperar a solicitação de um novo serviço.
- O Microkernel recebe do servidor o resultado e o transmite ao cliente, que de posse do
resultado do serviço pedido, volta a executar o código da aplicação.
- As vantagens da organização Microkernel são **a modularidade** e a **facilidade de se acrescentar novos serviços, que consiste na incorporação de um novo servidor.**

---

### Arquitetura Windows NT

![](../imagens/aula-18-14.png)

![](../imagens/aula-18-15.png)

             *O Kernel controla toda a troca de mensagens entre a aplicação e o respectivo servidor.*

---

---

[← Ponto Flutuante](17-ponto-flutuante.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Processos e Estruturas de Controle →](19-processos-e-estruturas-de-controle.md)
