# Conceitos Fundamentais de SO

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 3 de 21  
> 📅 01/09/2023 · 👤 Cleber Silva  
> 📎 [Material da aula (PPTX)](../materiais/aula-03-conceitos-fundamentais-de-so.pptx)

## Sistemas Operacionais

Por mais complexo que possa parecer, um sistema operacional é um conjunto de rotinas executado pelo processador, da mesma forma que nossos programas.

Sua principal função é controlar o funcionamento do computador, como um gerente dos vários recursos disponíveis do sistema.

O nome Sistema Operacional não é único para designar esse conjunto de programas.

Nomes como monitor, executivo, supervisor ou controlador possuem, normalmente, o mesmo significado.

Funções que um sistema operacional deve desempenhar.:

- Permitir que os programas armazenem e obtenham informação.
- Isolar os programas dos detalhes específicos de hardware.
- Controlar o fluxo de dados entre os componentes de um computador.
- Permitir que os programas sejam executados sem a interferência de outros programas.
- Permitir que os programas independentes cooperem periodicamente e compartilhem informações.
- Responder aos erros ou as solicitações dos usuários.

O sistema operacional, então, serve de interface entre o usuário e os recursos disponíveis no sistema, tornando esta comunicação transparente e permitindo ao usuário uma utilização mais eficiente e com menores chances de erros.

![](../imagens/aula-03-01.png)

Segundo Tanenbaum, pela perspectiva do usuário ou programador, existem dois modos distintos de conceituar um sistema operacional:

- **numa visão de cima para baixo (*top-down*)** — é uma abstração do hardware, fazendo o papel de intermediário entre os programas (software) e os componentes físicos do computador hardware
- **numa visão de baixo para cima (*bottom-up*) —** é um gerenciador de recursos, i.e., que controla as aplicações (processos) a executar, como, quando e com quais recursos (memória, disco, periféricos).

Podemos encarar o computador como uma máquina de níveis ou camadas. Inicialmente com dois níveis: o inferior (hardware) e o superior (software).

![](../imagens/aula-03-02.png)

Na realidade, um computador não possui apenas dois níveis e sim tantos quanto forem necessários para adequar-se às diversas aplicações dos usuários.

![](../imagens/aula-03-03.png)

---

### Linguagem de máquina

- A linguagem de máquina de um computador é a linguagem de programação que o processador realmente consegue entender.
- Totalmente codificada em formato binário.
- Executa direto na CPU.

---

### Hardware

- Conjunto de componentes interligados:
    - Processador, memória principal, discos, etc.
- Agrupados em 3 sistemas básicos:
    - Unidade Central de Processamento, Memória Principal e Dispositivos de Entrada e Saída.

![](../imagens/aula-03-04.png)

**Unidade Central de Processamento**

- Tem como principal função unificar todo o sistema, controlando as fun-ções realizadas pelos componentes computacionais.
- Também é responsável pela exe-cução de todos os programas do sistema.

![](../imagens/aula-03-05.png)

**Dispositivos de Entrada e Saída**

- São utilizados para permitir a comunicação entre o computador e o mundo exterior.
- Os dispositivos de E/S podem ser divididos em duas categorias: dispositivos que são utilizados como memória secundária e dispositivos que servem para a interface homem-máquina.

![](../imagens/aula-03-06.png)

---

### Processos

- Um processo é basicamente um programa de execução.
- Associado com cada processo está seu espaço de endereçamento, uma lista de locais da memória a partir de um mínimo (normalmente 0) até um máximo, que o processo pode ler e gravar.
- O espaço de endereçamento contém o programa executável, os dados do programa.
- Também associado com cada programa está um conjunto de registradores.
- Em alguns sistemas processos são chamados de tarefas (*tasks*).
- A maneira mais fácil de obter uma noção de processos, é pensar nos sistemas de tempos compartilhados.
- Periodicamente o S.O. decide parar de executar um processo e começar a executar outro.
- Quando um processo é suspenso temporariamente, mais tarde ele deve ser reiniciado exatamente no mesmo estado em que estava quando foi suspenso.
- Dessa forma, todas as informações do programa deve ser armazenadas em algum lugar seguro durante a suspensão.
- Todos softwares executados no computador, frequentemente são organizados em um número de processos sequenciais, ou somente processos para simplificar.
- Um processo é um programa em execução, incluído os valores atuais da entrada do programa, registradores e variáveis.
- Um computador pode executar vários softwares ao mesmo tempo. Quando um computador possui apenas uma única CPU é realizado uma alternância de execução de processo. Chamamos essa alternância de **Multiprogramação**.
- A alternância é realizada tão rápida que parece que os processos estão sendo executados em paralelos, caracterizando um **pseudo-paralelismos**.

Um processo pode ser entendido como:

![](../imagens/aula-03-07.png)

- Cada usuário do sistema possui um **uid** (user identification).
- Cada processo possui um **uid** do usuário que a iniciou.
- **Pid** - id do processo. Cada processo tem um id.

![Referência: Sistemas Operacionais, Tanenbaum.](../imagens/aula-03-08.png)

Referência: Sistemas Operacionais, Tanenbaum.

---

### Contexto de Hardware

- Constitui-se do conteúdo de registradores.
- A troca de um processo por outro na CPU, pelo sistema operacional, é denominada **mudança de contexto**.
- Mudança de Contexto - salva o conteúdo dos registradores da CPU e carregá-los com os valores referente ao do processo que está ganhando a utilização do processador.

---

### Contexto de Software

Características do processo incluídas na execução de um programa, divididas em:

