# Comunicação, Componentes e Rede Doméstica

> 🔌 **Conceitos Básicos de Redes** · Aula 1 de 5  
> ✅ Concluído em 27/11/2025 · 🏫 Cisco Networking Academy

**Módulos 1 a 4 do curso:** *Communication in a Connected World*, *Network Components, Types, and Connections*, *Wireless and Mobile Networks* e *Build a Home Network*.

## **Comunicação em um Mundo Conectado**

### **Tipos de Rede**

| Rede | Alcance |
| --- | --- |
| **LAN** | Rede local: casa, escritório, escola |
| **WAN** | Rede de longa distância, que liga LANs |
| **Internet** | A rede das redes, que ninguém "possui" sozinho |
| **Redes móveis** | Celulares, tablets e dispositivos que se conectam em movimento |

- A **Internet das Coisas (IoT)** coloca na rede objetos do dia a dia: TVs, câmeras, lâmpadas, eletrodomésticos.

### **Transmissão de Dados**

- Tudo é transmitido em **bits** (0 e 1), por três meios:

| Meio | Sinal |
| --- | --- |
| **Elétrico** | Pulsos de tensão em fios de cobre |
| **Óptico** | Pulsos de luz em fibra óptica |
| **Sem fio** | Ondas de rádio (micro-ondas, infravermelho) |

### **Largura de Banda x Throughput**

| Largura de banda | Throughput |
| --- | --- |
| A **capacidade** máxima do meio | A taxa **real** alcançada |
| Medida em bps, Kbps, Mbps, Gbps | Afetada por tráfego, tipo de dado e **latência** |

---

## **Componentes da Rede**

| Componente | Exemplos |
| --- | --- |
| **Dispositivos finais (hosts)** | Computadores, celulares, servidores, impressoras |
| **Dispositivos intermediários** | Switches, roteadores, access points |
| **Meios** | Cabos de cobre, fibra, ar (sem fio) |

### **Cliente-Servidor x Ponto a Ponto**

| Cliente-servidor | Ponto a ponto (P2P) |
| --- | --- |
| Servidores fornecem serviços, clientes pedem | Cada computador é cliente **e** servidor |
| Mais seguro e escalável | Simples e barato, para redes pequenas |

### **Opções de Conexão com o ISP**

- **Cabo**, **DSL**, **fibra** (FTTH), **celular** (4G/5G), **satélite** e, antigamente, discada.

---

## **Redes Sem Fio e Móveis**

| Tecnologia | Uso |
| --- | --- |
| **Celular (4G/5G)** | Voz e dados em longas distâncias |
| **Wi-Fi** | Rede local sem fio |
| **Bluetooth** | Curto alcance: fones, relógios, teclados |
| **GPS** | Localização por satélite |
| **NFC** | Pagamentos por aproximação |

---

## **Montando uma Rede Doméstica**

- O **roteador sem fio doméstico** junta várias funções: **roteador**, **switch** (portas LAN), **access point** e ponto de ligação com o ISP (porta WAN/Internet).

### **Frequências e Padrões Wi-Fi**

| Faixa | Características |
| --- | --- |
| **2,4 GHz** | Maior alcance, mas mais interferência (micro-ondas, Bluetooth) |
| **5 GHz** | Mais velocidade, menor alcance |

- Os padrões são da família **IEEE 802.11** (b, g, n, ac, ax/Wi-Fi 6).
- Na faixa de 2,4 GHz, os **canais 1, 6 e 11** não se sobrepõem.

### **Configurando o Roteador**

1. Trocar a **senha de administrador** padrão.
2. Definir o **SSID** (nome da rede).
3. Ativar a segurança **WPA2/WPA3** com uma senha forte.
4. Conectar e testar os dispositivos.

---

[📚 Conceitos Básicos de Redes](../README.md) | [Princípios de Comunicação, Meios e Camada de Acesso →](02-principios-de-comunicacao-meios-e-camada-de-acesso.md)
