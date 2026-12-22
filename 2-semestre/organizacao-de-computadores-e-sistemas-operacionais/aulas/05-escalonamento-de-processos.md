# Escalonamento de Processos

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 5 de 21  
> 📅 15/09/2023 · 👤 Cleber Silva  
> 📎 [Material da aula (PDF)](../materiais/aula-05-escalonamento-de-processos.pdf)

*imagens e exercícios estão no pdf.*

## Escalonamento de Processos

- Cada sistema operacional possui um critério para determinar qual a ordem na escolha dos processos para execução.
- A parte do S.O. a quem cabe tomar esta decisão é denominada escalonador (*scheduler*).
- O algoritmo utilizado em sua programação é chamado algoritmo de escalonamento.

---

### Objetivos

- Manter a CPU ocupada.
- Balancear a utilização do processador.
- Oferecer tempos de resposta razoáveis para usuários
interativos.
- Tratar todos os processos igualmente.
- Menor Overhead: Tempo de gerência (troca dos processos).
- Equilíbrio entre resposta e utilização.
- Garantia de prioridades
- Diminuir o Turnaround Time (TAT), que é o tempo total que um processo passa em execução no processador mais o tempo em que ele espera na fila, enquanto o processador está ocupado com outros processos.

---

- Para atender alguns desses objetivos, muitas vezes conflitantes, os sistemas operacionais devem levar em consideração alguns fatores, principalmente as características dos processos que serão escalonados.
- Alguns algoritmos atendem 1 ou 2 objetivos mas não atendem outro.

---

## Escalonamento Não-Preemptivo

- Nos primeiros sistemas multitarefa o escalonamento implementado era
do tipo não-preemptivo.
- Mas o que significa ser não-preemptivo?
- Simples: significa que neste tipo de algoritmo, não ocorre preempção!
- Nos primeiros sistemas multitarefa o escalonamento implementado era do tipo
não-preemptivo.
- Mas o que significa ser não-preemptivo?
- Simples: significa que neste tipo de algoritmo, não ocorre preempção!
- Mas vocês devem estar se perguntando: O que é preempção?
- Preempção é a capacidade do sistema operacional de intervir no fluxo de execução dos
processos.
- Portanto, um sistema operacional que utilize um algoritmo não-preemptivo, **não** terá a
capacidade de intervir no fluxo de execução de um processo.
- Sendo assim, nesse tipo de escalonamento, um processo que assume o controle da CPU,
mantém o controle até que:
- O processo termine
    - Desta forma o processo sinaliza para o S. O. que executou sua última instrução.
- O processo necessite de uma operação de I/O
    - Quando o processo sinaliza para o S. O. que precisa de uma operação de E/S.
- Note que nas duas situações citadas anteriormente partem do processo.
- Não é o sistema operacional que determina quando o processo precisa de I/O, ou quando
termina.
- O escalonamento não-preemptivo tem a vantagem da simplicidade, isto porque o sistema
operacional somente passa o controle da CPU para o processo.
- Por outro lado, o escalonamento não-preemptivo tem a desvantagem da falta de resposta
ao comportamento do sistema.
- O processo que tem o controle da CPU é servido amplamente e todos os demais têm de
esperar até que ele solicite I/O, ou termine.

---

## Algoritmos de Escalonamento Não-Preemptivo

### Escalonamento FIFO (*First In First Out*)

- Nesse escalonamento, o processo que chegar primeiro (*first in*) é o primeiro a ser
selecionado para execução (*first out*).
- Ou seja, é uma fila tradicional.
- Quando um processo é criado, o sistema o coloca no final da fila de prontos.
- Quando a CPU está disponível, o sistema passa o controle da CPU ao processo que está em
primeiro lugar na fila.
- Consequentemente toda a fila anda.
- Como qualquer outro algoritmo não-preemptivo, o processo detém o controle até terminar,
ou necessitar de I/O.
- Quando uma dessas situações ocorre (término ou solicitação de I/O), novamente o
sistema operacional passa a CPU para o primeiro processo da fila e assim sucessivamente.
- A principal vantagem dessa abordagem é a sua simplicidade.
- O S.O. faz o escalonamento apenas quando é absolutamente necessário.
- A maior desvantagem é a que ocorre em qualquer algoritmo não-preemptivo, pois o
sistema operacional não tem muito controle sobre o recurso CPU.

---

### Escalonamento SJF (*Shortest Job First*)

- A tradução dá bem uma ideia de como este algoritmo trabalha: **o menor processo (job) primeiro.**
- Mas muita atenção, não estamos falando “menor” em relação ao tamanho do executável,
nem mesmo em ocupação de memória, mas sim, em **tempo de execução**.
- Esse algoritmo de escalonamento associa cada processo ao seu tempo de execução,
organizando a fila de prontos por este critério.
- A fila é ordenada, portanto, do menor, para o maior processo.
- Dessa forma, quando o processador está livre, o processo em estado de pronto que
precisar de menos tempo de CPU para terminar seu processamento é selecionado para
execução.
- O escalonamento SJF favorece os processos que executam programas menores, além de
reduzir o tempo médio de espera em relação ao FIFO.
- O problema em relação a esse algoritmo é determinar, exatamente, quanto tempo de CPU
cada processo necessita para terminar seu processamento.

