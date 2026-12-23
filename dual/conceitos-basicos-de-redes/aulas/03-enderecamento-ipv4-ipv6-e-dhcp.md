# Endereçamento IPv4, IPv6 e DHCP

> 🔌 **Conceitos Básicos de Redes** · Aula 3 de 5  
> ✅ Concluído em 27/11/2025 · 🏫 Cisco Networking Academy

**Módulos 8 a 11 do curso:** *The Internet Protocol*, *IPv4 and Network Segmentation*, *IPv6 Addressing Formats and Rules* e *Dynamic Addressing with DHCP*.

## **O Protocolo IP**

- O **MAC** identifica a placa de rede (endereço físico, local). O **IP** identifica o dispositivo **na rede** (endereço lógico), permitindo chegar a qualquer lugar da internet.

### **Estrutura do IPv4**

- **32 bits**, escritos em **4 octetos** decimais: `192.168.10.15`.
- Dividido em **parte de rede** e **parte de host**, definidas pela **máscara de sub-rede**.

| Endereço | Máscara | Prefixo | Rede | Host |
| --- | --- | --- | --- | --- |
| 192.168.10.15 | 255.255.255.0 | **/24** | 192.168.10 | .15 |

---

## **IPv4 e Segmentação**

### **Tipos de Transmissão**

| Tipo | Destino |
| --- | --- |
| **Unicast** | Um único host |
| **Broadcast** | Todos os hosts da rede (ex.: 192.168.10.255 em uma /24) |
| **Multicast** | Um grupo de hosts (faixa 224.0.0.0 a 239.255.255.255) |

### **Públicos x Privados**

| Faixa privada | Prefixo |
| --- | --- |
| 10.0.0.0 a 10.255.255.255 | 10.0.0.0/8 |
| 172.16.0.0 a 172.31.255.255 | 172.16.0.0/12 |
| 192.168.0.0 a 192.168.255.255 | 192.168.0.0/16 |

- Endereços **privados** são usados dentro das redes locais e **não são roteados** na internet.
- **Loopback:** `127.0.0.1`, o próprio computador.
- **APIPA (169.254.x.x):** atribuído automaticamente quando o computador **não consegue** um IP do DHCP.

### **Segmentação**

- Dividir uma rede grande em **sub-redes** menores: reduz o tráfego de broadcast, melhora o desempenho e a segurança, e organiza por departamento ou andar.

---

## **IPv6**

- O IPv4 tem cerca de **4,3 bilhões** de endereços, que **acabaram**. O **NAT** ajudou a adiar o problema.
- O IPv6 tem **128 bits**, escritos em **8 grupos hexadecimais** (*hextetos*).

```text
2001:0db8:0000:0000:0000:ff00:0042:8329
```

### **Regras para Abreviar**

1. Omitir os **zeros à esquerda** de cada grupo: `0db8` → `db8`.
2. Substituir **uma** sequência de grupos zerados por `::` (só uma vez por endereço).

```text
2001:db8::ff00:42:8329
```

- Convivência com o IPv4: **pilha dupla**, **tunelamento** e **tradução**.

---

## **Endereçamento Dinâmico com DHCP**

| Estático | Dinâmico (DHCP) |
| --- | --- |
| Configurado **manualmente** | Atribuído **automaticamente** |
| Servidores, impressoras, roteadores | Computadores e celulares |

### **Processo DORA**

```text
Cliente ── Discover ──► (broadcast) procura um servidor DHCP
Cliente ◄── Offer ───── servidor oferece um IP
Cliente ── Request ───► cliente aceita a oferta
Cliente ◄── Ack ─────── servidor confirma
```

- O DHCP entrega **IP**, **máscara**, **gateway padrão** e **DNS**, por um tempo determinado (**lease**).

---

[← Princípios de Comunicação, Meios e Camada de Acesso](02-principios-de-comunicacao-meios-e-camada-de-acesso.md) | [📚 Conceitos Básicos de Redes](../README.md) | [Gateways, ARP e Roteamento →](04-gateways-arp-e-roteamento.md)
