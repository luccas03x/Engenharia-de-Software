# Gateways, ARP e Roteamento

> 🔌 **Conceitos Básicos de Redes** · Aula 4 de 5  
> ✅ Concluído em 27/11/2025 · 🏫 Cisco Networking Academy

**Módulos 12 a 14 do curso:** *Gateways to Other Networks*, *The ARP Process* e *Routing Between Networks*.

## **Gateways para Outras Redes**

- Cada rede tem uma **fronteira**. Para sair dela, os pacotes passam pelo **gateway padrão**: a interface do **roteador** na rede local.
- Se o destino está na **mesma rede**, o host envia direto. Se está **em outra rede**, envia para o gateway.

> [!NOTE]
> **Diagnóstico comum:** se o computador acessa a rede local mas **não acessa a internet**, um dos primeiros suspeitos é o **gateway padrão** errado ou ausente.

### **NAT**

- O roteador doméstico troca o IP **privado** dos dispositivos pelo IP **público** dado pelo provedor.
- Vários dispositivos da casa saem para a internet usando **um único IP público**.

---

## **O Processo ARP**

- Para entregar um quadro na rede local, o host precisa do **MAC** do destino. Ele conhece o IP, mas não o MAC.
- O **ARP** (*Address Resolution Protocol*) descobre o MAC a partir do IP.

```text
PC A: "Quem tem o IP 192.168.1.20? Responda para o MAC de A."   (ARP request, broadcast)
PC B: "Sou eu, meu MAC é 00-1A-2B-3C-4D-5E."                     (ARP reply, unicast)
```

- O resultado fica guardado na **tabela ARP** por um tempo (`arp -a` mostra a tabela).
- Se o destino está em outra rede, o host pede o MAC do **gateway**, e não do destino final.

### **Contenção de Broadcast**

- Broadcasts demais deixam a rede lenta. Os **roteadores não repassam broadcasts**, então dividir a rede em sub-redes **limita** o alcance deles.

---

## **Roteamento Entre Redes**

- O **roteador** liga redes diferentes e escolhe o **melhor caminho** para cada pacote, com base no IP de destino.

### **Tabela de Roteamento**

| Tipo de rota | Descrição |
| --- | --- |
| **Diretamente conectada** | Redes ligadas às interfaces do próprio roteador |
| **Remota** | Redes alcançadas através de outros roteadores (estáticas ou aprendidas por protocolos) |
| **Rota padrão** | Usada quando não há rota mais específica (normalmente, a saída para a internet) |

### **Switch x Roteador**

| Switch | Roteador |
| --- | --- |
| Camada 2 (enlace) | Camada 3 (rede) |
| Usa endereços **MAC** | Usa endereços **IP** |
| Conecta hosts na **mesma rede** | Conecta **redes diferentes** |
| Repassa broadcasts | **Bloqueia** broadcasts |

### **Montando uma LAN**

- No laboratório do curso (**Packet Tracer**), montamos uma rede com switch, roteador e PCs, configurando IPs e o gateway para que as redes se comunicassem.

---

[← Endereçamento IPv4, IPv6 e DHCP](03-enderecamento-ipv4-ipv6-e-dhcp.md) | [📚 Conceitos Básicos de Redes](../README.md) | [TCP, UDP, Serviços de Aplicação e Testes →](05-tcp-udp-servicos-de-aplicacao-e-testes.md)
