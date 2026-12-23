# Entradas e Saídas no CLP

> ⚙️ **Sistemas Automatizados** · Aula 6 de 11  
> 📅 31/03/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-06-entradas-e-saidas-no-clp.pdf)

## **Revisão: o Fluxo da Automação**

```text
Entradas ──► Processamento ──► Saídas
(sensores)   (CLP / Ladder)    (atuadores)
```

> **Pergunta geradora:** um **botão** tem só dois estados. Uma **temperatura** pode ser 25 °C, 25,1 °C, 37,8 °C... O CLP trata esses dois sinais do mesmo jeito?

---

## **Sinais Digitais x Analógicos**

| | Digitais (discretos) | Analógicos (contínuos) |
| --- | --- | --- |
| **Valores** | Só **0 ou 1** | **Infinitos** valores em uma faixa |
| **Complexidade** | Simples e direto | Precisa de **conversão** e **escalonamento** |
| **No Ladder** | Contatos e bobinas | Blocos de função e tratamento numérico |
| **Exemplos** | Botão, sensor de presença, fim de curso | Temperatura, pressão, nível, velocidade |

---

## **Sinais Digitais**

### **Entradas Digitais**

- **Botões e chaves:** partida, parada, emergência.
- **Sensores de presença:** detectou objeto, sim ou não.
- **Fim de curso:** a posição foi atingida, verdadeiro ou falso.

### **Saídas Digitais**

- **Lâmpadas e sinalizadores:** alarme, operação normal, falha.
- **Motores (liga/desliga).**
- **Válvulas solenoides:** abertas ou fechadas (controle tudo-ou-nada).

> [!NOTE]
> **Ligação com o Ladder:** **entrada digital = contato** (NA ou NF) e **saída digital = bobina**. Foi exatamente para isso que o Ladder foi criado.

---

## **Sinais Analógicos**

### **Entradas e Saídas Analógicas**

- **Entradas:** temperatura, pressão, nível, velocidade.
- **Saídas:** em vez de só ligar e desligar, controlam **quanto** o atuador age.
    - **Inversor de frequência:** ajusta a rotação do motor em 30%, 60%, 100%...
    - **Válvula proporcional:** abre em 0%, 25%, 75% ou qualquer valor intermediário.

### **Conversão A/D**

- O CLP é digital: internamente, só trabalha com **números inteiros**.
- O sinal analógico passa por uma conversão **A/D** (analógico → digital) antes de ser processado.

```text
Sensor ──► Conversor A/D ──► CLP
```

- Exemplo: uma temperatura de **0 a 100 °C** pode virar um valor de **0 a 1023** dentro do CLP (conversor de 10 bits).

$$\text{Temperatura} = \frac{\text{valor lido}}{1023} \times 100\ °\text{C}$$

---

## **Padrões de Sinal Industrial**

| Padrão | Características |
| --- | --- |
| **0 a 10 V** (tensão) | Simples e barato, mas **sensível a ruído** em cabos longos |
| **4 a 20 mA** (corrente) | O **mais usado na indústria**: imune a ruído e permite **detectar falhas** |

> [!NOTE]
> **Por que 4 mA e não 0 mA?** O valor mínimo é **4 mA** de propósito. Se a leitura cair abaixo disso (por exemplo, para 0 mA), o CLP sabe que o **sensor ou o cabo** estão com problema. É uma forma de segurança embutida no próprio sinal.

---

## **Dinâmica: Digital ou Analógico?**

| Situação | Tipo | Por quê |
| --- | --- | --- |
| Botão de emergência | **Digital** | Só dois estados: pressionado ou não |
| Sensor de temperatura | **Analógico** | Valores contínuos: 22 °C, 35,7 °C, 98,2 °C... |
| Detector de presença | **Digital** | Tem objeto ou não tem |
| Controle de velocidade | **Analógico** | Variação proporcional: 30%, 60%, 85%... |

- A regra não é decorar: se a variável pode assumir **infinitos valores**, é **analógica**. Se tem **só dois estados**, é **digital**.

---

## **Exemplo Integrado: Sistema de Tanque**

| Dispositivo | Tipo de sinal |
| --- | --- |
| **Sensor de nível** (0% a 100%) | Entrada **analógica** |
| **Sensor de limite** (cheio/vazio) | Entrada **digital** |
| **Bomba d'água** (liga/desliga) | Saída **digital** |
| **Válvula proporcional** | Saída **analógica** |

Na prática, quase todo sistema real **mistura** os dois tipos de sinal.

---

[← CLP e Linguagem Ladder](05-clp-e-linguagem-ladder.md) | [📚 Sistemas Automatizados](../README.md) | [Comunicação Industrial →](07-comunicacao-industrial.md)
