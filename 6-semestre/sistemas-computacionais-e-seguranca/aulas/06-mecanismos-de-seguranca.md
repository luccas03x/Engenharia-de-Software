# Mecanismos de Segurança

> 🔐 **Sistemas Computacionais e Segurança** · Aula 6 de 9  
> 📅 23/09/2025 · 👤 Inês Brosso  
> 📎 [Material da aula (PDF)](../materiais/aula-06-mecanismos-de-seguranca.pdf)

## Tipos de Redes

Atualmente, existem diferentes tipos de redes, como **redes cabeadas**, **redes sem fio**, **redes locais**, **redes externas** e **redes virtuais privativas**, entre outros.

Nomenclaturas como **LAN**, **MAN**, **WLAN**, **WMAN**, **WWAN**, **SAN** e **PAN** geralmente se fundem em apenas dois conceitos: **redes locais** e **redes remotas**.

---

### O que são Redes Locais (LAN)?

Uma **LAN** (Local Area Network), ou **rede local**, é um grupo de dispositivos de computação conectados em uma área localizada que geralmente compartilha uma conexão centralizada com a internet.

Uma rede local (**LAN**) conecta dispositivos que estão **fisicamente próximos uns dos outros** usando conectores como **roteadores** e **switches**. Ela permite que dispositivos troquem dados e se comuniquem com segurança em pequena escala.

**Componentes de uma LAN**:

- **Servidores.**
- **Estações.**
- **Sistema operacional.**
- **Dispositivos de rede LAN.**
- **Protocolos de comunicação.**

---

## Serviços de Rede

Os **serviços de rede** são **aplicações distribuídas**, capazes de executar em dois ou mais computadores que estão conectados por uma rede.

Os serviços de uma rede local (**LAN**) permitem a **comunicação** e o **compartilhamento de recursos** entre dispositivos conectados à rede, como computadores e impressoras. Estes serviços podem ser acessados de qualquer lugar em que o usuário esteja.

---

### Exemplos de Serviços de Rede

Alguns exemplos de serviços de rede incluem:

- **Serviços de diretórios**, como o Active Directory da Microsoft (AD) e **LDAP**.
- **Servidores** de arquivos, impressão, backup e atualização.
- Soluções de **acesso remoto (VPN)**.
- Serviços de **WEB**, **FTP** e **e-mail** (SMTP, IMAP, POP3).
- Programas computacionais que simulam um servidor Windows, como o **Samba**, que permite a gestão e o compartilhamento de arquivos em uma rede Microsoft.
- **Servidores Proxy**, como o **Squid**, que suporta HTTP, HTTPS, FTP e outros.
- **Servidores HTTP**, como o **Apache**, que oferece páginas e todos os recursos necessários para que os usuários possam acessar o espaço web.

---

### Exemplos de Protocolos

Alguns protocolos importantes são:

- **HTTP** (HyperText Transfer Protocol), para busca de páginas Web.
- **Telnet**, para terminais remotos em modo texto.
- **DHCP** (Dynamic Host Configuration Protocol), para buscar configurações de rede.
- **SNMP** (Simple Network Management Protocol), para monitoração de dispositivos de rede (roteadores, switches) e *hosts*.
- **NFS** (Network File System), para compartilhamento de arquivos em redes UNIX.

---

### Serviços por Camada (Modelo OSI/TCP-IP)

Os serviços de rede podem ser agrupados por camada:

- **Camada de Aplicação:** WWW, **HTTP**, **SMTP**, **Telnet**, **FTP**, **SSH**, NNTP, RDP, IRC, **SNMP**, **POP3**, **IMAP**, SIP, **DNS**, **PING**.
- **Camada de Transporte:** **TCP**, **UDP**, **RTP**, DCCP, SCTP.
- **Camada de Rede:** **IPv4**, **IPv6**, **IPsec**, **ICMP**.
- **Camada de Ligação Física:** **Ethernet**, Modem, **PPP**, FDDi.

---

## O que é Segurança de Rede?

A **segurança de rede** é a área da cibersegurança que se concentra na **proteção de redes e sistemas de computadores contra ameaças cibernéticas** e ataques cibernéticos internos e externos.

