# Coleta de Informações e Varredura de Vulnerabilidades

> 🕵️ **Hacker Ético** · Aula 3 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **Reconhecimento**

| Passivo | Ativo |
| --- | --- |
| **Não toca** no alvo diretamente | **Interage** com o alvo (envia pacotes) |
| Difícil de detectar | Pode ser detectado pelos sistemas de defesa |
| Fontes públicas (OSINT) | Varreduras de portas e serviços |

### **Reconhecimento Passivo (OSINT)**

| Fonte / ferramenta | O que revela |
| --- | --- |
| **Consultas DNS e Whois** | Domínios, servidores, responsáveis |
| **Google Dorks** | Arquivos e páginas expostos por buscas avançadas (`site:`, `filetype:`) |
| **Shodan** | Dispositivos conectados à internet e seus serviços |
| **Redes sociais e sites de vagas** | Nomes, cargos, tecnologias usadas pela empresa |
| **theHarvester, Recon-ng, Maltego** | Automatizam a coleta de e-mails, subdomínios e relações |
| **Certificados (crt.sh)** | Subdomínios registrados |

---

## **Reconhecimento Ativo com Nmap**

| Varredura | Como funciona |
| --- | --- |
| **Ping sweep** (`-sn`) | Descobre quais hosts estão ativos |
| **TCP connect** (`-sT`) | Completa o handshake TCP |
| **SYN scan** (`-sS`) | Envia só o SYN ("meia conexão"), mais discreto |
| **UDP** (`-sU`) | Varre portas UDP |
| **Versões** (`-sV`) | Identifica o serviço e a versão |
| **Sistema operacional** (`-O`) | Tenta identificar o SO |

```text
nmap -sS -sV 192.168.1.0/24
```

- **Enumeração:** depois de achar os serviços, levantar usuários, grupos, compartilhamentos, diretórios web etc.
- **Captura de pacotes:** ferramentas como o **Wireshark** para analisar o tráfego.

---

## **Varredura de Vulnerabilidades**

- Ferramentas automáticas comparam os serviços encontrados com bases de **vulnerabilidades conhecidas**.

| Tipo | Exemplo |
| --- | --- |
| **Rede e hosts** | Nessus, OpenVAS |
| **Aplicações web** | Nikto, OWASP ZAP |

### **Analisando os Resultados**

- **CVE:** identificador único de uma vulnerabilidade pública.
- **CVSS:** nota de **0 a 10** para a gravidade.
- **Falsos positivos:** nem tudo que o scanner aponta é real. É preciso **validar** manualmente.

> [!NOTE]
> **Cuidado:** varreduras podem **sobrecarregar** sistemas frágeis (impressoras, equipamentos industriais). Por isso o escopo e os horários importam.

---

[← Planejamento e Escopo do Teste de Invasão](02-planejamento-e-escopo-do-teste-de-invasao.md) | [📚 Hacker Ético](../README.md) | [Ataques de Engenharia Social →](04-ataques-de-engenharia-social.md)
