# Introdução

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 2 de 21  
> 📅 31/08/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-02-introducao.pdf)

![](../imagens/aula-02-01.png)

---

## Componentes Básicos e Funcionamento

![](../imagens/aula-02-02.png)

- **Conjunto de dispositivos elétricos/eletrônicos** que englobam a CPU, a memória e os dispositivos de entrada/saída de um sistema de computador.
- **Composto de objetos tangíveis:** circuitos integrados, placas de circuito impresso, cabos, fontes de alimentação, memórias, impressoras, monitores, teclados, etc.
- **Parte física**, aquela com a qual temos contato.

---

## Definição de Computador

![](../imagens/aula-02-03.png)

Conjunto de dispositivos eletrônicos interligados, que conseguem executar um determinado trabalho, orientado por um programa e em grande velocidade.

---

## Computador Digital

![](../imagens/aula-02-04.png)

**Arquitetura de Von Neumann**

Uma unidade central de processamento recebe informações através de uma unidade de entrada de dados, processa estas informações segundo as especificações de um programa armazenado em uma unidade de memória, e devolve os resultados através de uma unidade de saída de dados.

![](../imagens/aula-02-05.png)

---

## Componentes Básicos

### Placa Mãe

É uma grande placa de circuitos onde são encaixados os outros componentes.

![](../imagens/aula-02-06.png)

---

### Processador

A CPU é responsável por fazer o processamento dos dados, ou seja, transformar dados de entrada em dados de saída.

- Microprocessador
    - Dispositivo com alto grau de integração de circuitos integrados (CHIPS).
    - Condensa em um único chip a maioria das funções associadas a uma CPU.
    - Interpreta as instruções de um programa.
    - Executa operações aritméticas ou lógicas.

![](../imagens/aula-02-07.png)

![](../imagens/aula-02-08.png)

---

## Memória

- Memória é a parte do computador onde programas e dados são armazenados.
- A memória é dividida em uma série de locações, cada qual com um endereço associado.

![](../imagens/aula-02-09.png)

- O número de endereço da locação permanece o mesmo, mas o conteúdo (instruções e dados) pode mudar.

![](../imagens/aula-02-10.png)

![                                      RAM](../imagens/aula-02-11.png)

                                      RAM

![  Memória                    Secundária](../imagens/aula-02-12.png)

  Memória                    Secundária

![                            ROM](../imagens/aula-02-13.png)

                            ROM

---

### Memórias Semicondutoras

- Usada pelos computadores atuais.
- Confiável, barata e compacta.
- Volátil: exige corrente elétrica permanentemente (se a corrente for interrompida, os dados se perdem). Exemplo: Memória RAM.
- Não volátil: não necessita de energia elétrica para reter a informação armazenada. Exemplo: Memória ROM.

- **Memória ROM (*Read Only Memory*) → Não voláteis**
    - **PROM** (*Programmable Read Only Memory*) - um dos primeiros tipos de memória ROM, o PROM tem sua gravação feita por aparelhos especiais que trabalham através de uma reação física com elementos elétricos. Os dados gravados na memória PROM não podem ser apagados ou alterados.
    - **EPROM** (*Erasable Programmable Read Only Memory*) — memória ROM na qual informações podem ser apagadas através de exposição à luz ultravioleta de alta intensidade e reprogramadas eletricamente; toda a memória (pastilha) é apagada e reprogramada.
    - **EEPROM** (*Electrically Eraseable Programmable Read Only Memory*) — são memórias similares à EPROM. Seu conteúdo pode ser apagado aplicando-se uma voltagem específica aos pinos de programação.
    - **Flash** — as memórias Flash também podem ser vistas como um tipo de EEPROM, no entanto, o processo de gravação (e regravação) é muito mais rápido.
- **Memória RAM (*Random Access Memory*)**
    - **DRAM** (*Dynamic Random Access Memory*) — são as memórias do tipo dinâmico e geralmente são armazenadas em cápsulas CMOS (*Complementary Metal Oxide Semicondutor*). Memórias desse tipo possuem capacidade alta. No entanto, o acesso a essas informações costuma ser mais lento que o acesso à memórias estáticas.
    - **SRAM** (*Static Random Access Memory*) — são memórias do tipo estático. São muito mais rápidas que as memórias DRAM, porém armazenam menos dados e possuem preço elevado se compararmos o custo por MB. As memórias SRAM costumam ser usadas em chips de cachê.
    - **SDRAM** (*Synchronous Dynamic Random Access Memory*), um tipo de memória que permite a leitura ou o armazenamento de dois dados por vez (ao invés de um por vez, como na tecnologia anterior). Memórias mais rápidas.
    - **DDR SDRAM** (*Double Data Rate Synchronous Dynamic Random Access Memory*), atinge taxas de transferências de dados de duas vezes o ciclo de clock.

---

### Memória Principal

- A Memória Principal serve para armazenar instruções e dados que estão sendo usados pelo processador.
- A memória, em geral, é montada em placas de circuito denominadas módulos de memória linear SDRAM:
    - SIMM Single In-line Memory Modules: de via simples.
    - DIMM Dual In-line Memory Modules: de via dupla.
    - Caminho de dados mais amplo.
    - Agiliza a transferência de dado.
    - SDR (Single Data Rate) ou DDR (Double Data Rate).

---

### Memória Cachê

- Princípio: duplicar parte dos dados da memória principal em um módulo menor e mais rápido.
- Pequeno bloco de memória de alta velocidade que armazena os dados e as instruções usados com mais frequência ou mais recentemente.

![](../imagens/aula-02-14.png)

