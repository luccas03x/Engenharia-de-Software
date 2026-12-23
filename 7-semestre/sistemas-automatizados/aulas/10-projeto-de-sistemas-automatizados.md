# Projeto de Sistemas Automatizados

> ⚙️ **Sistemas Automatizados** · Aula 10 de 11  
> 📅 19/05/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-10-projeto-de-sistemas-automatizados.pdf)

## **Caso Real: a Fábrica da Tesla**

- Em **2018**, a Tesla tentou eliminar ao máximo a presença humana na linha de montagem do **Model 3**, na fábrica de Fremont.
- O resultado:
    - **Atrasos:** as metas de produção foram perdidas por meses.
    - **Gargalos:** robôs mal integrados criavam pontos de estrangulamento. Um bloqueio em uma estação parava a linha inteira.
    - **Falhas em cascata:** sem pessoas no processo, pequenos problemas viravam grandes paradas.
- O próprio **Elon Musk** reconheceu publicamente que a automação excessiva foi um erro e que **os humanos são subestimados**.

### **Debate**

- O erro foi na **tecnologia** ou no **projeto** do sistema?
- A automação **substitui** o ser humano ou **complementa**?

> [!NOTE]
> **Lição:** automação sem projeto não gera eficiência, gera problema. A engenharia começa **antes** de programar qualquer CLP ou instalar qualquer robô.

---

## **O que Pode Falhar em uma Linha Automatizada**

| Falha | Consequência |
| --- | --- |
| **Atraso de comunicação** | A latência da rede compromete decisões em tempo real |
| **Erro de programação** | Uma lógica mal modelada gera comportamento inesperado |
| **Falha de sensor** | Um dado errado leva o CLP a uma decisão errada |
| **Incompatibilidade de rede** | Protocolos diferentes impedem a integração |

---

## **Etapas do Projeto de Automação**

1. **Definição do processo:** requisitos, condições de operação e restrições.
2. **Modelagem (GRAFCET):** as sequências e os estados do sistema.
3. **Programação do CLP:** traduzir a lógica para a linguagem adequada.
4. **Rede industrial:** escolher e configurar o protocolo de comunicação.
5. **Integração e testes:** validar tudo em condições reais.

> [!NOTE]
> **Importante:** pular uma etapa transforma engenharia em **improviso**, e a indústria não tolera improviso.

---

## **Visão Isolada x Visão Sistêmica**

| Visão isolada | Visão sistêmica |
| --- | --- |
| Cada componente é projetado sozinho ("só o CLP", "só o sensor") | Sensores, CLP, rede e SCADA são projetados **juntos** |
| Integração falha, retrabalho, sistema instável | Sistema coeso e funcional desde o início |

---

## **Programação do CLP**

- Programar um CLP é **traduzir um processo físico em lógica de controle**. A programação começa na **compreensão do processo**, e não na ferramenta.

| Linguagem | Indicada para |
| --- | --- |
| **Ladder (LD)** | Lógicas combinacionais e sequenciais simples. Intuitiva para quem vem da elétrica. |
| **Blocos de Função (FBD)** | Fluxo de dados e controle contínuo |
| **Texto Estruturado (ST)** | Cálculos, algoritmos e lógicas complexas |

- A linguagem importa, mas a **lógica** importa muito mais: lógica errada não tem linguagem que corrija.

### **Por que os Sistemas Falham**

- **Erro de modelagem:** o processo real não foi bem entendido antes de programar.
- **Lógica incompleta:** casos de exceção não foram tratados.
- **Integração desconsiderada:** componentes projetados isoladamente não funcionam juntos.

---

## **Redes Industriais**

| Tipo | Protocolos | Característica |
| --- | --- | --- |
| **Redes de campo (*fieldbus*)** | Modbus, Profibus, DeviceNet | Comunicação direta com sensores e atuadores |
| **Ethernet Industrial** | Profinet, EtherNet/IP | Velocidade da Ethernet com tempo real. Integra o chão de fábrica ao ERP. |

O CLP é o **centro** da arquitetura: recebe dados da rede, processa as decisões e envia comandos.

---

## **Indústria 4.0**

- **IoT Industrial (IIoT):** dispositivos conectados enviando dados continuamente.
- **Big Data e Analytics:** análise dos dados do chão de fábrica para otimizar processos.
- **Integração vertical** (da máquina ao ERP) e **horizontal** (entre plantas).
- **Decisão em tempo real** com base em dados ao vivo.

---

[← Revisão Geral](09-revisao-geral.md) | [📚 Sistemas Automatizados](../README.md) | [Redes Industriais e Protocolos →](11-redes-industriais-e-protocolos.md)
