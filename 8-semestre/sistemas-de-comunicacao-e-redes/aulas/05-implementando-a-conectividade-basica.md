# Implementando a Conectividade Básica

> 🌐 **Sistemas de Comunicação e Redes** · Aula 5 de 5  
> 📅 12/10/2026 · 👤 José Carmino, Maria Inês  
> 📎 [Material da aula (PKA)](../materiais/aula-05-implementando-a-conectividade-basica.pka)

## **Endereçamento IP**

- Para que dois dispositivos se comuniquem em uma rede, cada um precisa de um **endereço IP** único.
- Um endereço **IPv4** tem **32 bits**, escritos em **4 octetos** decimais separados por ponto. Exemplo: `192.168.1.10`.
- Junto com o IP sempre vem a **máscara de sub-rede**, que indica qual parte do endereço identifica a **rede** e qual parte identifica o **host**. Exemplo: `255.255.255.0`.
- Para sair da rede local (por exemplo, para acessar a Internet), o dispositivo também precisa de um **gateway padrão**, que é o endereço do roteador.

---

## **Configurando o IP nos PCs**

Nos dispositivos finais, o IP pode ser configurado de duas formas:

- **Manual (estático):** o endereço é digitado à mão.
- **Automático (DHCP):** o dispositivo recebe o endereço de um servidor DHCP.

No Packet Tracer: clique no PC → aba **Desktop** → **IP Configuration** → selecione **Static** e preencha:

| Dispositivo | Endereço IP | Máscara de sub-rede |
| --- | --- | --- |
| PC1 | 192.168.1.10 | 255.255.255.0 |
| PC2 | 192.168.1.11 | 255.255.255.0 |
| S1 | 192.168.1.253 | 255.255.255.0 |
| S2 | 192.168.1.254 | 255.255.255.0 |

---

## **Configurando o IP no Switch (SVI)**

- Um switch não precisa de IP para encaminhar os dados entre as portas. Mas, para que ele seja **gerenciado remotamente** (por Telnet ou SSH), ele precisa de um endereço IP.
- Esse IP não fica em uma porta física, e sim em uma **interface virtual** chamada **SVI** (*Switch Virtual Interface*). Por padrão, todas as portas pertencem à **VLAN 1**, então configuramos a interface `vlan 1`.

```
S1> enable
S1# configure terminal
S1(config)# interface vlan 1
S1(config-if)# ip address 192.168.1.253 255.255.255.0
S1(config-if)# no shutdown
S1(config-if)# end
S1# copy running-config startup-config
```

> [!NOTE]
> **Importante:** as interfaces virtuais vêm **desativadas** por padrão. Sem o comando **`no shutdown`**, o IP fica configurado mas a interface não funciona.

---

## **Verificando a Configuração**

| Comando | Onde usar | O que mostra |
| --- | --- | --- |
| `show ip interface brief` | Switch / roteador | Lista das interfaces, com IP e estado (*up* / *down*) |
| `show running-config` | Switch / roteador | Toda a configuração atual |
| `ipconfig` | PC (Command Prompt) | IP, máscara e gateway do PC |

---

## **Testando a Conectividade com o Ping**

- O **ping** envia mensagens **ICMP Echo Request** para um endereço e espera uma **Echo Reply** de volta. Se a resposta chega, os dois dispositivos estão se comunicando.
- No PC: aba **Desktop** → **Command Prompt**:

```
C:\> ping 192.168.1.11
C:\> ping 192.168.1.253
```

- Também é possível testar a partir do switch:

```
S1# ping 192.168.1.10
```

> [!NOTE]
> **Dica:** é normal o **primeiro** pacote do ping falhar (*Request timed out*). Isso acontece porque, antes de enviar, o dispositivo precisa descobrir o endereço MAC do destino usando o protocolo **ARP**. Os pacotes seguintes respondem normalmente.

---

## **Resumo da Atividade**

1. Configurar o hostname e as senhas dos switches (revisão da aula anterior).
2. Configurar o IP, a máscara e o gateway dos PCs.
3. Configurar a interface **SVI** (`interface vlan 1`) dos switches com IP e `no shutdown`.
4. Salvar com `copy running-config startup-config`.
5. Testar a comunicação entre todos os dispositivos com `ping`.

---

[← Configurações Iniciais do Switch](04-configuracoes-iniciais-do-switch.md) | [📚 Sistemas de Comunicação e Redes](../README.md)
