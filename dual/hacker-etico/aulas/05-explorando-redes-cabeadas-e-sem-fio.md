# Explorando Redes Cabeadas e Sem Fio

> 🕵️ **Hacker Ético** · Aula 5 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **Ataques a Redes Cabeadas**

### **Serviços e Protocolos**

| Alvo | Problema explorado |
| --- | --- |
| **SMB / NetBIOS** | Compartilhamentos e serviços do Windows mal configurados ou vulneráveis (ex.: EternalBlue) |
| **DNS** | **Envenenamento de cache**: o servidor passa a responder com endereços falsos |
| **SNMP** | Comunidades padrão (`public`) que revelam a configuração dos dispositivos |
| **SMTP** | Comandos que confirmam usuários válidos ou permitem *relay* aberto |
| **FTP** | Login anônimo e senhas trafegando em texto puro |

### **Ataques de Autenticação no Windows**

- **Pass-the-hash:** usar o **hash** da senha, sem precisar descobrir a senha.
- **Kerberoasting:** obter tickets do Kerberos para quebrar senhas de contas de serviço **offline**.

### **Ataques na Rede Local**

| Ataque | Como funciona |
| --- | --- |
| **ARP spoofing** | O atacante se passa pelo gateway e intercepta o tráfego (**on-path**) |
| **MAC spoofing** | Falsifica o endereço MAC |
| **VLAN hopping** | Pula para outra VLAN abusando de configurações de *trunk* |
| **DHCP starvation** | Esgota os endereços do servidor DHCP |
| **Servidor DHCP falso** | Distribui configurações maliciosas (gateway ou DNS do atacante) |

---

## **Ataques a Redes Sem Fio**

| Ataque | Descrição |
| --- | --- |
| **Rogue AP** | Ponto de acesso não autorizado conectado à rede |
| **Evil twin** | AP falso com o **mesmo nome** da rede legítima |
| **Desautenticação** | Derruba os clientes para capturar o *handshake* quando eles reconectam |
| **Quebra de WEP** | O WEP é quebrado em minutos: **não deve ser usado** |
| **Ataques ao WPA/WPA2** | Captura do *handshake* e ataque de dicionário na senha |
| **WPS** | O PIN de 8 dígitos pode ser descoberto por força bruta |
| **KRACK** | Falha no handshake do WPA2 |
| **Jamming** | Interferência que derruba o sinal |

### **Outras Tecnologias Sem Fio**

- **Bluetooth:** *bluejacking* (enviar mensagens não solicitadas) e *bluesnarfing* (roubar dados).
- **RFID e NFC:** clonagem de cartões e crachás.

> [!NOTE]
> **Ferramenta principal:** a suíte **Aircrack-ng** (captura e análise de redes Wi-Fi). Defesas: **WPA3**, senhas fortes, WPS desligado e monitoramento de APs não autorizados.

---

[← Ataques de Engenharia Social](04-ataques-de-engenharia-social.md) | [📚 Hacker Ético](../README.md) | [Explorando Vulnerabilidades em Aplicações →](06-explorando-vulnerabilidades-em-aplicacoes.md)