- **Identificação** - Principalmente número (PID) de identificação e identificação do processo ou usuário (UID) que o criou.
- **Quotas** - Limites de cada recurso do sistema que um processo pode alocar.
- **Privilégios** - o que o processo pode ou não fazer em relação ao sistema e aos outros processos.

---

### Espaço de endereçamento

- Área da memória do processo onde o programa será executado e para dados utilizados por ele.
- Deve ser protegido do espaço de endereçamento dos demais processos.

---

### PCB - Process Control Block / Blocos de Controle de Processo

![](../imagens/aula-03-09.png)

- O sistema operacional mantém uma lista de blocos de controle de processo (Process Control Block (PCB’s).
- Basicamente, há um PCB para cada processo.
- Quando um processo é iniciado o sistema operacional cria um PCB para ele e o mantém numa lista (Lista de PCB’s).
- Quando um processo termina, o sistema retira o PCB da lista.
- O conteúdo do PCB é tudo o que o sistema operacional precisa saber sobre o processo.
- Entre os campos típicos podemos citar:
    - **Número de identificação** — de processo (ID de processo ou PID)
    - **Estado do processo —** À medida que o processo passa pelas transições o sistema operacional atualiza o seu PCB.
    - **Tempo máximo de execução e o tempo acumulado de execução** — Enquanto um processo é executado, o sistema controla quanto tempo da CPU ele usa. Além disso, o tempo de execução acumulado não pode exceder o tempo máximo permitido.
    - **Recursos e limites atuais —** Esses incluem, por exemplo, número de páginas de impressão, quantidade de memória e quantidade de espaço em disco. À medida que o processo é executado, ele pode requerer mais memória ou mais espaço em disco, sendo que o sistema operacional controla o que é concedido a cada processo.
    - **Prioridade do processo** — O sistema pode escalonar um processo, ou proporcionar a ele o acesso aos recursos, com base na sua prioridade.
    - **Áreas de armazenamento —** Se um processo é interrompido temporariamente, o sistema tem que salvar os valores dos registradores. Posteriormente, o sistema pode restaurar esses valores e o processo pode retomar a execução no ponto exato em que parou. Ex: arquivos abertos, endereço da instrução que está sendo executada, valores correntes dos dados dos programas.

---

### Estados do Processo

![](../imagens/aula-03-10.png)

- Um processo em um sistema multitarefa, não é executado todo o tempo pelo processador, durante sua existência, ele passa por uma série de estados.
- Basicamente, existem três estados em que um processo pode se encontrar no sistema:
    - Pronto.
    - Executando.
    - Bloqueado.

- **Pronto (*ready*):**
    - Executável; temporariamente parado enquanto outro processo executa. Normalmente existem vários processos no sistema no estado de pronto.
    - Obs.: Aqui não estamos utilizando o termo “pronto” no sentido de finalizado, mas sim de apto, preparado ou ainda capacitado.
    - Exemplo: Um lutador pode dizer que está pronto para o combate, um aluno pode dizer que está pronto para a prova.

- **Executando (*executing, running*):**
    - Um processo encontra-se em estado de execução quando está sendo processado pela CPU.
    - Os processos se revezam na utilização da CPU seguindo uma política estabelecida pelo sistema operacional.

- **Bloqueado (*blocked, wait*):**
    - Não executável até que um evento externo aconteça (Ex: término de operação de I/O).
    - O processo está bloqueado porque precisa que este evento aconteça.
    - Enquanto aguarda o término do evento, não adianta ele ficar na CPU, estando assim bloqueado.
    - Exemplo: Imagine que você fez um programa que vai solicitar um valor e após a digitação deste valor, seu programa deve efetuar um cálculo e exibir o resultado.
    - Enquanto o usuário não digitar este valor, seu programa não pode continuar, não é mesmo?
    - Ou seja, enquanto isto (a digitação) não ocorrer, seu programa estará bloqueado, não porque o S.O. assim determinou, mas porque ele precisa desta digitação para prosseguir.

- Considerando-se o caso de uma única CPU (para facilidade de entendimento), somente um processo pode estar executando enquanto vários processos podem estar prontos ou bloqueados.
- Portanto, deve haver uma fila para conter os processos prontos e outra para conter os processos bloqueados.
- A fila de processos prontos é mantida ordenada pelo algoritmo de escalonamento, vamos assumir para exemplo que seja uma fila de chegada, de modo que o processo a receber a CPU, seja o primeiro da fila.
- A fila de processos bloqueados é mantida desordenada tendo em vista que a ordem em que os eventos ocorrem não é previsível.
- Quando um programa é disparado, um processo é criado e então inserido no final da fila de prontos.
- O processo aos poucos vão chegando ao início da mesma.
- Quando o processo torna-se o primeiro da fila e a CPU torna-se disponível, o processo recebe a CPU para execução.
- Este procedimento é chamado transição de estado (do estado pronto para o estado executando)
- Se um processo que está executando requisita uma operação de entrada/saída (ex: leitura de disco, leitura de teclado) ele voluntariamente libera a CPU entregando o controle para o S.O.
- Este por sua vez insere o processo atual na fila de bloqueados e entrega o CPU par a o próximo processo da fila de prontos.
- Quando o término da operação de leitura ocorrer (por exemplo), o S.O. é sinalizado e o processo retirado da fila de bloqueados e inserido no final da fila de prontos.

---

---

[← Introdução](02-introducao.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Estrutura e Funcionamento do Computador →](04-estrutura-e-funcionamento-do-computador.md)