---

### Escalonamento Cooperativo

- Cooperação, segundo o dicionário Michaellis-Uol:
    1. Ato ou efeito de cooperar.
    2. Prestação de auxílio para um fim comum; colaboração, solidariedade.
- A ideia por trás do escalonamento cooperativo é que haja colaboração entre os processos.
- Colaboração em qual sentido?
- Primeiro vamos lembrar que como mencionado acima, estamos falando de um algoritmo de
escalonamento “**não-preemptivo**”.
- Ou seja, quem decide quando sai da CPU é o processo (por término, ou necessidade de I/O)
- Isso pode ocasionar sérios problemas na medida em que um programa pode não liberar a
CPU, monopolizando este recurso;
- Como no caso dos processos CPU-Bound, que são processos que necessitam muito de CPU;
- A “colaboração” neste algoritmo é no sentido de NÃO tomar para si a CPU em detrimento
de outros processos.
- No escalonamento cooperativo um processo que está em execução, pode voluntariamente
liberar a CPU.
- Desta forma, o S.O. insere ele novamente na fila de prontos.
- Ou seja, neste caso estará ocorrendo uma simulação de preempção, mas não uma preempção de fato.
- Um exemplo deste tipo de escalonamento pode ser encontrado no sistema Windows 3.x, sendo conhecido como multitarefa cooperativa.
- Neste sistema, os processos verificam uma fila de mensagens periodicamente, para determinar se existem outras aplicações que desejam utilizar a CPU.
- Se houvesse, liberavam a CPU.
- **Vantagens:** as principais vantagens são:
    - A simplicidade para ordenar a fila de prontos (ordem de chegada).
    - O fato de não monopolizar a CPU.
- **Desvantagem:**
    - A principal desvantagem é que depende da colaboração do processo, não tem garantia que o processo vá deixar a CPU, pois não depende do S.O.

---

## Escalonamento Preemptivo

- No escalonamento preemptivo, um processo não pode ficar no controle da CPU indefinidamente.
- O sistema operacional pode interromper um processo em execução para que outro processo utilize a CPU.
- Em geral, o sistema operacional pode tomar o controle da CPU de um processo em execução por várias razões, de acordo com a lógica do algoritmo de escalonamento
utilizado.
- Sendo assim, um processo que assume o controle da CPU, mantém o controle até que:
    - O processo termine.
    - O processo necessite de uma operação de I/O.
- Obs.: até aqui, igual ao não-preemptivo.
- **Por critério do S.O.**
    - O sistema operacional pode decidir tirar o processo em execução da CPU, seguindo um critério pré-estabelecido.
- Nesse caso, o sistema salva o contexto do processo interrompido para que ele possa retomar a execução do processo mais tarde, sem perda de informação.
- O processo é então inserido na **fila de prontos**;
- Quando o processo for novamente o primeiro da fila e ganhar a CPU, deverá retomar exatamente do ponto em que foi interrompido.
- O escalonamento preemptivo permite que o sistema possa intervir no fluxo de execução dos processos e gerenciar melhor o uso da CPU.
- O sistema operacional, pode por exemplo:
    - Dar atenção imediata a processos mais prioritários.
    - Proporcionar melhor tempo de resposta aos usuários.
    - Compartilhar o uso do processador de maneira mais uniforme entre os processos.
- Por outro lado, a troca de um processo por outro na CPU (mudança de contexto), gera
sobrecarga no sistema.
- Para isto não se tornar crítico, o sistema operacional deve estabelecer corretamente os
critérios de escalonamento.

![](../imagens/aula-05-01.png)

---

### Escalonamento por Múltiplas Filas

- Os processos são classificados em função do tipo de processamento realizado e a cada grupo criado, são aplicados mecanismos de escalonamento distintos.
- Cada fila possui uma prioridade associada, que só executa quando as prioridades maiores estão vazias.

![](../imagens/aula-05-02.png)

---

### Escalonamento de Sistemas de Tempo Real

- O fator tempo é crítico.
- Para cada processo é atribuída uma prioridade associada a sua importância
dentro do sistema.
- A prioridade é estática.
- Quanto maior a importância de uma tarefa, maior sua prioridade de
execução.

---

## Algoritmos de Escalonamento Preemptivo

### Escalonamento Round Robin

