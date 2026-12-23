# Redes Industriais e Protocolos

> ⚙️ **Sistemas Automatizados** · Aula 11 de 11  
> 📅 26/05/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-11-redes-industriais-e-protocolos.pdf)

## **O Problema: Fabricantes Diferentes**

- Imagine uma planta com equipamentos **Siemens**, **Rockwell** e **Schneider** lado a lado. Cada um tem seus padrões internos.
- Sem um idioma comum, a comunicação falha. É aqui que entram os **protocolos de comunicação industrial**.

### **O que um Protocolo Define**

| Item | Significado |
| --- | --- |
| **Formato da mensagem** | Como os dados são estruturados: cabeçalho, conteúdo (*payload*), verificação (*checksum*) |
| **Tempo de resposta** | As janelas de tempo para enviar e confirmar, essencial em tempo real |
| **Acesso aos dados** | Quem pode ler e escrever, e quando |

---

## **Bloco 1: Redes Clássicas**

### **Modbus RTU**

- Serial, **simples** e muito **robusto**.
- Modelo **mestre-escravo**: um dispositivo pergunta, o outro responde.
- **Limitações:** comunicação sequencial e **não determinística** (não garante o tempo de resposta).
- Exemplo: um CLP consultando 10 sensores, um por vez, via RS-485.

### **Profibus**

- Resolve o problema do **tempo real determinístico**: a resposta chega em um tempo previsível.
- Usado em linhas com vários CLPs e em processos contínuos (petroquímica, papel, aço). Muito forte no ecossistema **Siemens**.

### **DeviceNet e CANopen**

Os dois são baseados no barramento **CAN**:

| DeviceNet | CANopen |
| --- | --- |
| Muito usado com **Allen-Bradley / Rockwell** | Mais **padronizado** e flexível (dicionário de objetos **CiA 301**) |
| Conecta sensores e atuadores direto ao CLP | Robótica, máquinas e automação embarcada |
| Alta imunidade a ruído | Maior interoperabilidade entre fabricantes |

---

## **Bloco 2: Ethernet Industrial**

- A **Ethernet comum** (TCP/IP) **não garante** que os pacotes cheguem em um tempo determinado, o que é inaceitável para controlar máquinas críticas.
- A **Ethernet Industrial** usa a mesma infraestrutura física, mas com protocolos adaptados para **tempo real**.

### **Profinet**

- A evolução do Profibus sobre Ethernet: mantém o determinismo com muito mais velocidade.
- Integra direto com sistemas de gestão (**MES** e **ERP**).

| Classe | Uso |
| --- | --- |
| **RT** (*Real-Time*) | Controle de processo padrão |
| **IRT** (*Isochronous Real-Time*) | Sincronismo para controle de movimento (*motion control*) |
| **PROFIsafe** | Integração com sistemas de segurança |

---

## **Bloco 3: IoT Industrial**

- **Antes:** o objetivo era **controlar** máquinas ("a máquina executou o comando?"). O dado ficava no chão de fábrica.
- **Agora:** o objetivo é **analisar dados em escala** ("o que os dados dizem sobre o processo?"). A informação precisa chegar à nuvem, ao ERP e aos painéis de gestão.

### **OPC UA**

- Cria uma camada **padronizada e segura** entre CLPs de fabricantes diferentes, SCADA, MES e ERP.
- Independente de plataforma e de fabricante.
- Modelo de dados **semântico** e orientado a objetos.
- Segurança nativa: **criptografia** e **autenticação**.

### **MQTT**

- Funciona no modelo **publicação/assinatura** (*pub/sub*): um dispositivo **publica** em um **tópico**, e quem **assina** o tópico recebe automaticamente.
- Muito **leve**, ideal para dispositivos simples e redes lentas.
- É a base de plataformas como **AWS IoT** e **Azure IoT Hub**.

> [!NOTE]
> **Atenção:** o MQTT **não** é para controle em tempo real. Ele serve para **transmitir dados** com eficiência.

### **OPC UA x MQTT**

Não são concorrentes, são **complementares**:

- O **OPC UA** coleta e **estrutura** os dados no chão de fábrica.
- O **MQTT** **transmite** esses dados para a nuvem.

---

## **Arquitetura da Indústria 4.0**

```text
          ┌──────────────────────────────┐
          │  Nuvem / análise de dados    │  ◄── MQTT
          ├──────────────────────────────┤
          │  Integração (SCADA, MES, ERP)│  ◄── OPC UA
          ├──────────────────────────────┤
          │  Controle: CLP               │  ◄── Profinet
          ├──────────────────────────────┤
          │  Campo: sensores e atuadores │  ◄── Modbus / Profibus
          └──────────────────────────────┘
```

---

## **Resumo dos Protocolos**

| Protocolo | Camada | Característica | Uso |
| --- | --- | --- | --- |
| **Modbus RTU** | Campo | Serial, mestre-escravo, simples | Sensores e inversores |
| **Profibus** | Campo / controle | Determinístico | Linhas de produção Siemens |
| **DeviceNet** | Campo | CAN, robusto | Equipamentos Allen-Bradley |
| **CANopen** | Campo / embarcado | CAN, padronizado | Robótica e máquinas |
| **Profinet** | Controle / TI | Ethernet em tempo real | Fábricas modernas |
| **OPC UA** | Integração | Semântico, seguro, multiplataforma | CLP → SCADA → ERP |
| **MQTT** | IoT / nuvem | Leve, publicação/assinatura | Monitoramento remoto |

---

### **Reflexão**

- Uma empresa que usa só Modbus e não integra os dados com outros sistemas está **automatizada** ou só **atrasada**, com processos manuais digitalizados?
- Automatizar sem conectar os dados é como ter uma **biblioteca sem catálogo**: a informação existe, mas não vira conhecimento.

---

[← Projeto de Sistemas Automatizados](10-projeto-de-sistemas-automatizados.md) | [📚 Sistemas Automatizados](../README.md)