Objetivos Principais da Segurança de Rede:

1. **Impedir o acesso não autorizado** aos recursos da rede.
2. **Detectar e interromper ataques cibernéticos** e violações de segurança em andamento.
3. **Garantir que os usuários autorizados tenham acesso seguro** aos recursos de rede de que precisam, quando precisam.

---

### Riscos

À medida que as redes crescem em tamanho e complexidade, também aumenta o risco de ataques cibernéticos.

- Segundo o relatório *Cost of a Data Breach 2023* da IBM, **82% das violações de dados** (acesso não autorizado a informações confidenciais ou sensíveis) ocorreram nas organizações e **envolveram dados armazenados na nuvem**.
- O **custo médio global** de uma violação de dados é de **US$ 4,45 milhões**, e o custo médio de uma violação de dados nos Estados Unidos é mais do que o dobro desse valor: **US$ 9,48 milhões**.

---

### Sistemas de Segurança de Rede

Os sistemas de segurança de rede funcionam em **dois níveis**: **no perímetro** e **dentro da rede**.

- **No perímetro:** Os controles de segurança tentam **impedir que ameaças cibernéticas entrem** na rede.
- **Dentro da rede:** Controles são colocados em torno dos recursos internos, como *notebooks* e dados, para que, mesmo que os invasores entrem, eles não tenham liberdade total.

Esta estratégia de colocar vários controles entre *hackers* e possíveis vulnerabilidades é chamada de **"defesa em profundidade"**.

---

### Tipos de Tecnologias de Segurança de Rede

Para criar sistemas de segurança de rede, as equipes de segurança combinam as seguintes ferramentas:

| Tecnologia | Descrição |
| --- | --- |
| **Controle de Acesso à Rede (NAC)** | Atua como **guardião** (gatekeeper), **autenticando** (verificando quem o usuário afirma ser) e **autorizando** (concedendo permissão) os usuários para determinar quem é permitido na rede e o que podem fazer. Frequente é usado para impor políticas de **Controle de Acesso Baseado em Função (RBAC)**. Pode fazer **avaliações de risco** em *endpoints*, negando acesso a dispositivos com *software* anti-malware desatualizado ou configurações incorretas. |
| **Sistemas de Detecção e Prevenção de Intrusões (IDPSs)** | Implementados diretamente atrás de um *firewall* para **verificar o tráfego de entrada em busca de ameaças**. Evoluíram dos sistemas de Detecção de Intrusões (que apenas sinalizavam) e agora **respondem automaticamente** a possíveis violações (bloqueiam tráfego, redefinem conexão). São eficazes na detecção e bloqueio de ataques de **força bruta** e **negação de serviço (DoS/DDoS)**. |
| **Firewalls** | Software ou *hardware* que **impede a entrada ou saída de tráfego suspeito** de uma rede, permitindo a passagem de tráfego legítimo. Podem ser implantados nas **bordas** da rede ou **internamente** para dividir a rede em sub-redes menores (isolamento). |
| **Redes Privadas Virtuais (VPNs)** | **Protegem a identidade do usuário** **criptografando seus dados** e **mascarando seu endereço IP e localização**. Conectam-se a um servidor seguro que se conecta à Internet em nome do usuário. Ajudam funcionários remotos a acessar redes corporativas com segurança, mesmo por meio de conexões Wi-Fi públicas. |
| **Segurança de Aplicativos** | Etapas para proteger **aplicativos** e **APIs** contra invasores. Alvos comuns devido ao uso em funções comerciais importantes e dados confidenciais. Ferramentas comuns incluem **firewalls de aplicações web**, autoproteção de aplicações em tempo de execução, testes estáticos e dinâmicos de segurança de aplicações. |
| **Segurança de E-mail** | Ajuda a impedir ataques de **phishing** (vetor inicial mais comum, segundo IBM Security X-Force) e outras tentativas de comprometer contas. Inclui **filtros de spam**, **criptografia** e áreas de testes (*sandboxes*) para inspecionar anexos de e-mail em busca de *malware*. |

---

### Tecnologias de Segurança Relacionadas

Embora as ferramentas a seguir não sejam estritamente ferramentas de segurança de rede, os administradores de rede geralmente as usam para proteger áreas e recursos:

