# Protegendo a Organização

> 🛡️ **Introdução à Cibersegurança** · Aula 4 de 5  
> ✅ Concluído em 13/11/2025 · 🏫 Cisco Networking Academy

## **Firewalls**

| Tipo | Como filtra |
| --- | --- |
| **Camada de rede** | Pelos endereços IP de origem e destino |
| **Camada de transporte** | Pelas portas e pelo estado da conexão |
| **Camada de aplicação** | Pelo tipo de aplicação ou serviço |
| **Proxy** | Intermedeia o acesso, filtrando o conteúdo |
| **Proxy reverso** | Fica na frente dos servidores web, protegendo-os |
| **NAT** | Esconde os endereços internos da rede |
| **Baseado em host** | Software no próprio computador |

---

## **Varredura de Portas**

- Uma **porta** identifica um serviço em um dispositivo (ex.: web na 80/443).
- Uma varredura (com o **Nmap**, por exemplo) mostra quais portas estão **abertas**, **fechadas** ou **filtradas**.
- Atacantes usam isso para encontrar alvos; administradores usam para **auditar** a própria rede.

---

## **Equipamentos de Segurança**

| Equipamento | Função |
| --- | --- |
| **Roteadores** | Funções básicas de firewall e filtragem |
| **Firewalls de nova geração** | Inspeção profunda de pacotes e controle de aplicações |
| **IPS** | Sistema de **prevenção** de intrusão: detecta e **bloqueia** o ataque |
| **VPN** | Túnel criptografado para acesso remoto seguro |
| **Proteção contra malware** | Filtros na rede e nos dispositivos |

### **Detectando Ataques em Tempo Real**

- **Ataque de dia zero:** explora uma falha que o fabricante ainda **não conhece**, então não existe correção.
- Por isso, é preciso **monitorar** a rede o tempo todo, e não só confiar em assinaturas de ataques conhecidos.

---

## **Abordagem Baseada em Comportamento**

### **Cyber Kill Chain**

As etapas de um ataque, segundo a Lockheed Martin:

1. **Reconhecimento:** coletar informações sobre o alvo.
2. **Armamento:** criar o exploit e o malware.
3. **Entrega:** enviar (e-mail, pendrive, site).
4. **Exploração:** executar o exploit.
5. **Instalação:** instalar o malware e um backdoor.
6. **Comando e controle:** controlar a máquina remotamente.
7. **Ações no objetivo:** roubar dados, sabotar, se espalhar.

> [!NOTE]
> **Ideia principal:** quanto **mais cedo** a cadeia for interrompida, menor o dano.

- **Segurança baseada em comportamento:** em vez de procurar assinaturas, procura **anomalias** (um usuário acessando servidores que nunca acessa, tráfego fora do horário).
- **Honeypot:** um sistema-isca para atrair e estudar atacantes.
- **NetFlow:** coleta informações sobre o fluxo de dados da rede para identificar comportamentos estranhos.

---

## **Resposta a Incidentes**

| Elemento | Função |
| --- | --- |
| **CSIRT** | Equipe que recebe, analisa e responde a incidentes |
| **Playbook de segurança** | Procedimentos prontos para cada tipo de incidente |
| **SIEM** | Coleta e correlaciona logs de toda a rede |
| **DLP** | Impede o vazamento de dados sensíveis |
| **Cisco ISE / TrustSec** | Controle de acesso à rede por função e política |

---

[← Protegendo seus Dados e sua Privacidade](03-protegendo-seus-dados-e-sua-privacidade.md) | [📚 Introdução à Cibersegurança](../README.md) | [O seu Futuro na Cibersegurança →](05-o-seu-futuro-na-ciberseguranca.md)
