# Estrutura e Funcionamento do Computador

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 4 de 21  
> 📅 14/09/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-04-estrutura-e-funcionamento-do-computador.pdf)

## Estrutura do Computador

- Computador.
    - CPU (*Central Processing Unit*).
    - Sistema de Armazenamento (Memórias).
    - Sistema de E/S.
    - Barramentos.

![](../imagens/aula-04-01.png)

- CPU.
    - ULA — Unidade Lógica e Aritmética.
    - Registradores.
        - Unidade de armazenamento mais básica.
    - Unidade de Controle.
        - Controla a perfeita execução das sequências de instruções (programas), garantindo o sincronismo (tempo) e a ordenação correta de cada passo; bem como, interpretando e gerando os sinais de controle externos à CPU.
- Sistemas de Armazenamento (Memórias).
    - Memória Principal (”RAM”).
        - Programas em execução e seus dados.
    - Memória Secundária.
        - Armazenamento permanente de dados e programas.
            - Exemplo: HD, memória flash, etc.
- Sistema de Entrada e Saída (E/S).
    - Módulo de E/S.
        - Controle dos periféricos.
    - Periféricos.
        - Comunicação com o usuário.
        - Comunicação com outros computadores.
        - Armazenamento de dados.
        - Interação com o ambiente.
- Barramento (Bus).
    - Meios de comunicação compartilhados entre os diversos componentes de um computador.
    - Especificação lógica, elétrica e mecânica.
    - Ex: USB (*Universal Serial Bus*).

---

## Barramentos

- O que é comunicado nos barramentos?
    - Dados.
    - Endereço.
    - Controle.
        - Leitura / Escrita.
        - Clock.
        - Reset.
        - Interrupção.
- Largura do Barramento (quantidade de vias).
    - Endereços:
        - 16 bits → $2^{16}$ = 65536 = 64k posições (endereços).
        - 32 bits → $2^{32}$ = ?
    - Dados:
        - Cada posição armazena 8 bits = 1 byte (B).
- Capacidade (limite) da Memória do Computador:
    - Quantidade de posições X Tamanho da posição.
    - 64k posições X 1 byte = 64kB (kilobytes) de memória RAM.

---

## Clock

- Clock (relógio).

![](../imagens/aula-04-02.png)

- Frequência ($f$) = ciclos por segundo (Hz).
    - 1 Hertz = 1 ciclo por segundo.
- Período ($T$) = tempo de um ciclo (s).
    - $f = \frac{1}{T}$
- Exemplo para f = 2,0 GHz.
    - $T = \frac{1}{f}$ → T = 0,5 ns = 0,5 x $10^{-9}$s = 0,0000000005s

---

## Estrutura da CPU

![](../imagens/aula-04-03.png)

- Unidade de Controle.
    - Controla a perfeita execução das sequências de instruções (programas), garantindo o sincronismo (tempo) e a ordenação correta de cada passo; bem como, interpretando e gerando os sinais de controle externos à CPU.
- ULA - Unidade Lógica e Aritmética.
    - Com este nome somente em CPUs bastante simples.
    - Unidades Funcionais.
        - Inteiros, ponto flutuante (FPU), vetores, carga e armazenamento, criptografia, etc.
- São 3 pares básicos de registradores.
    - O 3º par precisa de mais um agregado.
- Registradores para controle da execução do programa.
    - Contador de Programa - *Program Counter* (PC) ou *Instruction Pointer* (IP).
        - Armazena o endereço da próxima instrução.
    - Registrador de Instrução - *Instruction Register* (IR).
        - Armazena a instrução em execução.
- Registradores para comunicação com a memória.
    - MAR (*Memory Address Register*) / Latch de Endereços.
        - Fornece o endereço a ser acessado na memória.
    - MBR (*Memory Buffer Register*) / Latch de Dados.
        - Dado lido ou dado a ser escrito.
- Registradores para execução das instruções (processamento dos dados).
    - Acumulador (AC).
    - Registrador Temporário / Auxiliar.
        - Normalmente são vários!
    - PSW (*Program Status Word*) / Registrador de Status.
        - Contém as Flags (indicadores binários) referentes ao que aconteceu na ULA, tais como overflow, carry, zero, etc.

![](../imagens/aula-04-04.png)

---

## Funcionamento do Computador

- Computador executa instruções.
    - Um programa é uma sequência de instruções.
- Instrução.
    - Código de operação (*op code*).
        - O que deve ser feito com os…
    - Operando (dados).
        - Dados podem ser números, caracteres, endereços ou bits.

![](../imagens/aula-04-05.png)

*Atenção! Estamos falando de instruções de máquina. Instruções de baixo nível, muito elementares.*

- Ciclo de Instrução.
    - “Algoritmo de funcionamento do computador”.
        - Obter a instrução.
        - Executá-la.
        - Repetir, repetir, repetir, repetir…

---

## Ciclo de Instrução

![](../imagens/aula-04-06.png)

![](../imagens/aula-04-07.png)

![](../imagens/aula-04-08.png)

![](../imagens/aula-04-09.png)

![](../imagens/aula-04-10.png)

![](../imagens/aula-04-11.png)

---

## O computador funcionando

- Quando o computador é ligado ele passa a executar o ciclo de instrução.
- Vejamos a execução de uma simples instrução aritmética.
    - Os conteúdos dos registradores e da memória estão escritos em hexadecimal para facilitar a leitura.
    - Ao iniciar, os registradores e os conteúdos da memória são “zerados”, ou seja, recebem um valor padrão.
        - Mas o computador do exemplo já está com um programa carregado e em execução.

![](../imagens/aula-04-12.png)

![](../imagens/aula-04-13.png)

![](../imagens/aula-04-14.png)

![](../imagens/aula-04-15.png)

![](../imagens/aula-04-16.png)

![](../imagens/aula-04-17.png)

![](../imagens/aula-04-18.png)

![](../imagens/aula-04-19.png)

![](../imagens/aula-04-20.png)

![](../imagens/aula-04-21.png)

![](../imagens/aula-04-22.png)

![](../imagens/aula-04-23.png)

![](../imagens/aula-04-24.png)

![](../imagens/aula-04-25.png)

---

---

[← Conceitos Fundamentais de SO](03-conceitos-fundamentais-de-so.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Escalonamento de Processos →](05-escalonamento-de-processos.md)