| Tecnologia | Descrição |
| --- | --- |
| **Prevenção contra Perda de Dados (DLP)** | Garante que **dados confidenciais não sejam roubados nem vazados acidentalmente**. Inclui políticas e tecnologias que **rastreiam fluxos de dados**, **criptografam** informações e **emitem alertas** sobre atividades suspeitas. |
| **Segurança de Endpoints** | Protege todos os dispositivos que se conectam a uma rede (*notebooks*, *desktops*, servidores, móveis, IoT) contra *hackers*. Inclui **software antivírus** , **soluções de detecção e resposta de endpoint (EDR)**, e **software de gerenciamento unificado de endpoints (UEM)**. |
| **Segurança na Web** | Soluções como **gateways seguros da web** bloqueiam o **tráfego malicioso da internet** e impedem que os usuários se conectem a sites e aplicações suspeitos. |
| **Segmentação de Rede** | Forma de **dividir grandes redes em sub-redes menores**, limitando a disseminação de *ransomwares* e *malwares* ao isolar uma sub-rede comprometida do restante. |
| **Segurança na Nuvem** | Protege *data centers*, aplicações e outros ativos de nuvem. Maioria são medidas padrão de segurança de rede (**firewalls, NACs, VPNs**) aplicadas a ambientes de nuvem. |
| **Análise de Comportamento de Usuários e Entidades (UEBA)** | Usa **análise comportamental** e **aprendizado de máquina** para sinalizar **atividades anormais** de usuários e dispositivos, ajudando a detectar ameaças internas e *hackers* que sequestraram contas. |

---

### Framework Zero Trust

As redes tradicionais eram centralizadas, e os sistemas de segurança visavam impedir que as ameaças violassem o **perímetro** da rede; uma vez dentro, o usuário era tratado como confiável.

Com a transformação digital e a adoção de **ambientes de nuvem híbrida**, as redes estão se tornando **descentralizadas**. Por isso, os controles baseados em perímetro são menos eficazes.

Muitas equipes estão migrando para *frameworks* de segurança de rede **Zero Trust** (Confiança Zero):

- A segurança **Zero Trust** coloca os controles de segurança em torno de **recursos individuais**, em vez de se concentrar no perímetro.
- Os usuários **nunca são implicitamente confiáveis**.
- Toda vez que um usuário tenta acessar um recurso, ele deve ser **autenticado e autorizado**, mesmo que já esteja na rede.
- Os usuários recebem apenas **acesso com privilégios mínimos**, e suas permissões são revogadas assim que a tarefa é concluída.
- A segurança **Zero Trust** baseia-se em **políticas de acesso granular**, **validação contínua** e dados de múltiplas fontes.

---

### Soluções de Segurança de Rede Corporativa

Uma abordagem de "defesa profunda" exige gerenciar vários controles de segurança separados. As plataformas de segurança de rede corporativa **simplificam o gerenciamento** ao integrar ferramentas diferentes e permitir o monitoramento a partir de um **único console**.

Plataformas comuns incluem:

- **Gerenciamento de Informações e Eventos de Segurança (SIEM)** : Coleta informações de ferramentas de segurança internas, agrega-as em um **log central** e **identifica anomalias**.
- **Orquestração, Automação e Resposta de Segurança (SOAR)** : Coleta e analisa dados, permitindo que as equipes definam e executem **respostas automatizadas** a ameaças cibernéticas.
- **Detecção e Resposta de Rede (NDR)** : Usa **IA** e **aprendizado de máquina** para monitorar o tráfego de rede e **detectar atividades suspeitas**.
- **Detecção e Resposta Estendidas (XDR)** : Arquitetura aberta que **integra ferramentas** e **unifica operações de segurança** em todas as camadas (usuários, *endpoints*, e-mail, aplicações, redes, nuvem e dados). Permite que soluções que não foram projetadas para trabalhar juntas interoperem na prevenção, detecção, investigação e resposta a ameaças.

---

## Princípios Fundamentais da Segurança de Redes de Comput.

Esses princípios são a base para proteger qualquer rede — seja doméstica, corporativa ou pública:

