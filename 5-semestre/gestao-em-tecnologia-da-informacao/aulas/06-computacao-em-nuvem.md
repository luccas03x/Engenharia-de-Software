# Computação em Nuvem

> 🏢 **Gestão em Tecnologia da Informação** · Aula 6 de 15  
> 📅 28/03/2025 · 👤 Maria Inês  
> 📎 [Material da aula (PDF)](../materiais/aula-06-computacao-em-nuvem.pdf)

## Cloud Computing

Modelo que permite **acesso universal, conveniente** e **sob demanda**, através da rede, a um conjunto **compartilhado** de recursos computacionais configuráveis (por exemplo: redes, servidores, armaze-namento, aplicações e serviços), que podem ser **rapidamente provisionados e disponibilizados** com o **mínimo de esforço de gerenciamento** ou de **interação** com o provedor de serviços.

**1) Nuvem (*cloud*):**

> Refere-se a um **ambiente distinto de TI** projetado com o propósito de **provisionar** recursos de TI **escaláveis** e mensuráveis, com fronteiras delimitadas e acessados remotamente. O termo originou-se como uma metáfora à Internet, a qual é, em sua essência, uma rede de redes provendo acesso remoto a um conjunto de recursos de TI descentralizados.
> 

**2) Serviços na nuvem (*cloud services*):**

> A partir da definição do IDC, deriva-se que são quaisquer **serviços e soluções entregues e consumidos em tempo real**, localizados na nuvem e **acessados remotamente**, comumente pela Internet, tais como serviços de compras, bancos, colaboração, etc. Os consumidores não estão explicitamente comprando “computação em nuvem”, mas “serviços na nuvem” providos por ambientes de computação em nuvem.
> 

**3) Computação em nuvem (*cloud computing*):**

> De acordo com o IDC, é “o ambiente de TI – envolvendo todos os **elementos da “pilha” de TI** e produtos de rede (e serviços de suporte) – que permite o desenvolvimento, entrega e consu-mo de serviços na nuvem”, de maneira escalável e elástica. Envolve um framework e vocabu-lário voltados ao domínio de TI.
> 

**4) Serviços de computação em nuvem (*cloud computing services*):**

> São serviços que abrangem o provimento de computação em nuvem, com todas suas caracte-rísticas.
> 

---

### Características

**1) Auto-provisionamento sob demanda (“on demand self-service”)**

> O consumidor pode ter a iniciativa de **provisionar recursos na nuvem, e ajustá-los de acordo com as suas necessidades ao decorrer do tempo, de maneira automática,** sem a necessidade de interação com cada provedor de serviços.
> 

**2) Acesso amplo pela rede (“broad network acess”)**

> Os recursos da nuvem estão disponíveis para **acesso pela rede por diferentes dispositivos** (tais como: estações de trabalho, tablets e smartphones) através de mecanismos padrões.
> 

**3) Compartilhamento através de pool de recursos (“resource pooling”)**

> Os recursos computacionais do provedor são agrupados **para servir a múltiplos consumidores** (modelo multi-tenant), com recursos físicos e virtuais sendo alocados e realocados dinamica-mente, de acordo com a demanda dos seus consumidores. Há uma ideia geral de **indepen-dência de localização, uma vez que o cliente geralmente não possui controle ou conheci-mento sobre a localização exata dos recursos providos**. No entanto, é possível especificar este local em um nível mais alto de abstração (por exemplo: país, estado, ou data center).
Os serviços são concebidos como um padrão, com a finalidade de atender à demanda de vários consumidores de maneira compartilhada, **não sendo focados em necessidades cus-tomizadas de um único consumidor**.
> 

**4) Rápida elasticidade**

> Os recursos podem ser elasticamente provisionados e liberados, e, em alguns casos, de manei-ra automática, adaptando-se à demanda. Do ponto de vista do consumidor, os recursos dispo-níveis para provisionamento parecem ser ilimitados, podendo ser alocados a qualquer hora e em qualquer volume.
> 

**5) Serviços medidos por utilização (“measured services”)**