- Também denominado escalonamento Circular ou escalonamento por Revezamento.
- Inicialmente esse algoritmo é semelhante ao FIFO, pois usa a ordem de chegada para organizar a fila de prontos.
- Porém, quando um processo assume a CPU e passa para o estado de execução, existe um **tempo-limite** para sua utilização, ou seja, nesse algoritmo o critério do S.O. é o tempo.
- Esse tempo limite é também denominado ***quantum*** (nome mais usual), ou ainda ***time-slice***
(fatia-de-tempo).
- Quando o quantum expira, ou seja, quando esse tempo máximo é atingido, o sistema operacional retira o processo da CPU e o coloca no final da fila de prontos;
- Nesse caso o processo sofre uma preempção por tempo.
- O sistema operacional então, seleciona o primeiro processo da fila de prontos e assim que o processo assume a CPU, o tempo começa a contar novamente.
- Através do escalonamento por revezamento, nenhum processo poderá monopolizar a CPU,
sendo adequando para sistemas de tempo compartilhado, onde vários processos utilizam o
sistema concorrentemente.

---

### Escalonamento Round Robin - Quantum

- Quando o sistema operacional efetua uma intervenção, ele diminui o tempo para os processos, pois as rotinas do sistema operacional também utilizam a mesma CPU que os processos;
- Vejamos uma comparação com os últimos exercícios.
- Note que no Round Robin, o número de vezes que o S.O. assume o processador é muito maior (cada coluna tracejada), que o FIFO e o SJF;
- Enquanto no FIFO ou no SJF o S.O. somente assume no final do programa, no Round Robin,
além destes, assume cada vez que o quantum é atingido.
- Sendo assim, a escolha do valor do quantum é crítica.
- Ele é um parâmetro importante no escalonamento por revezamento e tem de ser escolhido
com cuidado, pois afeta diretamente o desempenho do sistema.
- Um quantum pequeno força o sistema operacional a interromper os processos mais frequentemente, gerando excessiva sobrecarga (overhead) do sistema operacional.
- Imagine o que aconteceria se no exercício anterior, ao invés de 2 ms o quantum fosse 1 ms?
- O número de vezes que o S.O. assumiria o processador seria o dobro de vezes!
- À medida que o valor do quantum aumenta, o número de escalonamentos diminui e o tempo
total que o sistema operacional utiliza a CPU também diminui.
- Portanto, os processos aplicativos usam mais o tempo da CPU.
- O resultado é que o usuário consegue realizar mais trabalho.
- Por outro lado, valores altos de quantum podem causar atrasos significativo para alguns usuários.
- Assim que um processo adquire o controle da CPU pode realizar muito trabalho, mas os outros
têm de esperar muito mais.
- Voltando ao exercício anterior: imagine o que aconteceria se ao invés de 2 ms o quantum fosse 7 ms?
- O algoritmo ficaria igual ao FIFO.…
- Em um sistema interativo, onde os usuários esperam respostas rápidas, isso é inaceitável.
- O melhor quantum está mais ou menos no ponto médio.
- Seu valor é difícil de calcular, porque ele depende muito do número de usuário no sistema, do tempo que o sistema gasta para escalonamento e da natureza dos processos em execução.

---

### Escalonamento por Prioridade

- O escalonamento Round Robin assume de forma implícita que todos os processos são igualmente importantes, uma vez que oferece o mesmo tempo de CPU a cada um deles.
- Esquecendo um pouco de sistemas operacionais…
- Imagine um hospital: se chegarem dois pacientes, primeiro um com uma luxação no pé e outro enfartando, o médico deve dedicar mais atenção a quem?
- Voltando para sistemas operacionais.…
- A necessidade de se considerar alguns fatores para a escolha do próximo processo que vai para a CPU é denominada escalonamento por prioridade.
- Desta forma, processos mais importantes precisam ter prioridade sobre processos que podem esperar um pouco mais para executar.
- A ideia básica é muito simples: cada processo é associado a uma prioridade de acordo com a sua importância.
- A fila de prontos é organizada pelo valor da prioridade, em ordem decrescente: da maior para a menor prioridade;
- Desta forma, o processo pronto com maior prioridade é aquele que vai rodar primeiro.
- Toda vez que um processo for para a fila de prontos com prioridade superior ao do processo em execução, ocorrerá **preempção por prioridade**:
    - O Processo em execução voltará à fila de prontos (de acordo com sua prioridade).
    - O Processo com prioridade superior assumirá o processador.
- **Prioridade Estática**
    - Não se altera durante um processamento.
    - Da forma que o processo é iniciado, sua prioridade será mantida até o término do mesmo.
- **Prioridade Dinâmica**
    - Neste caso a prioridade é alterada de acordo com a execução dos processos, desta
    forma, a prioridade pode ser automaticamente alterada.
    - Uma forma desta implementação se dá quando a prioridade de um processo é automaticamente incrementada a cada vez que o processo sai da situação de bloqueado para pronto.
    - Uma possível implementação desta solução é para processos I/O-Bound que perdem a CPU
    constantemente.
    - Assim podem ser compensados ganhando uma prioridade de execução maior.

---

---

[← Estrutura e Funcionamento do Computador](04-estrutura-e-funcionamento-do-computador.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Interrupções →](06-interrupcoes.md)
