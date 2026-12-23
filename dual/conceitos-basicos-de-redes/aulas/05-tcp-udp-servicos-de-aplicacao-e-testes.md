# TCP, UDP, Serviços de Aplicação e Testes

> 🔌 **Conceitos Básicos de Redes** · Aula 5 de 5  
> ✅ Concluído em 27/11/2025 · 🏫 Cisco Networking Academy

**Módulos 15 a 17 do curso:** *TCP and UDP*, *Application Layer Services* e *Network Testing Utilities*.

## **TCP x UDP**

| TCP | UDP |
| --- | --- |
| **Orientado a conexão** | **Sem conexão** |
| **Confiável**: confirma o recebimento e reenvia o que se perde | Não confirma nem reenvia |
| Entrega **em ordem** | Pode chegar fora de ordem |
| Mais lento | Mais rápido e leve |
| Web, e-mail, transferência de arquivos | Streaming, jogos online, VoIP, DNS |

### **Three-Way Handshake do TCP**

```text
Cliente ── SYN ──────► Servidor
Cliente ◄── SYN-ACK ── Servidor
Cliente ── ACK ──────► Servidor   (conexão estabelecida)
```

### **Números de Porta**

| Faixa | Tipo |
| --- | --- |
| **0 a 1023** | Portas **bem conhecidas** (serviços padrão) |
| **1024 a 49151** | Portas **registradas** |
| **49152 a 65535** | Portas **dinâmicas** (usadas pelo cliente) |

- **Socket** = IP + porta. Ex.: `192.168.1.10:51432` → `142.250.1.1:443`.
- `netstat` mostra as conexões abertas no computador.

---

## **Serviços da Camada de Aplicação**

| Serviço | Protocolo | Porta |
| --- | --- | --- |
| **Web** | HTTP / **HTTPS** | 80 / **443** |
| **Nomes de domínio** | DNS | 53 |
| **Transferência de arquivos** | FTP | 20 e 21 |
| **Acesso remoto** | Telnet (inseguro) / **SSH** | 23 / **22** |
| **Envio de e-mail** | SMTP | 25 |
| **Recebimento de e-mail** | POP3 / IMAP | 110 / 143 |
| **Endereçamento automático** | DHCP | 67 e 68 |

### **DNS**

- Traduz **nomes** (www.exemplo.com) em **endereços IP**.
- É **hierárquico**: servidores raiz → domínios de topo (.com, .br) → domínios da empresa.

### **POP3 x IMAP**

- **POP3:** baixa os e-mails e normalmente apaga do servidor.
- **IMAP:** mantém os e-mails no servidor e **sincroniza** entre vários dispositivos.

> [!NOTE]
> **Telnet x SSH:** os dois dão acesso remoto ao terminal, mas o **Telnet envia tudo em texto puro**, inclusive a senha. O **SSH** criptografa a sessão.

---

## **Utilitários de Teste**

| Comando | Para quê |
| --- | --- |
| `ipconfig` / `ipconfig /all` (Windows), `ip a` (Linux) | Ver IP, máscara, gateway, DNS e MAC |
| `ping` | Testar se um host responde (usa ICMP) |
| `tracert` (Windows) / `traceroute` (Linux) | Ver o **caminho** (os roteadores) até o destino |
| `nslookup` | Consultar o DNS |
| `netstat` | Ver conexões e portas abertas |

### **Roteiro de Diagnóstico**

1. `ipconfig`: o computador tem um IP válido? (169.254.x.x = problema no DHCP)
2. `ping` no **gateway**: a rede local funciona?
3. `ping` em um IP da internet (ex.: 8.8.8.8): a saída para a internet funciona?
4. `ping` em um **nome** (ex.: google.com): se o IP funciona e o nome não, o problema é o **DNS**.
5. `tracert`: onde o caminho para.

---

[← Gateways, ARP e Roteamento](04-gateways-arp-e-roteamento.md) | [📚 Conceitos Básicos de Redes](../README.md)