> Os serviços de computação em nuvem automaticamente controlam e otimizam a utilização de recursos, **através de mecanismos de medição** utilizados em nível de abstração associado ao tipo de serviço utilizado (por exemplo: armazenamento, processamento, largura de banda, e contas de usuário ativas). **A utilização dos recursos pode ser monitorada, controlada e repor-tada, fornecendo transparência tanto para provedores como para consumidores**. Portanto, a precificação, se houver, será balizada pelo uso dos serviços.
> 

---

### Vantagens do uso de Nuvem

**1) Redução do custo de infraestrutura e serviços de TI**

> O benefício mais significativo vem de hospedar aplicações em infraestrutura em nuvem devido à redução de custos de capital (***capital expenditure-Capex***) e custos operacionais (operacional ***expenditure Opex***).
> 

**2) Otimização da produtividade da equipe de TI**

> A mudança para a nuvem, ao acelerar o desenvolvimento e a implantação de aplicações, bem como automatizar o seu gerenciamento, **torna a equipe de TI mais produtiva e capaz de melhorar o suporte de operações de missão crítica**.
> 

**3) Melhoria da produtividade do usuário final**

> Os usuários finais beneficiaram-se de **menor indisponibilidade do serviço e recuperação mais rápida**, reduzindo o tempo de inatividade economizando expressivos recursos de cada aplica-tivo por ano.
> 

**4) Aumento de Benefícios do negócio**

> Muitas das empresas estão empregando soluções em nuvem para possibilitar **novos modelos de negócios e suportar aplicações de geração de receita, atingindo um maior número de
usuários/clientes.**
> 

**5) Melhorar capacidade de resposta**

> Computação em nuvem fornece serviços flexíveis e escaláveis que podem ser implementados rapidamente para fornecer às organizações a capacidade de responder a mudanças de requisitos e a períodos de picos.
> 

**6) Ciclo mais rápido de inovação**

> No ambiente de nuvem, a inovação é tratada muito mais rápido do que dentro da empresa. O gerenciamento de patches e atualizações para novas versões tornam-se mais flexíveis.
> 

**7) Redução do tempo para implementação**

> Computação em nuvem oferece poder de processamento e capacidade de armazenamento de dados conforme a necessidade, quase em tempo real.
> 

**8) Resiliência**

> Computação em nuvem pode fornecer um ambiente altamente resiliente e reduzir o potencial de falha e o risco de downtime.
> 

---

## Modelo de Computação em Nuvem

**1) Modelo baseado na forma de implantação**

> A nuvem pode ser pública, privada, híbrida, ou comunitária.
> 

**2) Modelo baseado na arquitetura dos serviços disponibilizados pela nuvem**

> A arquitetura pode ser **Infraestrutura como Serviço** (*Infrastructureas a Service-IaaS*), **Platafor-ma como Serviço** (*Platform as a Service-PaaS*), **Software como Serviço** (*Software as a Service-SaaS*).
> 

---

### Tipos de Nuvem

- **Nuvem Pública:** A sua propriedade, gerenciamento e operação podem ser de uma empresa, **uma instituição acadêmica, uma organização do governo, ou de uma combinação desses**.
- **Nuvem Privada:** A infraestrutura de nuvem privada está disponível para **uso exclusivo por uma única organização**. Sua utilização, gerenciamento e operação podem ser feitos pela própria
organização, terceiros, ou por uma combinação dos dois, e pode estar localizada em suas dependências ou fora delas. No entanto, o cliente terá controle sobre sua localização geográfica, o que a faz tornar atrativa para dados ou sistemas com restrições de acesso ou
que são de missão crítica.
- **Nuvem Comunitária:** A infraestrutura de nuvem comunitária **está disponível para uso exclusivo de uma comunidade específica formada por organizações que possuem interesses e preocu-pações em comum** (por exemplo: requisitos de segurança e conformidade). Sua utilização, ge-renciamento e operação podem ser feitos por uma ou várias das organizações pertencentes à co-munidade, por terceiros, ou por uma combinação deles.
- **Nuvem Híbrida:** A infraestrutura de nuvem é uma **composição de duas ou mais infraestruturas de nuvem (privada, comunitária, ou pública)**, interligadas por tecnologias padronizadas ou
proprietárias que permitem portabilidade de aplicações e de dados entre as nuvens.

O CSA define algumas características que auxiliam a diferenciar os tipos de nuvem, resumidos na tabela abaixo:

