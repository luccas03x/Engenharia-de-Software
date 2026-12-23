# Explorando Vulnerabilidades em Aplicações

> 🕵️ **Hacker Ético** · Aula 6 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **OWASP Top 10**

- Lista da **OWASP** com os riscos mais críticos em aplicações web. É a principal referência para testar sites e APIs.
- Entre eles: **controle de acesso quebrado**, **falhas criptográficas**, **injeção**, **configuração incorreta** e **componentes vulneráveis**.

---

## **Injeção**

| Tipo | Como funciona |
| --- | --- |
| **SQL injection** | Dados digitados pelo usuário viram parte da **consulta SQL** |
| **Injeção de comandos** | A entrada é executada como comando do sistema operacional |

```text
Entrada: ' OR '1'='1
Consulta: SELECT * FROM usuarios WHERE login = '' OR '1'='1'
          → a condição é sempre verdadeira
```

> [!NOTE]
> **Defesa:** **consultas parametrizadas** (*prepared statements*) e validação de toda entrada. Nunca concatenar texto do usuário na consulta.

---

## **Autenticação e Autorização**

| Falha | Exemplo |
| --- | --- |
| **Sequestro de sessão** | Roubar o cookie de sessão de outro usuário |
| **Credenciais padrão ou fracas** | admin/admin |
| **IDOR** | Trocar o ID na URL (`/pedido/1001` → `/pedido/1002`) e ver dados de outra pessoa |
| **Escalada de privilégio** | Um usuário comum acessando funções de administrador |

---

## **Ataques no Navegador**

| Ataque | Descrição |
| --- | --- |
| **XSS refletido** | O script malicioso vem na própria requisição (um link) |
| **XSS armazenado** | O script fica salvo no site (ex.: um comentário) e roda para todos |
| **XSS baseado em DOM** | A falha está no JavaScript do lado do cliente |
| **CSRF** | Faz o navegador da vítima executar uma ação em um site em que ela está logada |
| **Clickjacking** | Esconde um botão real atrás de um elemento falso |

- **SSRF:** faz o **servidor** fazer requisições para destinos internos que o atacante não alcançaria.

---

## **Outras Falhas**

- **Directory traversal:** usar `../` para ler arquivos fora da pasta do site.
- **Inclusão de arquivos (LFI/RFI):** fazer a aplicação carregar um arquivo local ou remoto.
- **Configurações incorretas:** mensagens de erro detalhadas, listagem de diretórios, serviços de teste expostos.
- **Más práticas de código:** senhas no código-fonte, falta de tratamento de erros, bibliotecas desatualizadas.

---

## **Ferramentas**

| Ferramenta | Uso |
| --- | --- |
| **Burp Suite** | Proxy que intercepta e modifica as requisições |
| **OWASP ZAP** | Alternativa gratuita ao Burp, com scanner |
| **sqlmap** | Automatiza testes de SQL injection |
| **Gobuster / DirBuster** | Descobre diretórios e arquivos escondidos |

---

[← Explorando Redes Cabeadas e Sem Fio](05-explorando-redes-cabeadas-e-sem-fio.md) | [📚 Hacker Ético](../README.md) | [Segurança em Nuvem, Dispositivos Móveis e IoT →](07-seguranca-em-nuvem-dispositivos-moveis-e-iot.md)
