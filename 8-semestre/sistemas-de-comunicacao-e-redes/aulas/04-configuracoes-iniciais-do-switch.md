# Configurações Iniciais do Switch

> 🌐 **Sistemas de Comunicação e Redes** · Aula 4 de 5  
> 📅 28/09/2026 · 👤 José Carmino, Maria Inês  
> 📎 [Material da aula (PKA)](../materiais/aula-04-configuracoes-iniciais-do-switch.pka)

## **Por que fazer a configuração inicial**

- Um switch novo já funciona assim que é ligado: ele encaminha os quadros entre as portas sem nenhuma configuração. Porém, ele fica **sem nome** e **sem nenhuma proteção**, e qualquer pessoa com um cabo de console consegue alterar tudo.
- Por isso, a primeira coisa a fazer é:
    - Dar um **nome** ao dispositivo.
    - Proteger o acesso com **senhas**.
    - Colocar um **aviso** (banner) de acesso.
    - **Salvar** a configuração.

---

## **Nome do Dispositivo (Hostname)**

O nome padrão de todo switch Cisco é **Switch**. Em uma rede com vários equipamentos, isso causa confusão, então cada um deve ter um nome único.

```
Switch> enable
Switch# configure terminal
Switch(config)# hostname S1
S1(config)#
```

- O nome deve **começar com uma letra**, não pode ter **espaços** e deve terminar com uma letra ou número.

---

## **Protegendo o Acesso com Senhas**

### **1. Senha do Console**

Protege o acesso feito pelo cabo de console.

```
S1(config)# line console 0
S1(config-line)# password letmein
S1(config-line)# login
S1(config-line)# exit
```

- O comando **`login`** é o que faz o IOS **pedir** a senha. Sem ele, a senha fica configurada mas não é exigida.

### **2. Senha do Modo Privilegiado**

Protege a entrada no modo EXEC privilegiado (`enable`).

```
S1(config)# enable password c1$c0
S1(config)# enable secret itsasecret
```

- **`enable password`:** guarda a senha em **texto puro**.
- **`enable secret`:** guarda a senha **criptografada**. Se as duas existirem, o IOS usa a **enable secret**.

### **3. Senha das Linhas Virtuais (VTY)**

Protege o acesso remoto por Telnet ou SSH.

```
S1(config)# line vty 0 15
S1(config-line)# password cisco
S1(config-line)# login
```

---

## **Criptografando as Senhas**

Por padrão, as senhas do console e da VTY aparecem em texto puro no comando `show running-config`. Para esconder:

```
S1(config)# service password-encryption
```

> [!NOTE]
> **Importante:** o `service password-encryption` usa uma criptografia **fraca** (tipo 7). Ele serve para impedir que alguém leia a senha olhando por cima do ombro, mas não protege contra um atacante. Para a senha do modo privilegiado, o certo é sempre usar o **`enable secret`**.

---

## **Banner de Aviso (MOTD)**

O banner aparece para qualquer pessoa que tente acessar o dispositivo. Ele serve como **aviso legal** de que o acesso é restrito.

```
S1(config)# banner motd #Acesso restrito somente a pessoas autorizadas!#
```

- O caractere **`#`** é o **delimitador**: marca o início e o fim da mensagem. Pode ser qualquer caractere que não apareça no texto.

---

## **Salvando a Configuração**

O IOS trabalha com dois arquivos de configuração:

| Arquivo | Onde fica | Características |
| --- | --- | --- |
| **running-config** | Memória **RAM** | É a configuração em uso. **Perde tudo** se o equipamento for desligado. |
| **startup-config** | Memória **NVRAM** | É carregada quando o equipamento liga. **Não perde** os dados ao desligar. |

Para salvar a configuração atual:

```
S1# copy running-config startup-config
```

Para conferir:

```
S1# show running-config
S1# show startup-config
```

> [!NOTE]
> **Dica:** se você fizer uma alteração errada e ainda **não salvou**, é possível voltar à última configuração salva com o comando `reload`, que reinicia o equipamento.

---

[← Navegando no Cisco IOS](03-navegando-no-cisco-ios.md) | [📚 Sistemas de Comunicação e Redes](../README.md) | [Implementando a Conectividade Básica →](05-implementando-a-conectividade-basica.md)
