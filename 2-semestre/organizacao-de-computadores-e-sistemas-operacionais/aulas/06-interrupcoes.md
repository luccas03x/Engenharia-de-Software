# Interrupções

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 6 de 21  
> 📅 21/09/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-06-interrupcoes.pdf)

## O que são interrupções?

- Mecanismo utilizado para interromper a sequência de instruções (programa) em execução.
- Executa outro programa para atender à interrupção.
- Retoma a sequência original.

---

## Tipos de Interrupções

Melhoram o desempenho do sistema:

- Temporização.
    - Usado na multitarefa e sempre que for necessário contar tempo.
- E/S.
    - Dó módulo de E/S.

Evitam o “pior” (travamento total e *rebooting*):

- Falha de software **(exceção)**.
    - Estouro, divisão por zero, etc.
- Falha de hardware.
    - Erro de paridade de memória, etc.

---

## Verificação das Interrupções

- A interrupção (INT) é indicada por um sinal no barramento de controle da CPU.
- A ocorrência de uma interrupção é verificada ao final da execução de cada instrução (no final do ciclo de instrução).
- Se não houver INT busca a próxima instrução normalmente.
- Mas se houver…

![](../imagens/aula-06-01.png)

---

## Tratamento das Interrupções

- Se ocorrer INT:
    - Suspende execução do programa atual.
    - Salva o contexto (dados dos registradores da CPU).
    - Define registrador PC para endereço inicial da Rotina de Tratamento de Interrupção (RTI).
    - Atende (trata) a Interrupção (executa RTI).
    - Restaura o contexto.
    - Continua o programa interrompido.
    - Ou restaura o contexto de outro programa, passando a executá-lo. Depois o contexto do programa interrompido originalmente pode ser restaurado e assim ele pode continuar.
- Rotina de Tratamento de Interrupção (RTI).
    - A Rotina de Tratamento de Interrupção (RTI) é uma das rotinas do núcleo (kernel) do Sistema Operacional.
    - Em inglês: *Interrupt Service Routine* (ISR).

![](../imagens/aula-06-02.png)

![](../imagens/aula-06-03.png)

---

## Múltiplas Interrupções

- Interrupções sequenciais.
    - Fila por ordem de chegada.
    - Em geral há níveis de prioridade para tratar a fila.

![](../imagens/aula-06-04.png)

- Interrupções aninhadas (nested).
    - Um INT **com maior prioridade** pode interromper uma RTI em execução (”interrompe a interrupção”).

![](../imagens/aula-06-05.png)

---

---

[← Escalonamento de Processos](05-escalonamento-de-processos.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Subprocessos e Threads →](07-subprocessos-e-threads.md)
