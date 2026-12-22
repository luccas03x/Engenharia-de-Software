# Subprocessos e Threads

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 7 de 21  
> 📅 22/09/2023 · 👤 Cleber Silva  
> 📎 [Material da aula (PDF)](../materiais/aula-07-subprocessos-e-threads.pdf)

## Subprocesso

- Um processo pode criar outros processos de maneira hierárquica.
- Quando um processo (processo pai) cria um outro, chamamos o processo criado de subprocesso ou processo filho.
- O subprocesso, por sua vez pode criar outros subprocessos.
- Como consequência dessa estrutura, caso um processo deixe de existir, os subprocessos subordinados são eliminados.

![](../imagens/aula-07-01.png)

- O uso do subprocessos no desenvolvimento de aplicações concorrentes demanda consumo de diversos recursos do sistema.
- Sempre que um novo processo é criado, o sistema deve alocar recursos para cada processo.

**Exemplo do Unix:**

- Um novo processo é criado pela chamada ao sistema *fork*.
- Implementação do *fork*:
    - Aloca memória para o processo filho.
    - Copia memória e registradores do pai para o filho.

---

## Threads

- O conceito de thread surgiu para diminuir o tempo gasto na criação/eliminação de processos.
- E também para economizar recursos do sistema como um todo.
- Um thread é uma entidade de execução dentro de um processo.
- O processo que conhecemos é um processo com uma única thread (***monothread***).
- Neste caso, existe apenas uma linha de execução no processo.

![                                   Monothread.](../imagens/aula-07-02.png)

                                   Monothread.

- Na realidade, é possível ter mais de uma linha de execução em um processo.
- Este tipo de processo é chamado processo com múltiplos threads, ou ***multithread***.

![                         Multithreads.](../imagens/aula-07-03.png)

                         Multithreads.

Segundo Machado:

> *“De forma simplificada um thread pode ser definido como uma sub-rotina de um programa que pode ser executada de forma assíncrona, ou seja, executada paralelamente ao programa chamador.”*
> 
- Thread (processo leve - *lightweight process*)
- Threads compartilham os recursos de um processo (espaço de endereçamento, arquivos abertos).
- Em um sistema multiprocessador, múltiplos threads são capazes de executar simultaneamente.
- Quando diversos threads estão envolvidos, cada um deles tem seu próprio contador de instruções e espaço de endereçamento.
- Esse tipo de organização é útil quando as tarefas realizadas pelos processos não tem relação uma com as outras.
- Mas e quando tem?

![](../imagens/aula-07-04.png)

---

### Vantagens

- É mais rápido criar um thread que um processo.
- É mais rápido eliminar um thread que um processo.
- É mais rápido alternar thread de um mesmo processo.
- Threads podem se comunicar facilmente, pois compartilham memória e arquivos.
- Em um ambiente multithread, os threads se alternam no uso do processador.
- Em um ambiente multithread com multiprocessamento, as tarefas podem ser executadas em paralelo.

![](../imagens/aula-07-05.png)

---

---

[← Interrupções](06-interrupcoes.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Hierarquia e Características de Memória →](08-hierarquia-e-caracteristicas-de-memoria.md)