| Tipo de Nuvem | Gerenciada por | Propriedade da Infraestrutura | Localização da Infraestrutura | Forma de acesso e consumo |
| --- | --- | --- | --- | --- |
| Pública | Terceiros | Terceiros | Fora das dependências | Compartilhado |
| Virtual privada | Organização ou terceiros | Organização ou terceiros | Fora das dependências | Dedicado |
| Privada | Organização ou terceiros | Organização ou terceiros | Dentro das dependências | Dedicado |
| Híbrida | Tanto organização como terceiros | Tanto organização como terceiros | Tanto dentro como fora das dependências | Tanto dedicado como compartilhado |

---

### Modelo de Nuvem

**Software como Serviço (*Software as a service* - SaaS):**

> São as aplicações do fornecedor executadas em uma infraestrutura de nuvem (conforme as cinco características de computação em nuvem), disponíveis ao consumidor. As aplicações podem ser acessadas por vários dispositivos clientes, tais como um navegador web ou um software cliente. O consumidor não gerencia nem controla a infraestrutura da nuvem associada ao serviço, incluindo rede, servidores, sistemas operacionais, armazenamento, ou mesmo recursos individuais da aplicação. Para este último, há a possível exceção de restritas configurações de aplicação, específicas a usuário.
> 

**Plataform como Serviço (*Platform as a service* - PaaS):**

> O recurso fornecido ao consumidor **são linguagens de programação, bibliotecas, serviços e ferramentas de suporte ao desenvolvimento de aplicações, para que o consumidor possa implantar, na infraestrutura da nuvem, aplicativos criados ou adquiridos por ele**. O consumi-dor não gerencia nem controla a infraestrutura subjacente da nuvem (rede, servidores, sistema operacional, banco de dados ou armazenamento), mas tem controle sobre as aplicações implantadas e possivelmente sobre as configurações do ambiente que hospeda as aplicações.
> 

**Infraestrutura como Serviço (*Infrastructure as a service* - IaaS):**

> É o provisionamento de processamento, armazenamento, comunicação de rede e outros recursos de computação fundamentais pelo fornecedor, nos quais o consumidor pode instalar e executar softwares em geral, incluindo sistemas operacionais e aplicativos. **O consumidor não gerencia nem controla a infraestrutura subjacente da nuvem, mas tem controle sobre os sistemas operacionais, espaço de armazenamento, e aplicativos instalados**, e possivelmente possui controle limitado sobre alguns componentes de rede (como firewalls).
> 

A tabela abaixo traz uma relação não-exaustiva de exemplos de segmentos e de provedores de computação em nuvem pública. Demonstra-se, assim, que existem soluções em nuvem similares às tradicionais, com capacidade e interfaces familiares para os usuários da TI convencional.

