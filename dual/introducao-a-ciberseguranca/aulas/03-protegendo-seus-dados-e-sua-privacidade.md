# Protegendo seus Dados e sua Privacidade

> 🛡️ **Introdução à Cibersegurança** · Aula 3 de 5  
> ✅ Concluído em 13/11/2025 · 🏫 Cisco Networking Academy

## **Protegendo os Seus Dispositivos**

| Medida | Por quê |
| --- | --- |
| **Firewall ligado** | Bloqueia acessos não autorizados |
| **Antivírus e antispyware** | Detecta e remove malware |
| **Sistema e apps atualizados** | Corrige vulnerabilidades conhecidas |
| **Bloqueio de tela** | Protege o dispositivo se for perdido ou roubado |

### **Rede Sem Fio em Casa**

- Trocar o **SSID** e a **senha padrão** do roteador.
- Usar criptografia **WPA2** ou **WPA3** (nunca WEP ou rede aberta).
- Desativar o **WPS** e manter o firmware do roteador atualizado.
- Em Wi-Fi público, evitar acessar dados sensíveis ou usar **VPN**.

---

## **Senhas**

| Senha fraca | Senha forte |
| --- | --- |
| Curta, palavra de dicionário | Longa (pelo menos 8 caracteres, idealmente bem mais) |
| Nome, data de nascimento | Mistura de maiúsculas, minúsculas, números e símbolos |
| A mesma em vários sites | **Uma diferente para cada serviço** |

- **Frase secreta** (*passphrase*): várias palavras juntas, mais fácil de lembrar e mais difícil de quebrar.
- **Gerenciador de senhas:** guarda todas as senhas com uma senha mestra.

### **Autenticação Multifator (MFA)**

Combina dois ou mais fatores:

| Fator | Exemplo |
| --- | --- |
| **Algo que você sabe** | Senha, PIN |
| **Algo que você tem** | Celular, token, cartão |
| **Algo que você é** | Digital, rosto |

> [!NOTE]
> **Importante:** mesmo que a senha vaze, o atacante não entra sem o segundo fator.

- **OAuth:** permite entrar em um site usando outra conta (Google, Facebook) **sem compartilhar a senha**.

---

## **Protegendo os Dados**

- **Criptografia:** transforma os dados em algo ilegível sem a chave (ex.: BitLocker, FileVault).
- **Backup:** cópias em outro lugar (HD externo, nuvem). A regra prática é ter pelo menos uma cópia **fora** do computador.
- **Apagar de verdade:** mandar para a lixeira não apaga. Para descartar um disco, é preciso sobrescrever os dados ou destruí-lo fisicamente.

---

## **Privacidade Online**

- **E-mail e navegador:** usar navegação privada quando necessário, mas sabendo que ela **não esconde** o acesso do provedor nem do site.
- **Redes sociais:** revisar configurações de privacidade e pensar antes de publicar localização, rotina e documentos.
- **Termos de serviço:** ver quais dados o serviço coleta e com quem compartilha.

### **Cenários Discutidos**

| Situação | Atitude segura? |
| --- | --- |
| Postar foto do cartão de embarque | **Não**: o código de barras tem dados da reserva |
| Usar a mesma senha no e-mail e no banco | **Não** |
| Clicar em link de "prêmio" recebido por SMS | **Não** |
| Ativar MFA no e-mail | **Sim** |

---

[← Ataques, Conceitos e Técnicas](02-ataques-conceitos-e-tecnicas.md) | [📚 Introdução à Cibersegurança](../README.md) | [Protegendo a Organização →](04-protegendo-a-organizacao.md)
