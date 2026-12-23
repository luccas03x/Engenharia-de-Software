# Sistemas Discretos na Prática

> ⚙️ **Sistemas Automatizados** · Aula 3 de 11  
> 📅 03/03/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-03-sistemas-discretos-na-pratica.pdf)

## **Estado x Evento**

Compreender a diferença entre **estado** e **evento** é o que permite modelar qualquer sistema automatizado.

| Estado | Evento |
| --- | --- |
| A **condição atual** do sistema | O **gatilho** que provoca a mudança de estado |
| O sistema permanece nele até algo mudar | Acontece em um instante |
| Ex.: porta aberta, motor ligado, semáforo vermelho | Ex.: sensor acionado, botão pressionado, tempo esgotado |

### **Exemplos**

- **Elevador:** parado → subindo → parado → porta aberta → porta fechada...
- **Semáforo:** vermelho → verde → amarelo → vermelho.

> [!NOTE]
> **Importante:** a lógica de **estados e eventos** é a base direta do **GRAFCET** e da programação do **CLP**, que vêm nas próximas aulas.

---

## **Atividade em Grupo (aula online): Analisando um Sistema Automatizado Real**

Cada grupo recebeu um sistema automatizado do cotidiano ou da indústria para investigar nas salas simultâneas e apresentar em **3 a 5 slides**.

### **O que analisar**

| Pergunta | O que identificar |
| --- | --- |
| **1. Qual é o processo?** | O que o sistema faz e qual é a função principal |
| **2. Quais são as variáveis?** | Temperatura, tempo, posição, presença, velocidade, nível... |
| **3. Quais sensores?** | Como o sistema "percebe" o ambiente |
| **4. Quais atuadores?** | Motores, lâmpadas, válvulas, compressores, mecanismos |
| **5. Como ocorre a automação?** | Entrada de informação → processamento → ação |
| **6. Onde é usado?** | Aplicações reais |

### **Estrutura sugerida da apresentação**

1. Sistema escolhido e sua função.
2. Sensores e variáveis.
3. Funcionamento do sistema.
4. Aplicações práticas.

### **Exemplo: Portão Automático**

| Elemento | Análise |
| --- | --- |
| **Processo** | Abrir e fechar o portão sem intervenção manual |
| **Variáveis** | Posição do portão, presença de obstáculo, tempo aberto |
| **Sensores** | Receptor do controle remoto, fim de curso, sensor de barreira (infravermelho) |
| **Atuadores** | Motor e lâmpada de sinalização |
| **Funcionamento** | Controle acionado → central recebe o sinal → motor abre até o fim de curso → espera → fecha. Se o sensor de barreira detectar algo, o motor para e reverte. |
| **Aplicações** | Residências, condomínios, estacionamentos |

> [!NOTE]
> **Mensagem da atividade:** a automação não está só nas indústrias. O objetivo era desenvolver o olhar de engenheiro para **identificar e explicar** os sistemas automatizados que estão ao nosso redor.

---

[← Sensores, Variáveis e Sistemas Discretos](02-sensores-variaveis-e-sistemas-discretos.md) | [📚 Sistemas Automatizados](../README.md) | [Sistemas Sequenciais, Combinacionais e GRAFCET →](04-sistemas-sequenciais-combinacionais-e-grafcet.md)
