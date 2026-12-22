# Memória Principal

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 9 de 21  
> 📅 28/09/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-09-memoria-principal.pdf)

## Tipos de Memória de Semicondutor

- RAM — Random Access Memory.
- ROM — Read Only Memory.
- Flash.

O mais adequado seria:

- Memória de trabalho — leitura e escrita.
- Memória de armazenamento — principalmente leitura.

---

## Memória RAM

RAM — Random Access Memory:

- Nome incorreto, pois toda memória de semicondutor tem acesso aleatório.
- Leitura/escrita.
- Volátil.
- Armazenamento temporário.
- Estática ou dinâmica.

---

### Tipos de RAM

- SRAM — Estática (Static).
- DRAM — Dinâmica (Dynamic).

![](../imagens/aula-09-01.png)

---

### RAM Dinâmica (DRAM)

- Bits armazenados como carga em capacitores.
- As cargas vazam.
- Precisa de renovação mesmo se alimentada.
    - Precisa de circuitos de *refresh*.
- Construção mais simples.
- Dispositivo basicamente analógico.
    - Nível de carga determina o valor.

![Estrutura da RAM Dinâmica (DRAM).](../imagens/aula-09-02.png)

Estrutura da RAM Dinâmica (DRAM).

---

### RAM Estática (SRAM)

- Bits armazenados com chaves eletrônicas (transistores).
- Sem carga para vazar.
- Não precisa de refresh quando alimentada.
- Construção mais complexa.
- Digital.
    - Usa flip-flops.

![Estrutura da RAM Estática (SRAM).](../imagens/aula-09-03.png)

Estrutura da RAM Estática (SRAM).

---

### DRAM *versus* SRAM

| Dinâmica | Estática |
| --- | --- |
| Volátil (precisa de energia pra preservar os dados) | Volátil (precisa de energia pra preservar os dados) |
| Menor | Maior |
| Mais densa (mais bits em uma mesma área) | Menos densa |
| Menor consumo de energia | Maior consumo de energia |
| Mais barata | Mais cara |
| Precisa de refresh | Não precisa de refresh |
| Muito lenta | Muito rápida |

**Dinâmica** → Memória Principal.

**Estática** → Memória Cache.

---

## Do Bit ao Pente de Memória

- Cada célula de memória armazena 1 bit.
- As células são organizadas em matrizes que formam os chips.
- As matrizes são associadas de forma a obter a quantidade desejada de linhas (posições / endereços) e colunas (quantidade de bits por posição), formando os pentes de memória.

---

![                Operação da Célula de Memória.](../imagens/aula-09-04.png)

                Operação da Célula de Memória.

![         Célula RAM (1 bit).](../imagens/aula-09-05.png)

         Célula RAM (1 bit).

![                                                          Matriz 8x8 (64 bits).](../imagens/aula-09-06.png)

                                                          Matriz 8x8 (64 bits).

- **1 Bloco = 1 Chip:**

![Representação simplificada de uma matriz 4x4 (1 chip).](../imagens/aula-09-07.png)

Representação simplificada de uma matriz 4x4 (1 chip).

- **Empacotamento (chip):**

![EPROM DE 8 Mbits.](../imagens/aula-09-08.png)

EPROM DE 8 Mbits.

![DRAM de 16 Mbits.](../imagens/aula-09-09.png)

DRAM de 16 Mbits.

- **Associando chips/blocos:**

![2 Rams 4x4 associadas para formar uma RAM 4x8.](../imagens/aula-09-10.png)

2 Rams 4x4 associadas para formar uma RAM 4x8.

---

### Pente de memória

- Single-In-Line Memory Module (*Adapted from Texas Instruments*).

![](../imagens/aula-09-11.png)

![](../imagens/aula-09-12.png)

![](../imagens/aula-09-13.png)

---

### SDRAM — Memória Principal

- Synchronous DRAM.
    - Não confundir com SRAM
    - Utiliza Clock sincronizando as operações para melhorar o desempenho.
    - SDRAM só pode enviar dados uma vez por ciclo de clock.

---

### DDR — SDRAM

- DDR.
    - Double-data-rate SDRAM.
    - Pode enviar dados duas vezes por ciclo de clock.
        - Transição de subida (0 para 1) e transição de descida (1 para 0).
    - Duplica o desempenho.

---

### Temporização de Leitura da SDRAM DDR

![](../imagens/aula-09-14.png)

---

### Multi Channel (Dual Channel, etc)

- Se uma operação não pode ser mais rápida, faça mais operações ao mesmo tempo.
- Se 1 canal lê/grava 64 bits.
- 2 canais = 128 bits (*dual-channel*).
- 3 canais = 192 bits (*tri-channel*).
- Para melhorar o desempenho da Memória Principal combina-se DDR, múltiplos canais e o uso da Memória Cache.

---

## *Read Only Memory* (ROM)

- Armazenamento permanente.
    - Não volátil.
- Utilizada para armazenar:
    - Programas do sistema (por exemplo BIOS).
    - Parâmetros de configuração.
    - Firmware em computadores simples.

---

### Tipos de ROM

- Gravada durante a fabricação:
    - **ROM.**
    - Muito cara para pequenas quantidades.
- Programável (uma vez):
    - **PROM.**
    - *Programmable ROM*.
    - Precisa de equipamento especial para programar.
- Lida na “maioria das vezes”:
    - **EPROM.**
    - *Erasable and Programmable* ROM.
    - Apagada por UV.
- EEPROM ou **E²PROM**.
    - *Eletrically Erasable* PROM
    - Leva muito mais tempo para escrever que para ler.
    - A E²PROM ainda é usada.
    - Mas era necessária uma memória ainda mais rápida.

---

## Memória Flash

- Rápida.
- Tecnologia diferente das ROMs.
- Acessada em blocos (vários bits de uma vez), mas com acesso aleatório.
- Utilizada em cartões de memória, pen drives e SSDs.
    - E também para armazenamento de firmwares, parâmetros de configuração, etc.
- Utiliza um tipo especial de transitor.
- Três tipos, em ordem: NOR, NAND e NAND 3D.
    - O 3D é uma referência ao processo de fabricação do chip (”multicamadas”) que viabiliza altíssima densidade de armazenamento.
    - Por isso cartões de memória, pen drives e SSDs de dezenas e centenas de GB tão pequenos.

---

## Quadro de resumo dos tipos de memória de semicondutor

![](../imagens/aula-09-15.png)

---

---

[← Hierarquia e Características de Memória](08-hierarquia-e-caracteristicas-de-memoria.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Concorrência de processos →](10-concorrencia-de-processos.md)
