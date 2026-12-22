# Tipos de Ameaças Cibernéticas: Como Funcionam, Impactos e Defesas

> 🔐 **Sistemas Computacionais e Segurança** · Aula 1 de 9  
> 📅 19/08/2025 · 👤 Inês Brosso  
> 📎 [Material da aula (PDF)](../materiais/aula-01-tipos-de-ameacas-ciberneticas-como-funcionam.pdf)

## Introdução à Sistemas Computacionais e Segurança

A disciplina foca em diversos aspectos da segurança, incluindo:

- Tipos de ameaças cibernéticas: como funcionam, impactos e defesas.
- Análise de riscos.
- Resiliência.
- Vulnerabilidades e ameaças.
- Normas de segurança como as da ISO 27000.

A segurança cibernética é representada visualmente por um triângulo e por pilares, destacando três conceitos principais: **Confidencialidade**, **Disponibilidade** e **Integridade**.

---

## **Aumento das Ameaças Cibernéticas**

As ameaças cibernéticas estão se tornando mais sofisticadas e prejudiciais para empresas e indivíduos. Esse aumento na complexidade dos ataques se deve, em grande parte, à falta de investimento adequado em tecnologias de cibersegurança, o que cria brechas para diferentes tipos de ataques, como:

- Malware.
- Phishing.
- Ataques zero-day.
- Ataques DDoS.
- Ameaças internas.

---

## **Tipos de Ameaças Cibernéticas**

### **1. Malware: Ransomware, Trojans e Spywares**

**O que é?**
Malware é um termo geral para qualquer software malicioso que é projetado para causar danos, roubar dados ou explorar sistemas. Existem vários tipos de malware, incluindo:

- **Ransomware**: Bloqueia o acesso a dados e sistemas, exigindo um resgate para restaurar o acesso.
- **Trojans (Cavalos de Troia)**: Programas que se disfarçam de softwares legítimos, mas que na verdade permitem o controle remoto do sistema por um invasor.
- **Spyware**: Monitora e coleta dados pessoais sem o seu consentimento, como senhas e informações bancárias.

**Impactos:**
Os impactos do malware podem ser devastadores.

- **Ransomware**: Pode paralisar uma organização inteira e resultar em grandes perdas financeiras. (Imagem de uma tela de ransomware presente no material)
- **Trojans**: Abrem caminho para outros malwares, facilitando o roubo de dados e o monitoramento.
- **Spyware**: Comprometem a privacidade, coletando informações sensíveis para fraudes e roubo de identidade.

**Como se proteger:**
Para se proteger, é fundamental adotar uma postura proativa e de segurança. As principais medidas são:

- Manter ferramentas de **antivírus/antimalware** sempre atualizadas.
- Realizar **backups regulares** dos dados, armazenando-os fora da rede principal.
- Ter **cautela com links** e anexos de fontes desconhecidas ou suspeitas.
- Manter todos os **softwares e sistemas atualizados** para corrigir falhas de segurança.

---

### **2. Ataques de Phishing e Engenharia Social**

**O que é?**
O phishing é uma técnica de engenharia social que busca enganar as pessoas para que divulguem informações sensíveis, como senhas e dados bancários. Geralmente, isso acontece através de e-mails ou mensagens falsas que se passam por fontes confiáveis para criar um senso de urgência e induzir a vítima a agir rapidamente.

**Impactos:**
Ataques de phishing podem levar a:

- **Roubo de credenciais**: O invasor pode obter logins e senhas para acessar contas pessoais e corporativas.
- **Fraudes financeiras**: Dados bancários roubados podem ser usados para fazer transações não autorizadas.
- **Acesso a sistemas críticos**: O phishing pode ser uma porta de entrada para outros malwares que comprometem a integridade de sistemas e informações confidenciais. (Imagem de um gráfico de pizza mostrando os tipos de phishing mais clicados, presente no material)

**Como se proteger:**
A melhor forma de se proteger é através de educação e boas práticas:

- **Educação contínua**: Treine funcionários para reconhecer e-mails e mensagens suspeitas.
- **Autenticação multifatorial (MFA)**: Use MFA para proteger contas e dificultar o acesso, mesmo que a senha seja roubada.
- **Verificação de fontes**: Sempre verifique a autenticidade de mensagens antes de clicar em links ou fornecer qualquer tipo de informação pessoal. (Imagem de um ataque de phishing presente no material)

---

### **3. Exploração de Vulnerabilidades e Zero-Days**

