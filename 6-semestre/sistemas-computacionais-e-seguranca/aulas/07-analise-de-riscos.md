# Análise de Riscos

> 🔐 **Sistemas Computacionais e Segurança** · Aula 7 de 9  
> 📅 30/09/2025 · 👤 Inês Brosso  
> 📎 [Material da aula (PDF)](../materiais/aula-07-analise-de-riscos.pdf)

## Introdução e Questionamentos

- Por que os SIs estão tão **vulneráveis** a destruição, erros e uso indevido?
- Qual o **valor empresarial** da segurança nos SIs?
- Quais são as **tecnologias e ferramentas** disponíveis para proteger a informação?

---

## Lições do Desastre de 11 de Setembro de 2001

### Impacto e Falhas no Controle

- Nem tudo está sob **controle**.
- Empresas inteiras foram destruídas.
- Muitos gestores de segurança mantinham *backup* dos *DataCenters*.
- A maioria das empresas mantinha seus *backups* **na torre ao lado** daquela em que trabalhavam.
- Com a destruição das Torres, os *backups* que continham a vida da empresa **desapareceram**.

---

### Ações Pós-Desastre

As empresas começaram a agir com a pergunta: "E se fosse na minha empresa?".

- **Investimento** em sistemas de proteção contra incêndio e cofres antichamas.
- **Planejamento para *backup* efetivo e eficiente**: fitas de *backup* enviadas para outras filiais, testes de recuperação de dados, contratos com fornecimento de Servidores e *DataCenter* de *backup*.

---

## Vulnerabilidade e Uso Indevido

Desafios Contemporâneos (Formato eletrônico X formato manual)

![](../imagens/aula-07-01.png)

- **A Internet é culpada pela vulnerabilidade?**
- É seguro se conectar a **redes sem fio** em aeroportos, bibliotecas ou outros locais públicos?
- Em 2000, a Amazon.com perdeu **224 mil dólares a cada hora** que ficou sem serviço devido ao ataque de um *hacker*.

---

### Ameaças

- **Ameaças externas:** *Software* mal intencionado , Crimes de informática.
- **Ameaças internas:** Funcionários (erros nas entradas dos sistemas) , Defeitos nos sistemas.

---

### Exemplo de Ameaça Externa: Ransomware

- Matéria Folha de São Paulo (Maio/2017): Ataque cibernético atingiu mais de **300 mil computadores no mundo**.
- **Ransomware:** Vírus que "sequestra" arquivos. Invasores pedem um **resgate** ou ameaçam destruir/compartilhar os arquivos.
- O *Ransomware* se aproveitou de uma vulnerabilidade do *Microsoft* que os usuários não haviam atualizado.

---

### Ameaça Interna: Bugs no Sistema

- *Bugs* sempre estão **presentes no *software***.
- Correções sucessivas **"deterioram"** o *software*.
- A **qualidade é comprometida**.

---

## Valor Empresarial da Segurança e Controle

### A Informação como Ativo

- A **INFORMAÇÃO é um ATIVO importante** para todas as organizações.
- **Importante:** Armazenar e gerenciar, compartilhar e **proteger a informação**.

---

### Riscos Legais

- Sistemas abrigam **informações confidenciais** (impostos, ativos financeiros, registros médicos e de desempenho profissional).
- Controle e segurança inadequados podem criar **sérios riscos legais**.
- As empresas precisam proteger seus próprios ativos de informação e também os de clientes, funcionários e parceiros de negócios.
- Se falharem, podem ter de gastar muito em um litígio por exposição ou roubo de dados.

---

## Prova Eletrônica e Perícia Forense Computacional

- **Ação Legal:** Pode ser pedido o fornecimento de acesso a informações que possam ser usadas como prova.
- **Perícia forense computacional:** É o procedimento **científico** de coleta, exame, autenticação, preservação e análise de dados mantidos em meios de armazenamento digital para que as informações possam ser usadas como **prova em juízo**.

---

### Desafios da Perícia

- Recuperar dados **sem prejudicar seu valor probatório**.
- Armazenar e administrar dados eletrônicos recuperados.
- Encontrar informações em um **grande volume de dados**.
- Apresentar as informações em juízo.

---

## Estrutura para Segurança e Controle

- **Controles gerais:** Controlam o projeto, a segurança e o uso de programas de computadores, além da segurança de arquivos de dados.
- **Controles de aplicação:** Controles específicos e exclusivos a cada aplicação computadorizada (ex: processamento de pedidos).
- **Avaliação de risco:** Determina o **nível de risco** para a empresa caso uma atividade ou um processo específico não sejam controlados adequadamente.
- **Política de segurança:** Declaração que estabelece a **hierarquia aos riscos de informação** e identifica metas de segurança aceitáveis, assim como os mecanismos para atingi-las.

Exemplo de Avaliação de Risco (Processamento de Pedidos Online)

| Exposição | Faixa de prejuízo/média (US$) | Probabilidade de ocorrência (%) | Prejuízo anual esperado (US$) |
| --- | --- | --- | --- |
| **Falta de energia** | 5.000-200.000 (**102.500**) | 30% | **30.750** |
| **Apropriação indébita** | 1.000-50.000 (**25.500**) | 5% | **1.275** |
| **Erro de usuário** | 200-40.000 (**20.100**) | 98% | **19.698** |

---

## Plano de Continuidade e Auditoria

- **Plano de recuperação de desastres:** Inclui estratégias para restaurar os **serviços de computação e comunicação** após uma interrupção.
- **Plano de continuidade dos negócios:** Concentra-se em como a empresa pode **restaurar suas operações** após um desastre.
- **Auditoria de sistemas de informação:** Avalia o **sistema geral de segurança** da empresa e identifica todos os controles que governam sistemas individuais de informação.

---

## Tecnologias e Ferramentas para Segurança em SI

- Gestão de identidade.
- Autenticação.
- Autenticação biométrica.
- **Firewall.**
- Sistemas de detecção de intrusão.
- **Software antivírus.**
- Criptografia.
- Certificados digitais.

---

## Garantia de Qualidade do Software

- Como melhorar a qualidade e a confiabilidade dos sistemas?
- Métricas de qualidade.
- Teste de *software.*

---

## Controles Gerais - Norma de Segurança

- **NBR ISO/IEC 17799** (2001) - Norma de segurança.
- Cobre os mais diversos tópicos da área de segurança, possuindo um grande número de controles e requerimentos que devem ser atendidos para garantir a segurança das informações de uma empresa.
- A **certificação** é uma forma clara de mostrar à sociedade que a empresa dá a segurança de suas informações e de seus clientes a importância que merecem.

---

### O que a norma ajuda a definir:

- O que proteger?
- Contra o que/quem proteger?
- Como reagir?
- Quem faz o quê?

---

## Conclusões

- A administração deve ser **responsável** pelo desenvolvimento de uma estrutura de controle e dos padrões de qualidade desejados.
- **Não existem sistemas 100% seguros**.
- É importante **planejar e realizar ações preventivas**.
- **Principais ameaças:** vírus, invasões, funcionários insatisfeitos e senhas.
- Há um aumento do uso da Internet como meio de fraudes e **vazamento de informação**.
- É necessária a **conscientização** dos executivos, a motivação dos usuários e a capacitação da equipe técnica.
- Há a necessidade de realizar **análise de riscos** e **revisar periodicamente a política de segurança**.

---

---

[← Mecanismos de Segurança](06-mecanismos-de-seguranca.md) | [📚 Sistemas Computacionais e Segurança](../README.md) | [IoT e IIoT →](08-iot-e-iiot.md)
