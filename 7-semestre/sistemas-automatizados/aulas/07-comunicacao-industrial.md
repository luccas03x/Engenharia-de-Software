# Comunicação Industrial

> ⚙️ **Sistemas Automatizados** · Aula 7 de 11  
> 📅 07/04/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-07-comunicacao-industrial.pdf)

## **Um CLP Sozinho Resolve Tudo?**

- Não. Na indústria real, várias máquinas precisam trabalhar de forma **coordenada**.
- Elas precisam **trocar estados e comandos**, **compartilhar dados** e funcionar como **um sistema único**.

---

## **O que é Comunicação Industrial**

- É a troca estruturada de dados entre dispositivos de um ambiente automatizado, usando **protocolos padronizados** que garantem confiabilidade e velocidade.

| Conexão | Para quê |
| --- | --- |
| **CLP ↔ CLP** | Troca de estados e comandos entre controladores |
| **CLP ↔ IHM** | Interface homem-máquina, com os dados ao vivo para o operador |
| **CLP ↔ SCADA** | Supervisão e controle centralizado da planta |

### **Evolução da Automação**

```text
Controle local ──► Integração de ──► Supervisão ──► Indústria 4.0
(CLP isolado)      máquinas          SCADA          (dados, IA, IoT, nuvem)
```

---

## **Meios de Comunicação**

| Meio | Características |
| --- | --- |
| **Serial (RS-232 / RS-485)** | Tecnologia consolidada. O **RS-485** alcança até **1.200 m** e permite vários dispositivos no mesmo cabo. |
| **Ethernet Industrial** | Alta velocidade e muitos dados, com hardware robusto contra vibração, calor e interferência |
| **Sem fio (IoT)** | Sensores remotos sem cabo: Wi-Fi industrial, Zigbee, LoRaWAN |

---

## **Protocolos: o Idioma da Automação**

- **Protocolo** é o conjunto de regras que define como os dados são **formatados**, **transmitidos** e **interpretados**.
- Sem um protocolo comum, os dispositivos não se entendem, como duas pessoas falando idiomas diferentes.

| Protocolo | Características |
| --- | --- |
| **Modbus** | Aberto e simples, criado em **1979**. Muito usado em CLPs, inversores e sensores. Funciona via RS-485 ou TCP/IP. |
| **Profibus** | Padrão europeu de *fieldbus*, muito confiável em ambientes adversos |
| **Profinet** | Evolução do Profibus sobre **Ethernet**, em tempo real e alta velocidade |
| **EtherNet/IP** | Protocolo da **Rockwell** sobre TCP/IP, comum em linhas automotivas e alimentícias |

### **Mestre e Escravo**

- O **mestre** (*master*) inicia a comunicação e faz as requisições.
- Os **escravos** (*slaves*) respondem ao mestre.

---

## **Exemplo: Linha de Produção Integrada**

| Componente | Função |
| --- | --- |
| **CLP 1** | Controla o motor principal |
| **CLP 2** | Controla a esteira: velocidade, paradas e sensores |
| **Supervisório** | Mostra a linha inteira, registra dados e gera alarmes |

> [!NOTE]
> **Por que a comunicação importa:** se o CLP 2 não souber que o motor do CLP 1 está em falha, a esteira continua andando, as peças se acumulam e o produto e a segurança ficam em risco.

---

## **Comunicação dentro do Ladder**

- O Ladder continua sendo a base, mas passa a usar:
    - **Variáveis compartilhadas:** endereços de memória acessados por vários CLPs.
    - **Bits de comunicação:** indicam se a comunicação está ativa.
    - **Flags de status:** indicam erros, *timeouts* e confirmações.
- Um bit de saída no CLP mestre é **mapeado** como entrada no CLP escravo. Para a lógica, é como se fosse uma entrada física comum.

```text
CLP A: botão "Iniciar" ──► transmite pela rede ──► CLP B: aciona o motor
```

---

### **Dinâmica: Especialistas em Protocolos**

- Cada grupo pesquisou e apresentou uma tecnologia de comunicação (Modbus, Profibus, Profinet, EtherNet/IP etc.) para a turma.

---

[← Entradas e Saídas no CLP](06-entradas-e-saidas-no-clp.md) | [📚 Sistemas Automatizados](../README.md) | [Controle Supervisório e SCADA →](08-controle-supervisorio-e-scada.md)
