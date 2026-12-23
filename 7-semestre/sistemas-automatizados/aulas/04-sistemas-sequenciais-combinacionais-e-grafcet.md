# Sistemas Sequenciais, Combinacionais e GRAFCET

> ⚙️ **Sistemas Automatizados** · Aula 4 de 11  
> 📅 17/03/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-04-sistemas-sequenciais-combinacionais-e-grafcet.pdf)  
> 📎 [Material da aula (PDF)](../materiais/aula-04-sistemas-sequenciais-combinacionais-e-grafcet-2.pdf)

## **Revisão: Estrutura de um Sistema Automatizado**

```text
Entradas ──────────► Processamento ──────────► Saídas
(sensores, botões)   (controlador / CLP)       (motores, válvulas, lâmpadas)
```

- Um **sistema discreto** muda de **estado** quando ocorre um **evento**. A passagem de um estado para outro é a **transição**.

---

## **Combinacionais x Sequenciais**

A diferença está em uma pergunta: **o sistema tem memória do estado anterior?**

| Sistemas Combinacionais | Sistemas Sequenciais |
| --- | --- |
| **Sem memória** | **Com memória** |
| A saída depende **só das entradas atuais** | A saída depende das entradas **e do estado anterior** |
| Resposta imediata | Funcionam por **etapas** |
| Implementados com portas lógicas simples | Precisam guardar em qual etapa estão |

### **Exemplos**

| Combinacionais | Sequenciais |
| --- | --- |
| Luz com sensor de presença: movimento → acende | **Máquina de lavar:** lavagem → enxágue → centrifugação |
| Alarme: sensor ativado → dispara | **Semáforo:** verde → amarelo → vermelho, sem pular etapas |
| Portão simples: presença → abre | **Elevador:** precisa saber o andar, o destino e se a porta está aberta |
| | **Linha de produção:** cada passo libera o próximo |

---

## **Por que Modelar Antes de Programar?**

Antes de escrever qualquer linha de código no CLP, é preciso **estruturar a lógica** visualmente. Sem um modelo:

- Erros de sequência são difíceis de encontrar.
- A manutenção fica comprometida.
- A comunicação entre as equipes falha.

O modelo precisa capturar: as **etapas** do processo, as **condições de transição** e as **ações** em cada etapa.

---

## **GRAFCET / SFC**

- **GRAFCET** (*Graphe Fonctionnel de Commande Étapes/Transitions*) é uma linguagem **gráfica** para representar o comportamento sequencial de sistemas automatizados.
- Na norma **IEC 61131-3**, ele é chamado de **SFC** (*Sequential Function Chart*).
- É adotado por fabricantes como **Siemens**, **Schneider**, **Allen-Bradley** e **Rockwell**.

### **Elementos do GRAFCET**

| Elemento | Representação | Significado |
| --- | --- | --- |
| **Etapa** | Retângulo numerado | Um estado estável do sistema. A etapa **inicial** tem **borda dupla**. |
| **Transição** | Traço horizontal entre etapas | A passagem de uma etapa para a outra |
| **Receptividade (condição)** | Expressão ao lado da transição | Quando a transição acontece: sensor, temporizador ou combinação lógica |
| **Ação** | Retângulo ao lado da etapa | O que o sistema faz enquanto a etapa está ativa |

### **Exemplo: GRAFCET do Semáforo**

```text
   ╔═══╗
   ║ 1 ║──[ Acender VERDE ]
   ╚═══╝
     │
   ──┼──  T1 expirou
     │
   ┌───┐
   │ 2 │──[ Acender AMARELO ]
   └───┘
     │
   ──┼──  T2 expirou
     │
   ┌───┐
   │ 3 │──[ Acender VERMELHO ]
   └───┘
     │
   ──┼──  T3 expirou  → volta para a etapa 1
```

> [!NOTE]
> **Dica:** o GRAFCET cresce junto com o sistema. Um semáforo inteligente, com sensor de fluxo, modo noturno e prioridade para ambulâncias, continua claro de ler se for modelado em GRAFCET.

---

## **Do GRAFCET ao CLP**

```text
Análise do    ──► Modelagem   ──► Validação  ──► Programação
processo          GRAFCET         da lógica      do CLP (SFC ou Ladder)
```

- O GRAFCET é o **elo** entre o entendimento do processo e a programação.
- Engenharia, manutenção e automação compartilham o **mesmo diagrama**, o que reduz erros de interpretação.

### **Vídeo da Aula**

- Linha de produção automatizada: identificar as etapas, os sensores, os atuadores e **quantos estados** daria para representar em um GRAFCET.

---

### **Material Complementar**

- Apostila de **GRAFCET** com exemplos de modelagem (créditos: Prof. Paulo Moura Oliveira e Prof. Rodrigo N. Cardoso), nos materiais desta aula. O editor online **eGRAFCET** (UTAD) permite desenhar e simular os diagramas.

---

[← Sistemas Discretos na Prática](03-sistemas-discretos-na-pratica.md) | [📚 Sistemas Automatizados](../README.md) | [CLP e Linguagem Ladder →](05-clp-e-linguagem-ladder.md)