- O uso da memória cachê, visa obter uma velocidade de acesso. Nível de memória mais próxima de CPU.
- O processador solicita dados de memória:
    - Se os dados estiverem no cachê (*hit*), são repassados para o processador.
    - Se os dados não estiverem no cachê (*miss*), a unidade de controle recupera-os da memória principal.
    - Quanto mais presença de dados na cachê, melhor é o desempenho do sistema.

- **Cachê de Nível 1 (L1):** embutida no processador.
- **Cachê de Nível 2 (L2):** em um chip separado, acoplada ao processador.
- **Cachê de Nível 3 (L3):** na placa-mãe.

![](../imagens/aula-02-15.png)

---

### Memória Virtual

- Os sistemas operacionais atuais permitem ao processador usar o HD para gravar dados caso a memória RAM se esgote, recurso chamado de **memória virtual**.
- Utilizando esse recurso, mesmo que a memória RAM esteja completamente ocupada, o programa será executado, porém muito lentamente, devido à lentidão do disco rígido.

---

## Barramento

![](../imagens/aula-02-16.png)

Via de comunicação do processador com o seu exterior: memória, chips da placa-mãe, periféricos, etc.

Conjunto de linhas de comunicação por onde trafegam sinais digitais representados por dígitos binários (0 ou 1).

**Largura (bits) x Velocidade (Hz):** quanto mais largo o barramento, mais rápido será o fluxo de dados.

---

## Dispositivos de Entrada e Saída

Portas de E/S:

- **Serial:** até 0,014 MB/s.
Transmite dados de um bit a cada vez
Usada para dispositivos lentos, como o
mouse e o teclado.
- **Paralela:** 0,15 MB/s a 3 MB/s.
Transmite grupos de bits em conjunto
Usada para dispositivos mais rápidos, como impressoras e scanners.
- **USB (*Universal Serial Bus*):** 1,5 MB/s a 60
MB/s.
Elimina o uso de um conector específico
para cada dispositivo e a necessidade de
placas de expansão.
- **Outras portas:** Vídeo, Rede, Multimídia.

![](../imagens/aula-02-17.png)

---

### Expansão de dispositivos de Entrada e Saída de dados

- Placas de extensão podem ser utilizadas para ampliar a quantidade de periféricos conectados ao computador.
- As placas de extensão são encaixas em slots na placa mãe do computador.
- Exemplo de aplicação: para obter mais portas USB, mais portas seriais, vídeo de melhor qualidade, etc.
- Slots: PCI, PCI-express, AGP, ISA, etc.

![](../imagens/aula-02-18.png)

- **ISA (*Industry Standard Architecture*):** 8/16 bits. Utilizado para dispositivos lentos, como mouse e modem.
- **PCI (*Peripheral Componente Interconnect*):** 16/32 bits. Usado para conectar dispositivos mais rápidos, como discos rígidos e placas de rede.
- **AGP (*Accelerated Graphics Port*):** 64 bits. Conexão autônoma entre a memória e a placa gráfica (vídeo).

---

### Dispositivos de Entrada

- São todos os periféricos que fazem parte do sistema e tem por finalidade efetuar a entrada de dados no computador.
- Exemplos: teclado, mouse, leitor de código de barras, mesa digitalizadora, scanner, etc.

![](../imagens/aula-02-19.png)

---

### Dispositivos de Saída

- Todos periféricos que fazem parte do sistema e tem por finalidade efetuar a saída de dados do computador.
- Formas comuns de saída: texto, números, gráficos e sons.
- Exemplos: monitor, caixas de som, impressora, plotter, projetor de vídeo, etc.

![](../imagens/aula-02-20.png)

---

## Processo de BOOT (Partida de Micro)

**1)** **Executar o POST** (*Power On Self Test* ou auto-teste de partida) — inicia um teste de todos os dispositivos instalados: teclado, memória, etc. Alertando com um sinal sonoro.

**2)** **Carregar o sistema operacional** — carga do sistema operacional e demais itens de inicialização que fica residente na memória de trabalho.

---

### Inicialização do Computador

**Passo 1:** A fonte de alimentação fornece energia elétrica para as diferentes partes do sistema.

![](../imagens/aula-02-21.png)

**Passo 2:** O processador procura o BIOS.

**BIOS:** *Basic Input/Output System* (Sistema Básico de Entrada/Saída).

*Firmware* que contém as instruções de inicialização do computador.

![](../imagens/aula-02-22.png)

**Passo 3:** A BIOS executa o POST.

**POST: *Power-On Self Test*** (auto-teste de partida).

Teste de todos os dispositivos instalados, alertando com uma sequência de bips sonoros.

![](../imagens/aula-02-23.png)

**Passo 4:** Os resultados do POST são comparados com os dados armazenados no chip CMOS.

**Chip CMOS:** *Complementary Metal Oxyde Semiconductor.*

Armazena informações de configuração do computador e também detecta novos dispositivos conectados.

![](../imagens/aula-02-24.png)

**Passo 5:** O BIOS procura os arquivos do sistema na sequência de discos especificada no setup do computador.

**Arquivos do sistema:** Arquivos específicos do sistema operacional.

**Setup:** procedimento de configuração dos parâmetros da BIOS de um computador.

![](../imagens/aula-02-25.png)

**Passo 6:** Execução do MBR e inicialização do sistema operacional.

O programa de boot carrega o kernel (armazenado no HD) para a memória principal, o qual assume, a partir de então, o controle do computador.

**MBR: *Master Boot Record*** (registro mestre de iniciação).

![](../imagens/aula-02-26.png)

---

---

[← Apresentação e Conceitos Iniciais](01-apresentacao-e-conceitos-iniciais.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Conceitos Fundamentais de SO →](03-conceitos-fundamentais-de-so.md)
