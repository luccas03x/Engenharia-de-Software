# Revisão Geral

> ⚙️ **Sistemas Automatizados** · Aula 9 de 11  
> 📅 28/04/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-09-revisao-geral.pdf)

## **Aula de Revisão Ativa**

Nesta aula os alunos foram os protagonistas: a turma foi dividida em **8 grupos**, e cada grupo revisou e apresentou uma das aulas, como em um contexto profissional.

### **Roteiro de cada apresentação**

1. **Conceitos principais:** as ideias centrais da aula, com precisão.
2. **Explicação com as próprias palavras:** mostrar que entendeu, e não que decorou.
3. **Exemplo prático.**
4. **Aplicação na indústria.**
5. **Conexão com as outras aulas.**

---

## **Mapa do Conteúdo**

| Grupo | Aula | Ideia central | Conexão |
| --- | --- | --- | --- |
| **1** | Fundamentos da Automação | Os 3 pilares: **energia**, **programa de instruções** e **sistema de controle** | São a base de todas as outras aulas |
| **2** | Sensores e Variáveis | Sensor x transdutor. Variáveis **contínuas** x **discretas** | A saída dos sensores vira a **entrada do CLP** |
| **3** | Sistemas Discretos | **Estado** (condição atual) x **evento** (gatilho da mudança) | É a base do GRAFCET e do CLP |
| **4** | Sequenciais e GRAFCET | Combinacionais (sem memória) x sequenciais (com memória). GRAFCET = etapas + transições | O GRAFCET é o mapa que guia a programação |
| **5** | CLP | O cérebro industrial e o **ciclo de varredura**: ler → processar → atualizar | Executa o que foi modelado no GRAFCET |
| **6** | Entradas e Saídas | Sinais **digitais** (0/1) x **analógicos** (contínuos). Padrão **4 a 20 mA** | Liga o mundo físico ao CLP |
| **7** | Comunicação Industrial | Protocolos (**Modbus**, **Profibus**, **Profinet**) e mestre-escravo | Integra vários CLPs |
| **8** | SCADA | Supervisão, alarmes, histórico e tela sinótica | Dá a visão completa da planta |

---

## **O Fluxo Completo**

```text
Sensores ──► CLP ──► Atuadores
   │          │
   │          └──► Rede industrial ──► SCADA (supervisão)
   │
   └── modelado antes em GRAFCET
```

> [!NOTE]
> **Resumindo o módulo:** os **sensores** captam, o **CLP** decide, os **atuadores** agem, a **rede** integra e o **SCADA** supervisiona. E antes de tudo isso, o **GRAFCET** organiza a lógica.

---

[← Controle Supervisório e SCADA](08-controle-supervisorio-e-scada.md) | [📚 Sistemas Automatizados](../README.md) | [Projeto de Sistemas Automatizados →](10-projeto-de-sistemas-automatizados.md)