- **Confidencialidade:** Garante que **apenas pessoas autorizadas tenham acesso** às informações.
- **Integridade:** Assegura que os **dados não sejam alterados indevidamente** durante o armazenamento ou transmissão.
- **Disponibilidade:** Mantém os **sistemas e dados acessíveis** quando necessário, evitando interrupções.
- **Autenticidade:** Verifica se os **usuários ou dispositivos são realmente quem dizem ser**.
- **Não-repúdio:** Impede que alguém **negue ter realizado uma ação**, como enviar uma mensagem ou acessar um sistema.

Você pode ver esses princípios em ação em soluções como *firewalls*, **criptografia**, **autenticação multifator** e sistemas de detecção de intrusão.

---

## Como Gerenciar a Segurança de Redes

Gerenciar a segurança envolve uma combinação de **tecnologia**, **processos** e **pessoas**.

1. **Políticas de Segurança**
    - Defina **regras claras** sobre o uso da rede, acesso a dados e comportamento esperado dos usuários.
    - *Exemplo:* exigir senhas fortes e proibir o uso de dispositivos pessoais não autorizados.
2. **Controle de Acesso**
    - Use sistemas de **Gerenciamento de Identidade (IAM)** para garantir que cada usuário tenha acesso apenas ao que precisa.
    - Implemente **autenticação multifator (MFA)** para aumentar a segurança.
3. **Monitoramento Contínuo**
    - Utilize ferramentas como **IDS/IPS** (sistemas de detecção/prevenção de intrusão) para identificar atividades suspeitas.
    - Faça **auditorias regulares** e **análise de *logs***.
4. **Atualizações e Patches**
    - Mantenha todos os *softwares* e dispositivos **atualizados** para corrigir vulnerabilidades conhecidas.
5. **Treinamento de Usuários**
    - Eduque os colaboradores sobre boas práticas, como **identificar *phishing*** e **proteger senhas**.
6. **Plano de Resposta a Incidentes**
    - Tenha um **plano claro para lidar com ataques**, incluindo isolamento de sistemas, comunicação e recuperação.

---

## Ferramentas Essenciais para Segurança de Redes

A segurança de rede é um campo vasto, e há ferramentas poderosas que atuam em diferentes frentes.

| Ferramenta | Tipo / Função | Descrição |
| --- | --- | --- |
| **Wireshark** | Analisador de pacotes | Captura e **analisa tráfego de rede em tempo real**. Ideal para detectar anomalias. |
| **Snort** | IDS/IPS (Detecção/Prevenção de Intrusão) | **Detecta atividades maliciosas e ataques em tempo real**. |
| **Nmap** | Scanner de rede | **Mapeia redes**, **identifica *hosts* e portas abertas**. Ótimo para auditorias. |
| **Kali Linux** | Sistema para *pentest* (Teste de Penetração) | Inclui diversas ferramentas para **simular ataques e testar vulnerabilidades**. |
| **OpenVAS** | Scanner de vulnerabilidades | **Avalia sistemas** e gera relatórios detalhados sobre fraquezas. |
| **Metasploit** | Framework de testes de penetração | **Simula ataques reais** para validar a segurança da rede. |
| **Suricata** | IDS/IPS e analisador de tráfego | Detecta ameaças e **analisa pacotes com alta performance**. |
| **OSSEC** | HIDS (Detecção de intrusão baseada em *host*) | **Monitora *logs*** e **integridade de arquivos** em servidores. |
| **Arch Linux** | Sistema para *pentest* | Inclui diversas ferramentas para simular ataques e testar vulnerabilidades. |

---

### Como escolher a ferramenta certa?

- **Monitoramento contínuo** → Wireshark, Suricata, OSSEC.
- **Prevenção de ataques** → Snort, OpenVAS, Metasploit.
- **Auditoria e testes de segurança** → Nmap, Kali Linux.
- **Ambientes corporativos** → Combinação de IDS/IPS com scanners de vulnerabilidades.

---

---

[← Sistemas Operacionais](05-sistemas-operacionais.md) | [📚 Sistemas Computacionais e Segurança](../README.md) | [Análise de Riscos →](07-analise-de-riscos.md)
