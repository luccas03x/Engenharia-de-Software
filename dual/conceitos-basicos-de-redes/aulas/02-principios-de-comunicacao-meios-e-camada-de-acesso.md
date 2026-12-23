# Princípios de Comunicação, Meios e Camada de Acesso

> 🔌 **Conceitos Básicos de Redes** · Aula 2 de 5  
> ✅ Concluído em 27/11/2025 · 🏫 Cisco Networking Academy

**Módulos 5 a 7 do curso:** *Communication Principles*, *Network Media* e *The Access Layer*.

## **Princípios da Comunicação**

- Para duas pessoas conversarem, é preciso uma **origem**, um **destino** e um **canal**. Nas redes é igual, e as **regras** da conversa são os **protocolos**.

### **O que os Protocolos Definem**

| Regra | Exemplo |
| --- | --- |
| **Formato da mensagem** | Cabeçalho, dados, trailer |
| **Tamanho** | Mensagens grandes são divididas em partes menores |
| **Temporização** | Controle de fluxo e tempo de espera pela resposta |
| **Codificação** | Como os bits viram sinais elétricos, luz ou ondas |
| **Opções de entrega** | **Unicast** (um), **multicast** (um grupo) ou **broadcast** (todos) |

### **Padrões**

- Garantem que equipamentos de **fabricantes diferentes** funcionem juntos.
- Organizações: **IEEE** (Ethernet e Wi-Fi), **IETF** (protocolos da internet, RFCs), **ISO** (modelo OSI).

---

## **Modelos de Comunicação**

| Camada OSI | Camada TCP/IP | Exemplos |
| --- | --- | --- |
| 7 - Aplicação | | |
| 6 - Apresentação | **Aplicação** | HTTP, DNS, DHCP, FTP |
| 5 - Sessão | | |
| 4 - Transporte | **Transporte** | TCP, UDP |
| 3 - Rede | **Internet** | IP, ICMP |
| 2 - Enlace | **Acesso à rede** | Ethernet, Wi-Fi |
| 1 - Física | | Cabos, sinais |

> [!NOTE]
> **Diferença:** o **OSI** é um modelo de **referência** (bom para estudar e diagnosticar). O **TCP/IP** é o modelo que a internet **realmente usa**.

---

## **Meios de Rede**

| Meio | Características |
| --- | --- |
| **Par trançado (UTP)** | O mais comum em LANs. Conector **RJ-45**, categorias Cat 5e, Cat 6... |
| **Coaxial** | Usado em TV a cabo e internet por cabo |
| **Fibra óptica** | Luz. Imune a interferência eletromagnética, longas distâncias e altíssima velocidade |
| **Sem fio** | Ondas de rádio. Sujeito a interferência e a questões de segurança |

### **Cabos Ethernet**

- **Direto** (*straight-through*): liga dispositivos **diferentes** (PC ↔ switch).
- **Cruzado** (*crossover*): liga dispositivos **iguais** (switch ↔ switch). Hoje a maioria dos equipamentos detecta isso sozinha (**auto-MDIX**).

---

## **A Camada de Acesso**

### **Encapsulamento**

- Cada camada adiciona suas informações aos dados antes de enviar:

```text
Dados ──► Segmento (TCP/UDP) ──► Pacote (IP) ──► Quadro (Ethernet) ──► Bits
```

### **Quadro Ethernet**

| Campo | Função |
| --- | --- |
| **Preâmbulo** | Sincronização |
| **MAC de destino** | Para quem vai |
| **MAC de origem** | Quem enviou |
| **Tipo** | Qual protocolo está dentro (ex.: IPv4) |
| **Dados** | O pacote |
| **FCS** | Verificação de erros |

- O **endereço MAC** tem **48 bits**, escrito em hexadecimal (ex.: `00-1A-2B-3C-4D-5E`), e vem gravado na placa de rede.

### **Switches**

- Trabalham na **camada de acesso**, conectando os hosts.
- Aprendem quais MACs estão em cada porta (tabela **MAC**) e enviam o quadro **só para a porta certa**.
- Um quadro de **broadcast** é enviado para todas as portas: todos os hosts ligados formam um **domínio de broadcast**.

---

[← Comunicação, Componentes e Rede Doméstica](01-comunicacao-componentes-e-rede-domestica.md) | [📚 Conceitos Básicos de Redes](../README.md) | [Endereçamento IPv4, IPv6 e DHCP →](03-enderecamento-ipv4-ipv6-e-dhcp.md)
