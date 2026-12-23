# Navegando no Cisco IOS

> 🌐 **Sistemas de Comunicação e Redes** · Aula 3 de 5  
> 📅 14/09/2026 · 👤 José Carmino, Maria Inês  
> 📎 [Material da aula (PKA)](../materiais/aula-03-navegando-no-cisco-ios.pka)

## **O que é o Cisco IOS**

- Todo dispositivo final e de rede precisa de um **sistema operacional**. Nos roteadores e switches da Cisco, esse sistema é o **Cisco IOS** (*Internetwork Operating System*).
- O sistema operacional é dividido em:
    - **Shell:** a interface com o usuário (onde digitamos os comandos).
    - **Kernel:** faz a comunicação entre o software e o hardware.
    - **Hardware:** a parte física do equipamento.
- No IOS a configuração é feita principalmente pela **CLI** (*Command-Line Interface*), que é uma interface de texto. Ela é mais leve e mais precisa que uma interface gráfica (GUI).

---

## **Formas de Acesso ao Dispositivo**

| Acesso | Como funciona | Quando usar |
| --- | --- | --- |
| **Console** | Cabo ligado direto na porta de console | Configuração inicial, ou quando a rede não está funcionando |
| **SSH** (*Secure Shell*) | Acesso remoto pela rede, com **criptografia** | Forma recomendada de acesso remoto |
| **Telnet** | Acesso remoto pela rede, **sem criptografia** | Não recomendado, pois usuário e senha passam em texto puro |

Para acessar pelo console, o PC precisa de um **programa de emulação de terminal** (como PuTTY ou Tera Term). No Packet Tracer, usamos a ferramenta **Terminal**, na aba **Desktop** do PC.

---

## **Modos de Comando do IOS**

Por segurança, o IOS separa os comandos em modos com níveis diferentes de permissão:

| Modo | Prompt | O que permite |
| --- | --- | --- |
| **EXEC do usuário** | `Switch>` | Apenas comandos básicos de consulta. Não altera nada. |
| **EXEC privilegiado** | `Switch#` | Todos os comandos de consulta e gerenciamento. É a porta de entrada para a configuração. |
| **Configuração global** | `Switch(config)#` | Altera a configuração do dispositivo como um todo |
| **Configuração de linha** | `Switch(config-line)#` | Configura o acesso por console, SSH ou Telnet |
| **Configuração de interface** | `Switch(config-if)#` | Configura uma porta ou interface específica |

> [!NOTE]
> **Dica:** o **prompt** sempre mostra em qual modo você está. O símbolo **>** indica o modo usuário e o **#** indica o modo privilegiado.

---

## **Navegando entre os Modos**

```
Switch> enable                  ! entra no modo EXEC privilegiado
Switch# configure terminal      ! entra no modo de configuração global
Switch(config)# line console 0  ! entra no modo de configuração de linha
Switch(config-line)# exit       ! volta um nível
Switch(config)# interface fastethernet 0/1
Switch(config-if)# end          ! volta direto para o modo privilegiado
Switch# disable                 ! volta para o modo usuário
```

- **`exit`:** volta **um** modo.
- **`end`** ou **Ctrl + Z:** volta direto para o **EXEC privilegiado**, de qualquer modo de configuração.

---

## **Estrutura dos Comandos e Ajuda**

Todo comando segue a estrutura: **comando** + **palavra-chave ou argumento**.

- Exemplo: em `ping 192.168.10.5`, o **comando** é `ping` e o **argumento** é o endereço IP.

O IOS tem uma ajuda embutida:

- **`?`** sozinho: lista todos os comandos disponíveis no modo atual.
- **`cl?`**: lista os comandos que começam com "cl".
- **`clock ?`**: lista o que pode vir depois do comando `clock`.

---

### **Atalhos Úteis**

| Atalho | Função |
| --- | --- |
| **Tab** | Completa o comando que está sendo digitado |
| **Seta para cima / para baixo** | Navega pelo histórico de comandos |
| **Ctrl + C** | Cancela o comando e sai do modo de configuração |
| **Ctrl + Shift + 6** | Interrompe um processo em andamento (como um `ping` longo) |
| **Espaço** | Avança uma página na saída de um comando longo (`--More--`) |

> [!NOTE]
> **Dica:** os comandos podem ser **abreviados**, desde que a abreviação não seja ambígua. Por exemplo, `conf t` funciona no lugar de `configure terminal`, e `en` no lugar de `enable`.

---

## **Configurando o Relógio**

Na atividade, um dos exercícios foi ajustar o relógio do switch, usando a ajuda do IOS para descobrir a sintaxe:

```
Switch# clock ?
Switch# clock set 15:00:00 14 Sep 2026
Switch# show clock
```

---

[← Representação de Redes](02-representacao-de-redes.md) | [📚 Sistemas de Comunicação e Redes](../README.md) | [Configurações Iniciais do Switch →](04-configuracoes-iniciais-do-switch.md)
