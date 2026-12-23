# CLP e Linguagem Ladder

> ⚙️ **Sistemas Automatizados** · Aula 5 de 11  
> 📅 24/03/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-05-clp-e-linguagem-ladder.pdf)

## **Revisão**

- **Entradas → Processamento → Saídas.**
- **Combinacionais** dependem só das entradas. **Sequenciais** guardam estado.
- O **GRAFCET** descreve a sequência com etapas, transições e ações.

> **Pergunta da aula:** se eu tenho um sistema modelado em GRAFCET, como isso vira ação na indústria?

```text
GRAFCET ──► Lógica ──► Ladder ──► CLP ──► Máquina
(sequência)  (booleana)  (código)   (executa) (resultado físico)
```

---

## **O que é o CLP**

- O **CLP** (Controlador Lógico Programável) é o **"cérebro industrial"**: lê o mundo (sensores), pensa (lógica) e age (atuadores).
- É como um computador, mas **robusto**, feito para o ambiente industrial (poeira, vibração, temperatura, ruído elétrico).

### **Componentes**

| Componente | Função |
| --- | --- |
| **CPU** | Executa o programa de controle |
| **Memória** | Guarda o programa, os dados, os estados e os parâmetros |
| **Módulos de E/S** | Interfaces digitais e analógicas com sensores e atuadores |
| **Fonte** | Alimenta o sistema com estabilidade |
| **Programador** | Software para criar, enviar e diagnosticar o programa |

---

## **Ciclo de Varredura (Scan)**

O CLP repete este ciclo continuamente, em **milissegundos**:

1. **Ler as entradas:** lê o estado de todos os sensores.
2. **Processar a lógica:** executa o programa na ordem definida.
3. **Atualizar as saídas:** envia os comandos para relés, válvulas, inversores etc.

> [!NOTE]
> **Importante:** como o ciclo é sempre o mesmo e muito rápido, a resposta do CLP é **determinística**: dá para saber quanto tempo ele leva para reagir.

---

## **Linguagens do CLP (IEC 61131-3)**

| Linguagem | Tipo | Característica |
| --- | --- | --- |
| **Ladder (LD)** | Gráfica | A mais usada na indústria. Parece um esquema elétrico de relés. |
| **Blocos de Função (FBD)** | Gráfica | Blocos conectados entre si |
| **SFC (GRAFCET)** | Gráfica | Etapas e transições executáveis |
| **Texto Estruturado (ST)** | Textual | Parecido com Pascal, para lógicas complexas |

---

## **Ladder**

- O programa é organizado em **degraus** (*rungs*) entre dois **barramentos verticais**, por isso parece uma escada (*ladder*).
- **Contatos** representam as condições (entradas). **Bobinas** representam as saídas.

| Elemento | Símbolo | Função |
| --- | --- | --- |
| **Contato NA** (normalmente aberto) | `─┤ ├─` | Conduz quando a variável é **1** |
| **Contato NF** (normalmente fechado) | `─┤/├─` | Conduz quando a variável é **0** (inverte) |
| **Bobina** | `─( )─` | Escreve o resultado em uma saída ou bit interno |
| **Temporizador** | TON / TOF | Atraso para ligar ou para desligar |
| **Contador** | CTU / CTD | Conta eventos para cima ou para baixo |

### **Ligação com a Lógica Digital**

| Porta | Ladder | Exemplo |
| --- | --- | --- |
| **AND (E)** | Contatos em **série** | Dois botões precisam estar pressionados |
| **OR (OU)** | Contatos em **paralelo** | Qualquer um dos botões acende a lâmpada |
| **NOT (NÃO)** | Contato **NF** | Botão de emergência |

```text
AND (série):            OR (paralelo):
|──┤ A ├──┤ B ├──( L )──|     |──┬──┤ A ├──┬──( L )──|
                                 └──┤ B ├──┘
```

---

## **Exemplo Real: Partida e Parada de Motor (Selo)**

É o circuito mais comum da indústria:

```text
|──┬──┤ START ├──┬──┤/STOP├──( MOTOR )──|
   └──┤ MOTOR ├──┘
       (selo)
```

- **START** (NA): liga o motor.
- **Selo:** um contato do próprio **MOTOR** em paralelo com o START. Ele mantém o motor ligado depois que o botão é solto.
- **STOP** (NF): em série, desliga o motor imediatamente.

$$\text{MOTOR} = (\text{START} + \text{MOTOR}) \cdot \overline{\text{STOP}}$$

---

### **Desafio Rápido: Qual Lógica é Essa?**

| Situação | Lógica | No Ladder |
| --- | --- | --- |
| Dois sensores precisam estar ativos | **AND** | Série |
| Um ou outro sensor ativa | **OR** | Paralelo |
| Botão de emergência | **NOT** | Contato NF |

---

[← Sistemas Sequenciais, Combinacionais e GRAFCET](04-sistemas-sequenciais-combinacionais-e-grafcet.md) | [📚 Sistemas Automatizados](../README.md) | [Entradas e Saídas no CLP →](06-entradas-e-saidas-no-clp.md)
