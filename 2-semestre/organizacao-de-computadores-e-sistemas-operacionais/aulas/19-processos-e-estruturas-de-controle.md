# Processos e Estruturas de Controle

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 19 de 21  
> 📅 16/11/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-19-processos-e-estruturas-de-controle.pdf)

## Definição

Um processo pode ser definido como um programa que está sendo executado e todos os seus dados, código executável e valores dos registradores relacionados a sua execução.

---

## Processos e Recursos

- Alocação de recursos para diferentes processos.
- O S.O. gerencia recursos computacionais em benefício dos diversos processos que executam no sistema.
- A questão fundamental é: Quais informações o sistema operacional precisa manter para poder controlar os processos e gerenciar os recursos em benefícios deles?

---

## Tabelas de Controle do S.O.

O S.O. precisa manter informações sobre o estado corrente de cada processo e de cada recurso.

Estruturas de controle são construídas para cada entidade que o sistema operacional gerencia:

- Tabelas de Memória.
- Tabelas de E/S.
- Tabelas de Arquivos.
- Tabelas de Processos.

![](../imagens/aula-19-01.png)

---

### Estrutura geral das tabelas de controle do Sistema Operacional

- Estruturas de Controle de Processos
- Multiprogramação pressupõe a existência de vários processos disputando a CPU.

---

## Tipos de Processos

**Processo CPU Bound:**

- Uso intensivo de CPU.
- Realiza pouca operação de E/S.
- Pode monopolizar a CPU, dependendo do algoritmo de escalonamento.

**Processo I/O Bound:**

- Orientado a I/O.
- Devolve deliberadamente o controle da CPU.

**OBS:** Processos passam por fases onde são mais CPU bound e por outras em que são mais I/O bound.

---

## Escalonamento

- Do ponto de vista da gerência de CPU, **o escalonamento consiste na seleção do processo mais apropriado para execução num dado momento.**
- O Escalonador (”**Scheduler**”) consiste no módulo de S.O. responsável pelo controle do recurso “processador”. **Divide o tempo da CPU entre os processos do sistema**.

Pode haver três tipos básicos:

- Escalonador de curto prazo (short-term scheduler ou dispatcher).
- Escalonador de longo prazo (long-term scheduler ou job scheduler).
- Escalonador de médio prazo (medium-term scheduler ou swapper).

---

### Escalonamento de curto prazo

- Escalonador da CPU (CPU Scheduler).
- Seleciona qual processo deve ser executado a seguir (ready → running).
- É invocado **muito frequentemente** (ordem de milisegundos). Deve, portanto, ser **rápido**.

---

### Escalonador de longo prazo

- Escalonador de Jobs (Job Scheduler).
- Seleciona quais processos devem ser levados para a fila de prontos (new → ready).
- **Baixa frequência** de invocação (ordem de segundos ou minutos).
- Permite o controle da carga no sistema (controla o grau de multiprogramação).

---

### Escalonador de médio prazo

Utiliza a técnica de **swapping**.

- Swap out: a execução do processo é suspensa e o seu código e dados são temporariamente copiados para o disco.
- Swap in: o processo é copiado de volta do disco para a memória e sua execução é retomada do ponto onde parou.

Está intimamente ligado à **gerência de memória**.

---

## Troca de Contexto

- Contexto de um processo **são todas as informações necessárias para que o S.O. possa restaurar a execução do processo a partir do ponto interrompido.**
- Ocorre quando um novo processo é selecionado para execução (a CPU é chaveada para um novo processo).
- O tempo de troca de contexto é puro overhead (sobrecarga) e é dependente de suporte de hardware (ex: salvamento automático do PC).

**Ações na Troca de Contexto:**

- Salvar o contexto do processador, incluindo o PC e outros registradores.
- Alterar o BCP do processo que está no estado “em-execução” (running).
- Mover o BCP para a fila apropriada.
- Selecionar outro processo para execução.
- Alterar o BCP do processo selecionado.
- Alterar as tabelas de gerência de memória.
- Restaurar o contexto do processo selecionado.

---

![](../imagens/aula-19-02.png)

![](../imagens/aula-19-03.png)

![](../imagens/aula-19-04.png)

![](../imagens/aula-19-05.png)

![](../imagens/aula-19-06.png)

![](../imagens/aula-19-07.png)

---

---

[← Sistemas Operacionais](18-sistemas-operacionais.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Arquitetura RISC CISC →](20-arquitetura-risc-cisc.md)
