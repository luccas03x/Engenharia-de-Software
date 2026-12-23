# Ferramentas e Análise de Código

> 🕵️ **Hacker Ético** · Aula 10 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **Por que Programar**

- O pentester precisa **ler** exploits prontos (para saber o que eles fazem antes de rodar) e **escrever** scripts para automatizar tarefas.

### **Linguagens Mais Usadas**

| Linguagem | Uso típico |
| --- | --- |
| **Bash** | Automatizar comandos no Linux |
| **Python** | Scripts, exploits, ferramentas (a mais usada) |
| **PowerShell** | Automação e pós-exploração no Windows |
| **Ruby** | Módulos do Metasploit |
| **Perl / JavaScript** | Scripts antigos e ataques web (XSS) |

### **Conceitos Básicos**

- **Variáveis, listas e dicionários.**
- **Condicionais** (`if`) e **laços** (`for`, `while`).
- **Funções** e **bibliotecas** (ex.: `socket`, `requests` em Python).
- Leitura e escrita de **arquivos** e tratamento de **erros**.

```python
# Exemplo: verificar se algumas portas estão abertas em um host do laboratório
import socket

for porta in [22, 80, 443]:
    s = socket.socket()
    s.settimeout(1)
    aberta = s.connect_ex(("192.168.56.101", porta)) == 0
    print(porta, "aberta" if aberta else "fechada")
    s.close()
```

> [!NOTE]
> **Importante:** nunca rodar um exploit baixado da internet sem **ler o código** antes. Ele pode não fazer o que promete, ou até atacar a própria máquina.

---

## **Caixa de Ferramentas do Pentester**

| Categoria | Ferramentas |
| --- | --- |
| **Reconhecimento** | Nmap, theHarvester, Recon-ng, Maltego, Shodan |
| **Vulnerabilidades** | Nessus, OpenVAS, Nikto |
| **Web** | Burp Suite, OWASP ZAP, sqlmap, Gobuster |
| **Exploração** | Metasploit, searchsploit (Exploit-DB) |
| **Senhas** | Hydra (online), John the Ripper e Hashcat (offline) |
| **Redes** | Wireshark, tcpdump, Responder, Impacket |
| **Sem fio** | Aircrack-ng, Kismet |
| **Engenharia social** | SET, BeEF |
| **Pós-exploração** | Meterpreter, Mimikatz, PowerShell |

---

### **Fechamento do Curso**

- O curso termina com um exame final e prepara para certificações como **CompTIA PenTest+** e **CEH**.
- A lição principal: técnicas de ataque só são **éticas** com **autorização, escopo e responsabilidade**.

---

[← Relatório e Comunicação](09-relatorio-e-comunicacao.md) | [📚 Hacker Ético](../README.md)