**O que é?**
Vulnerabilidades são falhas de segurança em softwares ou sistemas que podem ser exploradas por cibercriminosos. Um **zero-day** é uma vulnerabilidade que é desconhecida até mesmo pelo fabricante do software, o que a torna extremamente perigosa porque não há soluções ou patches de segurança disponíveis para proteção.

**Impactos:**
A exploração de vulnerabilidades e zero-days pode resultar em:

- **Acesso não autorizado**: Cibercriminosos podem ganhar controle sobre sistemas, redes e dados sigilosos.
- **Roubo de informações sensíveis**: Dados privados, como informações financeiras ou de clientes, podem ser acessados e roubados.
- **Prejuízos financeiros**: As falhas de segurança podem ser usadas para cometer fraudes financeiras e causar danos diretos à organização.

**Como se proteger:**
É crucial adotar práticas para mitigar esses riscos:

- **Atualizações e patches regulares**: Mantenha todos os sistemas e aplicativos atualizados para corrigir falhas de segurança conhecidas.
- **Testes de penetração**: Realize testes de segurança (pentests) regularmente para identificar e corrigir vulnerabilidades antes que sejam exploradas.
- **Ferramentas de detecção**: Use ferramentas de monitoramento de segurança para detectar atividades suspeitas relacionadas à exploração de vulnerabilidades.

---

### **4. Ataques DDoS (Distributed Denial of Service)**

**O que é?**
Ataques DDoS sobrecarregam um servidor ou site com um volume excessivo de tráfego, tornando-o inacessível para usuários legítimos. Isso é feito usando uma rede de dispositivos infectados (chamada de botnet) para gerar um grande número de solicitações simultâneas.

**Impactos:**
Os ataques DDoS podem causar:

- **Indisponibilidade de serviços**: Sites e serviços online podem ficar fora do ar, prejudicando a experiência do usuário e as operações da empresa.
- **Prejuízos financeiros**: A interrupção dos serviços pode resultar em grandes perdas financeiras, especialmente para e-commerces.
- **Desvio de recursos**: Ataques DDoS podem ser usados para distrair equipes de segurança enquanto outros ataques mais sérios acontecem em segundo plano.

**Como se proteger:**
Para mitigar ataques DDoS, adote as seguintes estratégias:

- **Balanço de carga**: Implemente tecnologias que distribuam o tráfego de forma eficiente entre os servidores, evitando a sobrecarga.
- **Redundância de infraestrutura**: Tenha sistemas de backup e uma infraestrutura redundante para garantir a continuidade do serviço em caso de ataque.

---

### **5. Ameaças Internas**

**O que é?**
Ameaças internas vêm de pessoas que têm acesso legítimo ao sistema, como funcionários ou parceiros. Esse tipo de ameaça pode ser intencional ou acidental e envolve roubo de dados, sabotagem ou uso indevido de credenciais. Elas são difíceis de detectar por causa do acesso autorizado dos envolvidos.

**Impactos:**
As ameaças internas podem resultar em:

- **Roubo de dados**: Informações confidenciais ou sensíveis podem ser roubadas ou vazadas.
- **Sabotagem de sistemas**: Funcionários descontentes podem comprometer sistemas importantes, causando danos à organização.
- **Comprometimento da privacidade**: Informações pessoais ou de clientes podem ser expostas ou usadas de forma indevida.

**Como se proteger:**
Para se proteger contra ameaças internas, é crucial adotar práticas de segurança e ferramentas de monitoramento:

- **Educação e treinamentos**: Garanta que todos os funcionários saibam como identificar riscos e seguir práticas de segurança para proteger dados e sistemas.
- **Autenticação Multifatorial (MFA)**: Adote MFA para reforçar a segurança em sistemas e contas corporativas.
- **Ferramentas de monitoramento**: Use soluções como o Security Operations Center (SOC) para monitorar e gerenciar eventos de segurança em tempo real.

---

## **Normas e Tecnologias de Segurança**

O material também menciona a importância de normas e tecnologias para fortalecer a segurança.

- **Normas ISO**: A ISO (International Organization for Standardization) oferece certificações de credibilidade, como a ISO 27000, que estabelece normas e práticas para a implementação de um Sistema de Gestão da Segurança da Informação (SGSI).
- **OWASP (Open Web Application Security Project)**: A OWASP é uma organização que trabalha para melhorar a segurança de software. A apresentação mostra as listas "OWASP Top Ten" de 2017 e 2021, que identificam os riscos mais críticos para a segurança de aplicações web.

---

---

[📚 Sistemas Computacionais e Segurança](../README.md) | [Arquitetura e Organização de Sistemas Computarizadores →](02-arquitetura-e-organizacao-de-sistemas.md)
