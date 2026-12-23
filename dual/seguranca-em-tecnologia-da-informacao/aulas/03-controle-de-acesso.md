# Controle de Acesso

> 🗝️ **Segurança em Tecnologia da Informação** · Aula 3 de 4  
> ✅ Concluído em 14/11/2025 · 🏫 Fundação Bradesco (Escola Virtual)

## **Acesso à Informação: Regras e Controle**

- **Controle de acesso** é garantir que cada pessoa acesse **só** o que precisa para o seu trabalho.

| Princípio | Significado |
| --- | --- |
| **Menor privilégio** | Dar apenas as permissões mínimas necessárias |
| **Necessidade de conhecer** | Acessar a informação só se ela for necessária para a tarefa |
| **Segregação de funções** | Uma pessoa sozinha não controla um processo crítico do início ao fim |

### **Físico x Lógico**

| Controle físico | Controle lógico |
| --- | --- |
| Protege o **ambiente** | Protege **sistemas e dados** |
| Catracas, crachás, fechaduras, câmeras | Senhas, permissões, firewalls, criptografia |

---

## **Acesso Lógico**

O acesso lógico passa por três etapas:

| Etapa | Pergunta | Exemplo |
| --- | --- | --- |
| **Identificação** | Quem é você? | Nome de usuário, e-mail |
| **Autenticação** | Prove que é você | Senha, token, biometria |
| **Autorização** | O que você pode fazer? | Ler, editar, excluir |

### **Fatores de Autenticação**

- **Algo que você sabe:** senha, PIN.
- **Algo que você tem:** celular, token, cartão.
- **Algo que você é:** impressão digital, rosto, íris.
- Usar dois ou mais fatores é a **autenticação multifator**.

---

## **Códigos Criptografados, Integridade e Autenticidade**

- **Criptografia** transforma a informação em um código ilegível que só pode ser lido com a **chave** certa.

| Tipo | Como funciona | Exemplo |
| --- | --- | --- |
| **Simétrica** | A **mesma chave** cifra e decifra | AES |
| **Assimétrica** | Um **par de chaves**: a pública cifra, a privada decifra | RSA |
| **Hash** | Gera um "resumo" fixo. Qualquer alteração muda o hash. Não tem volta. | SHA-256 |

### **Garantindo Integridade e Autenticidade**

- **Integridade:** comparar o **hash** do arquivo recebido com o original. Se for diferente, o arquivo foi alterado.
- **Assinatura digital:** o autor assina com a **chave privada** e qualquer um confere com a **chave pública**. Garante **autenticidade** e **não repúdio**.
- **Certificado digital:** documento eletrônico emitido por uma **Autoridade Certificadora** que liga uma chave pública a uma pessoa ou empresa (no Brasil, a **ICP-Brasil**).

> [!NOTE]
> **Resumindo:** a criptografia garante a **confidencialidade**, o hash garante a **integridade** e a assinatura digital garante a **autenticidade**.

---

[← Segurança em Redes](02-seguranca-em-redes.md) | [📚 Segurança em Tecnologia da Informação](../README.md) | [Computação em Nuvem e Engenharia Social →](04-computacao-em-nuvem-e-engenharia-social.md)
