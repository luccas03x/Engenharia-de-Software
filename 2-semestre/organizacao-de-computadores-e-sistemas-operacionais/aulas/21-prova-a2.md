# Prova A2

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 21 de 21  
> 📅 12/12/2023 · 👤 Carlos Noriega

**Exercício 1 —** Podemos definir um computador digital como um dispositivo que tem a função de processar instruções binárias (0 e 1) com o intuito de obter, na saída, dados como resultado. É formado principalemente por: uma Unidade Central de Processamento, uma memória principal, dispositivos de entrada e saída (E/S) e barramentos para comunicação interna entre os componentes. Processar instruções, armazenar e realizar as transferências de dados são algumas das funções de um computador digital.

Com relação às funções e operações de um computador, é correto afirmar que:

***d)** a memória de instruções é acessada pela unidade de controle por meio de um barramento de comunicação individual, proposto no modelo de Von Neumann.*

---

**Exercício 2 —** As memórias em sistema computacional são componentes eletrônicos que auxiliam no trabalho geral de um computador, armazenando informações temporárias ou permanentes, as quais serão utilizadas durante a execução das inúmeras tarefas realizadas pelo processador desse sistema. Existem diferentes tipos de memórias em um sistema computacional que podem se diferenciar de acordo com a capacidade de armazenamento, a volatilidade e o seu custo de fabricação.

Considerando o que está apontado acima, com relação às memórias de um sistema computacional, é correto afirmar que:

***d)** as memórias externas geralmente dependem da largura dos barramentos de dados e são expressas em termos de bytes (ou oito bits).*

---

**Exercício 3 —** Leia o trecho a seguir:

> “Um sistema computacional pode ser dividido em quatro componentes: o hardware, o sistema operacional, os programas aplicativos e o usuário. O hardware — a unidade central de processamento (CPU), a memória e os dispositivos de entrada/saída(E/S) — fornece os recursos básicos de computação para sistema. Os programas aplicativos, como processadores de texto, planilhas, compiladores e navegadores da web, definem as maneiras pelas quais esses recursos são usados para resolver problemas de computação dos usuários. O sistema operacional, por sua vez, controla o hardware e coordena seu uso entre os vários programas aplicativos para os usuários.”
> 

Considerando as informações do texto e com relação ao sistema operacional de um computador, é correto afirmar que:

***d)** os programas aplicativos foram desenvolvidos para solucionar os problemas da computação do dia a dia, com o intuito também de permitir a execução de outros programas e facilitar o entendimento do usuário final.*

---

**Exercício 4 —** Leia o trecho a seguir:

> “Para manter um pipeline cheio, o paralelismo entre as instruções precisa ser explorado encontrando-se sequências de instruções não relacionadas que possam ser sobrepostas no pipeline. Para evitar stall do pipeline, uma instrução dependente precisa ser separada da instrução de origem por uma distância em ciclos de clock igual à latência do pipeline desta instrução de origem.”
> 

Considerando as informações do texto e os ciclos de um processador, que podem variar de instrução para instrução, é correto afirmar que:

***c)** o conceito de temporização das operações do processador é sincronizado pelo clock, um sinal de alta frequência que mede o número de ciclos de um processador realiza por segundo.*

---

**Exercício 5 —** Leia o trecho a seguir:

> ”O formato de uma instrução é uma forma de representação de uma instrução, composta de campos de números binários. Para distinguir do assembly, chamamos a versão numérica das instruções de linguagem de máquina, e a sequência dessas instruções é o código da máquina. A linguagem de máquina é a representação binário utilizada para a comunicação dentro de um sistema computacional.”
> 

Com base no excerto apresentado, avalie as informações a seguir:

I. As declarações do código-fonte de um programa escrito em assembly (linguagem de montagem) podem ser do tipo: comentários, instruções e diretivas de assembler.

II. As diretivas do assembler e as instruções em assembly podem incluir operadores que têm a função de dar informações adicionais sobre a disponibilidade da memória.

III. As instruções em assembly são linhas de comandos simplificadas que indicam as ações que devem ser executadas na memória do sistema.

É correto o que se afirma em:

***a)** II e III, apenas.*

---

**Exercício 6 —** Na etapa de busca dentro do ciclo de instrução, ocorre o maior fluxo de dados dentro do processador, momento em que a instrução é lida na memória e que o contador PC (Contador de Programa) tem o endereço da próxima instrução que será buscada. O endereço é, então, movido para o MAR (Registrador de Memória) e enviado para o Barramento de Endereço.

