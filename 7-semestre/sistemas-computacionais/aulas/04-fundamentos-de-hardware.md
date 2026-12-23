# Fundamentos de Hardware

> 💾 **Sistemas Computacionais** · Aula 4 de 8  
> 📅 06/03/2026 · 👤 Priscila Correa, Edgard Luiz  
> 📎 [Material da aula (PDF)](../materiais/aula-04-fundamentos-de-hardware.pdf)

## **Componentes de um Computador**

Gabinete, coolers, fonte, placa-mãe, barramentos, processador, disco rígido e memórias.

---

## **Gabinete**

- Também chamado de **case**, **chassi** ou **torre**. É a caixa que guarda e protege a maioria dos componentes.
- Muita gente chama o gabinete de "CPU", mas isso está **errado**: a CPU é o processador, que fica **dentro** dele.

---

## **Cooler**

Controla a temperatura dos componentes.

| Tipo | Como funciona |
| --- | --- |
| **Air cooler** | Dissipador de cobre ou alumínio + ventilador. É o mais comum e barato. |
| **Water cooler** | Usa líquido refrigerante, bomba, radiador e mangueiras. Indicado para processadores que trabalham acima do normal. |
| **Heat pipe** | Sistema passivo: o fluido esquenta, sobe, esfria e desce, em um ciclo contínuo. |

---

## **Fonte de Alimentação**

- Converte e distribui a **energia elétrica** para os componentes.
- É um dos componentes mais esquecidos na hora de montar um computador, mas é ela que fornece o "combustível" para todo o resto.
- Principais conectores: **ATX 20+4** (placa-mãe), **EPS 12V 4+4** (processador), **PCI Express** (placa de vídeo) e **SATA** (discos).

---

## **Placa-mãe**

- É a placa que **conecta e interliga** todos os componentes: processador, memória, disco, placa de vídeo etc.
- Além do tráfego de dados, também distribui energia para alguns periféricos.

---

## **Barramentos**

- **Barramento** é o conjunto de linhas de comunicação que interliga os componentes do sistema.
- O desempenho é medido pela **largura** (quantos bits passam ao mesmo tempo: 8, 16, 32, 64) ou pela **velocidade** (bps).

| Barramento | Função |
| --- | --- |
| **Endereço** | Indica **onde** está a informação (endereço na memória ou no periférico) |
| **Dados** | **Transporta** os dados e as instruções entre os componentes |
| **Controle** | Envia **sinais de controle** (leitura, escrita) e sincroniza as atividades |

> [!NOTE]
> **Resumindo:** o processador **localiza** a informação pelo barramento de **endereço**, **habilita** a leitura pelo barramento de **controle** e **recebe** o dado pelo barramento de **dados**.

- Tipos de slots: **ISA**, **PCI**, **AGP** e **PCI Express** (o atual).

---

## **Processador (CPU)**

- Executa as instruções dos programas: aritmética, lógica, entrada e saída.
- **x86** (32 bits) e **x64** (64 bits): o nome vem dos primeiros processadores da Intel, que terminavam em "86" (8086, 80286, 80386...).

| Componente | Função |
| --- | --- |
| **ULA** | Executa as operações lógicas e aritméticas |
| **Unidade de controle** | Comanda a ULA e o fluxo de entrada e saída |
| **Registradores** | Memórias pequenas e muito rápidas. Ex.: **PC** (contador de programa, aponta a próxima instrução) e **IR** (registrador de instrução) |

### **Clock**

- Sincroniza as operações. É medido em **Hertz** (ciclos por segundo).
- **Clock interno** = clock base × multiplicador. Ex.: 200 MHz × 10 = **2 GHz**.
- Aumentar o clock tem limites físicos (principalmente a **temperatura**). Por isso surgiram os processadores com **vários núcleos** (*dual core*, *quad core*, *multi core*), que executam vários processos ao mesmo tempo.

---

## **Interrupção, DMA e Pipeline**

- **Interrupção (IRQ):** sinal que um dispositivo envia para o processador parar o que está fazendo e atendê-lo. É o que permite, por exemplo, ler o teclado enquanto outro programa está rodando.
- **DMA** (*Direct Memory Access*): permite que dispositivos (disco, placa de vídeo, rede) acessem a memória **sem passar pela CPU**, liberando o processador para outras tarefas.
- **Pipeline:** técnica que permite executar **várias instruções ao mesmo tempo**, cada uma em uma etapa diferente.

### **Exemplo do Pipeline: a Lavanderia**

Cada etapa leva 30 minutos: **lavar → secar → passar → guardar**.

- **Sem pipeline:** cada cesto leva 2 horas, e só começa o próximo quando o anterior termina.
- **Com pipeline:** um novo cesto começa a cada 30 minutos. Depois das 2 primeiras horas, sai **um cesto pronto a cada 30 minutos**.

> [!NOTE]
> **Importante:** o pipeline **não** diminui o tempo de cada instrução. O que aumenta é a **quantidade de instruções terminadas por unidade de tempo**.

---

## **Armazenamento**

| HD | SSD |
| --- | --- |
| **Mecânico**: discos e cabeça de leitura em um braço móvel | **Eletrônico**: usa **memória flash** |
| Mais lento | Muito mais rápido |
| Mais barato por GB | Mais caro por GB |

- **IDE (PATA):** padrão antigo, transferência paralela, até 2 dispositivos por cabo (*master* e *slave*).
- **SATA:** transferência **serial**, mais rápida, cabo fino e permite *hot swap*.

---

## **Memórias**

### **RAM**

- Memória de **leitura e escrita**, **volátil**.
- Evolução dos formatos: DIP → SIPP → SIMM → DIMM → **DDR**, DDR2, DDR3...
- **DDR** (*Double Data Rate*): transfere dois dados por ciclo.

### **Cache e Buffer**

- **Cache:** memória pequena e muito rápida, perto do processador. Surgiu porque a RAM não acompanhava a velocidade da CPU e fazia o processador "esperar".
- **Buffer:** área que guarda os dados temporariamente enquanto eles são transferidos de um lugar para outro (ex.: impressão, carregamento de vídeo).

### **ROM**

| Tipo | Característica |
| --- | --- |
| **ROM** | Só leitura, gravada na fábrica |
| **PROM** | Pode ser gravada **uma única vez** |
| **EPROM** | Pode ser regravada, mas é apagada com **luz ultravioleta** |
| **EEPROM (flash)** | Regravada **eletricamente**. É onde fica a **BIOS** |

---

## **Periféricos**

| Tipo | Exemplos |
| --- | --- |
| **Entrada** | Teclado, mouse, microfone, webcam, leitor biométrico, leitor de código de barras |
| **Saída** | Monitor, impressora, caixas de som |
| **Misto** | Tela touch, modem |
| **Armazenamento** | Pen drive, HD, fita magnética (backup) |

- **Nobreak:** bateria que mantém o computador ligado se faltar energia e protege contra picos.
- **Estabilizador:** estabiliza a tensão elétrica.

### **Placas Adaptadoras**

- **Vídeo:** transforma os dados em imagem. Cada pixel combina vermelho, verde e azul com 256 tons cada: $256^3 \approx$ **16,7 milhões de cores**.
- **Som** e **rede.**
- **Onboard:** já vem integrada na placa-mãe. **Offboard:** placa separada, encaixada em um slot.

---

[← Uma Breve História da Computação](03-uma-breve-historia-da-computacao.md) | [📚 Sistemas Computacionais](../README.md) | [Lista de Exercícios: Hardware →](05-lista-de-exercicios-hardware.md)
