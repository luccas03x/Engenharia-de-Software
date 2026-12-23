# Fundamentos dos Sistemas Automatizados

> ⚙️ **Sistemas Automatizados** · Aula 1 de 11  
> 📅 10/02/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-01-fundamentos-dos-sistemas-automatizados.pdf)

## **Os 3 Elementos de um Sistema Automatizado**

Todo sistema automatizado é formado por três elementos:

| Elemento | Função |
| --- | --- |
| **1. Energia** | Conduz o processo e opera o sistema |
| **2. Programa de instruções** | Define **o que** deve ser feito e **em qual sequência** |
| **3. Sistema de controle** | **Executa** as instruções e garante que o processo aconteça corretamente |

```text
             ┌──────────────────────┐
Energia ───► │ Programa ─► Controle │ ───► Processo
             └──────────────────────┘
```

---

## **1. Energia**

- Nos sistemas automatizados, a principal fonte de energia é a **eletricidade**.
- Por que a eletricidade?
    - Está amplamente disponível, a um custo moderado.
    - Pode ser facilmente convertida em outras formas: **mecânica**, **térmica**, **luminosa**, **acústica**, **hidráulica** e **pneumática**.
    - Em níveis baixos, é usada para transmitir sinais, processar informações e armazenar dados.
    - Pode ser armazenada em baterias.

### **Energia para o Processo**

| Processo | Forma de energia | Como funciona |
| --- | --- | --- |
| **Corte a laser** | Luminosa e térmica | Um feixe de luz vaporiza e derrete o material |
| **Moldagem por injeção** | Térmica e mecânica | O calor amolece o polímero e a força o injeta no molde |
| **Eletroerosão** | Elétrica | Descargas elétricas derretem pequenas partes do metal |

- Além do processo em si, é preciso energia para **carregar e descarregar** a peça e para **transportar** o material entre as operações.

### **Energia para a Automação**

- **Unidade controladora:** os controladores modernos são computadores digitais e precisam de energia para ler o programa e executar as instruções.
- **Sinais de controle:** os comandos saem do controlador em **baixa tensão** e precisam ser **amplificados** para acionar os **atuadores** (motores, comutadores).
- **Coleta de dados:** ler os sensores e registrar o desempenho também consome energia.

---

## **2. Programa de Instruções**

- Cada peça produzida passa por uma ou mais **etapas de processamento**, executadas durante um **ciclo de trabalho**. A cada ciclo, uma peça fica pronta.
- **Ciclo simples:** uma única etapa, com um parâmetro controlado. Ex.: manter a temperatura de um forno.
- **Ciclo com várias etapas:** carregar a peça → executar o processo → descarregar a peça.

### **Parâmetros x Variáveis de Processo**

| Parâmetro de processo | Variável de processo |
| --- | --- |
| É a **entrada**: o valor que configuramos | É a **saída**: o valor que está acontecendo de fato |
| Temperatura configurada do forno | Temperatura **atual** do forno |
| Posição desejada do eixo | Posição **atual** do eixo |

As alterações podem ser:

- **Contínuas:** mudam gradualmente. Ex.: a temperatura subindo durante um tratamento térmico.
- **Discretas:** mudam de estado. Ex.: motor ligado ou desligado.

### **Do Hardware ao Software**

- Antigamente, os ciclos eram controlados por **hardware**: comutadores, temporizadores, cames e relés. Eles eram difíceis de projetar, demorados para alterar e não se comunicavam com computadores.
- Hoje, os controladores são **computadores digitais**: o programa fica na memória e pode ser atualizado facilmente.

### **Decisões Durante o Ciclo**

O programa precisa lidar com variações:

- **Interação com o operador:** ex.: digitar os caracteres que serão gravados em uma placa, ou escolher a operação no caixa eletrônico.
- **Modelos diferentes de peça:** ex.: um robô de solda identifica o modelo do carro por sensores e executa a sequência certa.
- **Variações na peça inicial:** ex.: uma peça fundida maior que o normal precisa de uma passada extra de usinagem.

---

## **3. Sistema de Controle**

| Malha aberta | Malha fechada (realimentação) |
| --- | --- |
| Executa o comando **sem verificar** o resultado | **Mede** a saída e **compara** com o valor desejado |
| Ex.: micro-ondas com tempo fixo | Ex.: ar-condicionado com termostato |

```text
Parâmetro de    ┌─────────────┐   ┌─────────┐   ┌──────────┐   Variável
entrada    ───► │ Controlador │──►│ Atuador │──►│ Processo │──► de saída
                └─────────────┘   └─────────┘   └──────────┘      │
                       ▲                                          │
                       └────────────── Sensor ◄───────────────────┘
```

> [!NOTE]
> **Importante:** na malha fechada, qualquer diferença entre o valor desejado e o medido é usada para **corrigir** a saída. É o sensor que fecha a malha.

---

[📚 Sistemas Automatizados](../README.md) | [Sensores, Variáveis e Sistemas Discretos →](02-sensores-variaveis-e-sistemas-discretos.md)