Considerando o que está apontado anteriormente e a transferência de informações dentro das interconexões e barramentos de um clico de instruções, é correto afirmar que:

***e)** na comunicação de interferência, após os dados serem enviados para o barramento de endereços, a Unidade de Controle (UC) solicita uma leitura na posição de memória, e o resultado obtido é colocado no Barramento.*

---

**Exercício 7 —** Leia o trecho a seguir:

> “O gerenciamento de memória é a funcionalidade de um sistema operacional que manipula ou gerencia a memória principal e move os processos de um lado para outro, entre a memória principal e o disco durante a execução. O gerenciamento de memória monitora toda e qualquer localização de memória, independentemente de ela estar alocado a algum processo ou estar livre. Ele verifica quanta memória deve ser alocada para processos. Decide qual processo terá memória a que horas. Ele rastreia sempre que alguma memória é liberada ou não alocada e, correspondentemente, atualiza o status.”
> 

Considerando o texto apresentado, avalie as informações a seguir:

I. As memórias em computadores são divididas em quatro níveis: memória secundária, memória principal, memória cache e registradores.

II. A memória secundária tem a função de armazenar os dados e as instruções que serão usadas pelo processador.

III. A memória secundária tem a característica de armazenar uma grande quantidade de informação, mas tem um tempo de acesso menor.

IV. A memória principal é supervisionada e controlada pela memória cache, sob a supervisão do sistema operacional.

É correto o que se afirma em:

***c)** I e II, apenas.*

---

**Exercício 8 —** Leia o trecho a seguir:

> “De forma geral, podemos considerar uma camada de aplicações que fazem a comunicação bidirecional com o sistema operacional ou kernel. Já o sistema operacional, ao realizar essa comunicação com as aplicações, atende às necessidades de controlar e executar operações nas camadas de hardware. Logo, o sistema operacional realiza a comunicação com a memória, alocando e desalocando espaços para que as aplicações possam inserir ou remover informações.”
> 

Considerando o texto apresentado, avalie as afirmações a seguir:

I. A comunicação entre o SO e o usuário pode ocorrer por meio de duas interfaces, conhecidas como Graphic User Interface (GUI) e Command Line Interface (CLI).

II. O SO, além de fazer essa interface entre o usuário, as aplicações de um computador, é também é um gerenciador de recursos da máquina.

III. A thread é o nome atribuído a cada execução de programa ou aplicação realizada por um processador e gerenciada pelo Sistema Operacional.

IV. A thread entregue ao núcleo de um processador, durante a execução de um programa, é escolhida por divisão pelo SO para execução.

É correto o que se afirma em:

***d)** I, II e IV apenas.*

---

**Exercício 9 —** Leia o trecho a seguir:

> “O design para alto desempenho requer considerar as restrições de hierarquia de memória, ou seja, o tamanho e os recursos de cada componente. Cada um dos vários componentes pode ser visto como parte de uma hierarquia de memória (m1, m2, …, mn) em que cada membro mi é tipicamente menor e mais rápiudo que o próximo maior membro mi + 1 de hierarquia. Para limitar a espera dos níveis mais altos, um nível mais baixo responderá preenchendo um buffer e, em seguida, sinalizando para ativar a transferência.
> 

Existem quatro níveis principais de armazenamento.

- Interno - registradores e cache do processador.
- Principal - a RAM do sistema e as placas controladoras.
- Armazenamento em massa on-line - armazenamento secundário.
- Armazenamento off-line - armazenamento terciário e off-line”

Considerando as informações do texto, com relação ao gerenciamento de memória e seus níveis, especialmente os registradores, é correto afirmar que:

***b)** o registrador acumulador (Acc) leva vantagem em comparação às memórias devido à versatilidade e rapidez na movimentação dos bits.*

---

**Exercício 10 —** Leia o trecho a seguir:

> “Os registradores de uso geral de 32 bits do processador são armazenados em uma estrutura chamada banco de registradores. Um banco de registradores é uma coleção de registradores em que qualquer registrador pode ser lido ou escrito especificando o número do registrador no banco. O banco de registradores contém o estado dos registradores do computador. Além disso, precisaremos que uma ALU opere nos valores lidos nos registradores.”
> 

Considerando que uma ULA é constituída por uma unidade de controle e por registradores internos, é correto afirmar que:

***a)** os registradores internos da ULA são porções de memórias com capacidade de armazenamento bem reduzido e limitado.*

---

---

[← Arquitetura RISC CISC](20-arquitetura-risc-cisc.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md)