| Nuvem pública | Segmentos | Exemplos |
| --- | --- | --- |
|  | Comunicação e colaboração | *Cisco Webex, Microsoft Lync, IBM Lotusphere* |
|  | Produtividade de escritório | *Google Apps, Microsoft Office 365* |
|       Software como Serviço 
                    (SaaS) | Gestão de relacionamento com o cliente (CRM) | [*Salesforce.com](http://salesforce.com/), PerfectView CRM Online, AccountView CRM Online* |
|  | Sistema integrado de gestão empresarial (ERP) | *NetSuite, Exact Online, Twinfield, SAP Business ByDesign, Infor* |
|  | Supply chain management (SCM) | *Descartes, Ariba, Ketera, JDA Software* |
|     Plataforma como Serviço
                    (PaaS) | Desenvolvimento de aplicações específicas | [*Salesforce.com](http://salesforce.com/), SaaSPlaza, SAP Business ByDesign* |
|  | Desenvolvimento de aplicações genéricas | *Google App Engine, Microsoft Azure* |
|   Infraestrutura como Serviço
                    (IaaS) | Computação | *Amazon EC2, JitScale, Rackspace, Uniservers, Microsoft Azure, Google Compute Engine* |
|  | Armazenamento e backup | *EMC, Symantec, RainStor, Amazon S3* |

---

### Desafios na adoção da Computação em Nuvem

1. Monte sua **equipe** para a adoção da nuvem.
2. Desenvolva um **caso de negócios** e uma estratégia de nuvem corporativa.
3. Selecione o(s) modelo(s) de **implantação** de nuvem.
4. Selecione o(s) modelo(s) de **serviços** de nuvem.
5. Determine quem irá desenvolver, testar, implantar e manter serviços em nuvem.
6. Desenvolva políticas de **governança** e contratos de serviço.
7. Avalie e resolva problemas de **segurança**, conformidade e **residência** de dados.
8. Integre com serviços corporativos existentes.
9. Desenvolva uma prova de conceito (**POC**) antes de passar para a produção.
10. Gerencie o ambiente da nuvem.

---

## Riscos da Computação em Nuvem

### Risco: Segurança da Informação

**Categoria de risco: Indisponibilidade do serviço**

**1 -** Não implementação de **controles** e **salvaguardas** suficientes para garantir a continuidade da infraestrutura do provedor, afetando assim a disponibilidade do serviço para o usuário final.

**2 -** Indisponibilidade de elementos da infraestrutura do cliente que são críticos para o acesso a serviços na nuvem.

**Categoria de risco: Confidencialidade e integridade de dados**

**3 -** Controle de acesso inexistente ou insuficiente para assegurar a **confidencialidade** dos dados armazenados na nuvem.

**4 -** A **segurança** dos dados transmitidos para o provedor de nuvem pela internet pode ser comprometida durante a **transferência.**

**5 -** Acesso indevido do provedor aos dados.

**6 -** O provedor pode ser **forçado legalmente** a fornecer dados por estar submetido a **jurisdição estrangeira**, colocando em risco a privacidade e a disponibilidade das informações.

**7 -** Um cliente pode ter acesso indevido a dados de outro cliente.

**8 -** Acesso indevido à medida que os serviços de computação em nuvem são amplamente acessíveis, independentemente de localização.

---

### Risco: Governança e Gestão de Riscos

**Categoria de risco: Planejamento**

**17 -** **Dimensionamento inadequado** das vantagens e riscos relativos à incorporação de serviços de computação em nuvem em função das características e requisitos individuais da organização.

**18 -** **Planejamento orçamentário** de TI não adequado às características de contratação de serviços de computação em nuvem.

**Categoria de risco: Política de recursos humanos**

**19 -** **Resistência da equipe de TI** à adoção de computação em nuvem por receio de perder suas funções.

---

### Risco: Contratação e Gestão Contratual

**Categoria de risco: Gestão contratual**

**26 -** **Níveis de serviço** estabelecidos em contrato podem não ser cumpridos.

**27 -** Vulnerabilidades e problemas de segurança detectados no provedor **demoram para ser corrigidos** ou não são corrigidos.

**28 -** Falhas no monitoramento e gestão contratuais.

**29 -** Estouro de orçamento para o contrato devido à **falta de controle sobre o uso dos recursos** de computação em nuvem e estimativas imprecisas de custo.

---

### Risco: Contratação e Gestão Contratual

**Categoria de risco: Dependência frente ao provedor**

**30 -** Dependência do cliente com relação ao provedor (**vendor lock-in**).

**31 -** Dificuldades do cliente em **migrar dados de um provedor para outro** ou internalizá-los novamente, por problemas de interoperabilidade ou de portabilidade.

**32 -** Falta de previsão dos **custos de saída** do provedor.

**33 -** Indisponibilidade do fornecedor (**ruptura contratual**, falência, sequestro de dados).

**Categoria de risco: Falhas contratuais**

**34 -** **Conflitos sobre a propriedade dos dados** armazenados na nuvem.

**35 -** Falta de **delimitação legal** regendo as relações contratuais, dado que os serviços de nuvem podem ser prestados globalmente.

**36 -** **Não exclusão** de dados armazenados na nuvem ao **término** de um contrato.

---

### Risco: Infraestrutura de TI

**Categoria de risco: Falhas relativas à infraestrutura de TI**

**37 -** Falhas de **isolamento** entre ambientes ou instâncias virtuais de clientes diferentes.

**38 -** O **compartilhamento de recursos** pelos provedores de nuvem entre vários clientes pode inserir **vulnerabilidades** adicionais.

**39 -** As ferramentas e processos para gestão de incidentes do provedor podem ser **incompatíveis** com os utilizados pelo cliente.

**40 -** O processo de gestão de incidentes do provedor apresenta falhas em documentação, resolução, escalonamento ou encerramento de incidentes.

**41 -** Problemas de infraestrutura de rede do cliente podem afetar o desempenho dos serviços de computação em nuvem.

**42 -** Problemas de **dimensionamento de carga** da infraestrutura do provedor podem afetar o desempenho dos serviços de computação em nuvem.

**43 -** Incompatibilidade entre o **modelo arquitetural** do cliente e do provedor.

---

## Aspectos prévios à contratação de serviços em nuvem

- Planejamento da Contratação.
- Plano de Contingência.
- Segurança de dados.
- Política de Recursos Humanos.
- Portabilidade da Infraestrutura e Dados.
- Conformidade com legislação vigente.

---

### Aspectos contratuais relevantes

- Papeis e Responsabilidades.
- Acordo de Nível de Serviços.
- Monitoramento do Provedor.
- Segurança da Informação.
- Garantias da propriedade intelectual e de acesso e propriedade dos dados.
- Elasticidade e Flexibilidade e Limites Geográficos.

---

## Exemplo de uso de computação em nuvem

- **Terceirização de infraestrutura de TI**

> A terceirização de parte da infraestrutura de TI, ou contratação de infraestrutura como serviço (IaaS), tem seu uso bastante difundido. É um **caminho natural** para muitas organizações, principalmente as pequenas, utilizar infraestrutura pronta com pagamento por uso, ao invés de adquirir, implantar, gerenciar e manter sua própria infraestrutura de TI.
> 
- **Suíte de escritório**

> Aplicações de software de escritório, como editor de texto, planilha e apresentação, já dispõem de versões em nuvem, como, por exemplo, as soluções corporativas do **Google Docs e Microsoft Office 365**. São soluções cujo custo pode ser similar ou mesmo inferior ao modelo tradicional, além de oferecerem benefícios adicionais, como: menor utilização de recursos de TI próprios (espaço de armazenamento, por exemplo), maior disponibilidade (por meio de acesso remoto via Internet, utilizando computadores e dispositivos portáteis) e redução de custos operacionais (como instalação e atualização de software, por exemplo).
> 
- **Armazenamento**

> Aplicações de armazenamento *(**storage**)* na nuvem permitem que os arquivos dos clientes estejam disponíveis em qualquer lugar (por meio de acesso remoto via Internet) e por meio de dispositivos diversos (computador, celular e tablet), facilitando também o compartilhamento de informações e o trabalho em equipe. Citam-se, como exemplos, as soluções corporativas do Google Drive, Microsoft OneDrive e DropBox.
> 
- **Correio eletrônico**

> O correio eletrônico na nuvem é um exemplo de SaaS em que funcionalidades típicas de uma solução de correio são replicadas em uma arquitetura de nuvem. O correio eletrônico tradicional requer um aplicativo instalado localmente em uma máquina e que se comunica com um servidor dedicado em um centro de processamento de dados da empresa, órgão ou provedor de internet. Com a nuvem, o simples uso de um **navegador de internet** permite a conexão a um servidor de e-mail. Assim, não se requer mais servidores dedicados em infraestrutura própria e até mesmo o armazenamento é mantido de forma distribuída na nuvem.
> 
- **Big Data**

> O termo Big Data refere-se a análises de dados *(analytics)* que só são possíveis em larga escala, com objetivo de extrair novas ideias e melhorar a compreensão das informações.
Big Data requer uma infraestrutura que permita realizar **armazenamento e recuperação de dados de diversos formatos em grande escala**, com a finalidade de transformar um grande volume de dados em informações úteis para a organização. Com necessidades crescentes e variáveis de capacidade computacional, um projeto de analytics pode ter picos de demanda altos. A variabilidade de necessidade de processamento para analytics é particularmente bem atendida pela computação em nuvem, além de que grande parte dos dados utilizados por aplicações de Big Data estão armazenados na nuvem.
> 

---

---

[← Dados e a Gestão da Tecnologia da Informação](05-dados-e-a-gestao-da-tecnologia-da-informacao.md) | [📚 Gestão em Tecnologia da Informação](../README.md) | [Cloud Computing - Capex e Opex →](07-cloud-computing-capex-e-opex.md)
