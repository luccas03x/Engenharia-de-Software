# Solicitação e Processo de Software

> 👥 **Modelos, Métodos e Técnicas de Engenharia de Software** · Aula 4 de 12  
> 📅 28/02/2024 · 👤 Erica Oliveira  
> 📎 [Material da aula (PDF)](../materiais/aula-04-solicitacao-e-processo-de-software.pdf)

## Solicitação do Sistema

> *“É um documento que descreve os motivos que levam a empresa a construir um sistema e o valor esperado que ele proporcione.”* — Denix, Wixom, Roth. 2014
> 

Normalmente inclui 5 elementos:

- Patrocinador.
- Necessidades de Negócio.
- Requisitos do Negócio.
- Valor do Negócio.
- Questões Especiais e Restrições.

![](../imagens/aula-04-01.png)

![](../imagens/aula-04-02.png)

---

## Ciclo de Vida de Desenvolvimento de Software

![](../imagens/aula-04-03.png)

---

### Planejamento

- Processo para **entender o porquê** da construção de um sistema.
- **Determinar como** a equipe vai desenvolver.

Duas etapas:

- ***Análise de Viabilidade***
    - Viabilidade técnica (podemos construir?)
    - Viabilidade econômica (agrega valor?)
    - Viabilidade Organizacional (será usado?)
- ***Gerenciamento do Projeto*** (se aprovado)
    - Plano de trabalho.
    - Alocação de pessoal.
    - Colocar em prática técnicas para controlar e orientar a equipe.
    - Metodologias de Projeto (veremos mais tarde).

---

### Planejamento - Análise de Viabilidade

- ***Viabilidade técnica***
    - Familiaridade com a aplicação (menos familiaridade, maior risco)
    - Familiaridade com a tecnologia (menos familiaridade, maior risco)
    - Tamanho do projeto (maiores projetos apresentam maiores riscos)
    - Complexidade (quanto maior a complexidade, maior o risco)
- ***Viabilidade econômica***
    - Custos envolvidos.
    - Custos operacionais (anuais, semestrais, …)
    - Vantagens anuais (redução de custos ou aumento de lucros).
    - Vantagens e custos intangíveis.
- ***Viabilidade Organizacional***
    - Promotores (Champions) do projeto.
    - Gerenciamento sênior.
    - Outras partes interessadas (stakeholders).
    - O projeto está alinhado estrategicamente com o negócio?

---

### Análise

- Fase para responder as seguintes perguntas:
    - Quem usará o sistema?
    - O que o sistema fará?
    - Onde, quando e quanto ele será usado?

Etapas:

- ***Desenvolvimento da Estratégia de Análise***
    - Análise do sistema atual.
    - Os problemas do sistema atual.
    - Análise das maneiras possíveis de projetar o novo sistema.
- ***Levantamento de Requisitos***
    - Gera os conceitos do sistema.
    - Leva aos modelos (dados, processos e papéis).
- ***Proposta de Sistema***
    - Combinação das análises, modelos e requisitos em um documento.

---

### Projeto

É aqui se decide como o sistema funcionará em termos de hardwares, softwares e infraestrutura.

Dividida em 4 etapas:

- Determinar a **Estratégia do Projeto** (se local, terceirizado ou adquirido).
- **Projeto de arquitetura** (ajuste de infraestrutura, projeto de interfaces, formulários e relatórios).
- **Especificação de Banco de Dados e Arquivos** (persistência de dados).
- **Projeto do Programa** (o que deve ser escrito e o que fará).

---

### Implementação

- A fase final, onde o sistema é realmente construído.
- Normalmente é a fase mais cara, longa e dispendiosa do processo de desenvolvimento.

---

## Processos de Software

> *“Um processo de software é um conjunto de atividades relacionadas que levam à produção de um produto de software.”* — Sommerville, 2014
> 

Independente do processo de software, ele sempre vai incluir quatro atividades fundamentais:

- Especificação do software.
- Projeto e implementação do software.
- Validação do software.
- Evolução do software.

Além da atividades as descrições do processo também podem incluir:

- **Produtos** (resultado das atividades);
- **Papéis** (responsabilidade dos envolvidos no processo);
- **Pré** **e pós-condições** (declarações verdadeiras antes e depois das atividades do processo).

Vale lembrar (e atentar) que:

- Não existe um processo ideal.
- A maioria das organizações desenvolve os próprios processos de desenvolvimento.
- Sistemas críticos exigem um processo muito bem estruturado.
- Sistemas em que os requisitos se alterem frequentemente, um processo menos formal e flexível bem ser mais adequado.

---

### Cascata

- Proposto na década de 1970 (ROYCE, 1970).
- Originado das demais engenharias.
- Possui fases distintas.
- É classificado como um “processo dirigido a planos”.
- *“Você deve planejar e programar todas as atividades do processo antes de começar a trabalhar nele”.*

Principais características:

- As atividades de especificação, codificação e testes seguem uma disciplina.
- Uma atividade não é iniciada sem que a anterior tenha sido encerrada e aprovada.
- Há uma sequência rígida de atividades.
- O usuário/cliente é envolvido somente no início e no fim do processo.

Principais estágios:

- Análise e definição dos requisitos.
- Projeto de sistema e software.
- Implementação e teste unitário.
- Integração e teste de sistema.
- Operação e manutenção.

![](../imagens/aula-04-04.png)

---

### Desenvolvimento paralelo

- Variante do Cascata.
- Resposta para lidar com o longo período de tempo do desenvolvimento.
- Após a análise o projeto é dividido em diversas “pequenas cascatas” novamente unidas após a implementação de todas elas.
- Adiciona maior complexidade.
- O projeto final depende do sucesso de todos os subprojetos.

![](../imagens/aula-04-05.png)

---

### Modelo V

- Variante do Cascata.
- Dedica maior atenção aos testes.
- A medida que o processo avança, todos os testes são planejados e desenvolvidos.
- Após a implementação os testes anteriormente definidos são aplicados para garantir a qualidade do produto.

![](../imagens/aula-04-06.png)

---

### Evolutivo ou Incremental

- Surgiu para suprir os pontos fracos do processo em Cascata.
- Atende a situações onde os requisitos não são completamente conhecidos ou estão em mudança, constante ou temporal.
- Ocorrem entregas constantes de funcionalidades ao cliente.
- Mudanças são aceitas e implementas, mas somente em novos e futuros incrementos.

**Principais características:**

- Planejamento associado com a engenharia.
- A disciplina de análise de riscos diminuir os ricos de desenvolvimento do software.
- Há o envolvimento do cliente a cada iteração de maneira ativa no desenvolvimento do software. O cliente avalia constantemente o produto.

**Principais vantagens (comparado ao Cascata):**

- O custo de acomodar mudanças é reduzido.
- É fácil obter feedback dos clientes sobre o desenvolvimento que foi feito.
- É possível obter entrega e implementação rápida de um software útil ao cliente.

**Principais desvantagens:**

- O processo não é “totalmente” visível (em função da velocidade).
- A estrutura do sistema tende a se degradar (adições).

![](../imagens/aula-04-07.png)

**Processo Espiral (Variação de BOEHM, 1998)**

- Usa de 3 a 6 regiões.
- Prototipação e entregas incrementais.
- Em cada região se realiza uma determinada atividade:
    - Comunicação do cliente.
    - Planejamento.
    - Análise de risco.
    - Engenharia.
    - Construção e entrega.
    - Avaliação do cliente.
- É uma abordagem mais realista para sistemas de grande porte.

![](../imagens/aula-04-08.png)

- Processo de software dirigido a risco.
- O processo é visto como uma espiral e não uma sequência de atividades.
- Usa 4 setores:
    - Definição de objetivos.
    - Avaliação e redução de riscos.
    - Desenvolvimento e avaliação.
    - Planejamento.
- A cada nível (volta) uma fase do processo.
    - Viabilidade.
    - Requisitos.
    - Projeto.
    - Operação.

![](../imagens/aula-04-09.png)

---

### Prototipagem do Sistema

- Variante do processo iterativo.
- Executa simultaneamente as fases de análise, projeto e implementação para um rápido desenvolvimento de uma versão simplificada do sistema.
- De posse do feedback os analistas executam novo ciclo A/P/I para um novo protótipo.
- Uma vez aprovado o protótipo (atingiu funcionalidade suficiente para ser instalado e usado para organização), são feitas as implementações finais para a confecção do sistema final.

![](../imagens/aula-04-10.png)

---

### Prototipagem Descartável

- Semelhante ao modelo prototipagem do Sistema, porém os protótipos gerados não são uso e sim para testes de solução de design, novas tecnologias, novas alternativas, etc.
- Possui uma fase de análise mais minuciosa.
- Alcançando um protótipo adequado, pode-se partir para um projeto e a implementação do sistema.

![](../imagens/aula-04-11.png)

---

### Processo Unificado RUP

- RUP (Rational Unified Process) Processo de software proprietário desenvolvido pela Rational Software Corporation (adquirida pela IBM) - IRUP.
- Baseado no UP.
- É um processo híbrido (o melhor de cada “mundo”).
- Ao invés de oferecer uma visão única do processo, busca múltiplas perspectivas.
- Baseado na orientação a objetos.
- Dirigida a casos de uso.

**Perspectivas:**

- Dinâmica: Mostra as fases do modelo ao longo do tempo.
- Estática: Mostra as atividades realizadas no processo.
- Prática: Sugere boas práticas a serem usadas durante o processo.

**Principais características:**

- Estruturado em duas dimensões — Fases e fluxos de trabalho (*workflow*).
- Dirigida pelos casos de uso — as funções do software são especificadas no ponto de vista dos atores.
- Centrada na arquitetura — Foco desde o início na arquitetura do sistema, através de seus componentes estruturais e comportamentais.
- O produto é desenvolvido de forma iterativa (iterações) e incremental. De pequeno a grande.

**Iteração**

> *“Conjunto de atividades realizadas, segundo os fluxos de trabalho, de acordo com um plano de iterações. Cada iteração resulta em um entregável (release).”* — Hirama, 2011
> 

Fases:

- **Concepção:** Definir o que é sistema, sua arquitetura e subsistemas. Plano de gestão de riscos.
- **Elaboração:** Casos de uso especificados detalhadamente, a arquitetura é expressa como visões do sistema, plano de atividades, detalhamento dos recursos necessários.
- **Construção:** “Mão na massa”. Desenvolvimento dos casos de uso. Ao final da fase todos os UC estabelecidos pelo cliente devem estar prontos.
- **Transição:** Produto se torna um entregável (release) beta. Correção de defeitos finais, treinamentos, etc. Entregável final.

| Workflows | Descrição |
| --- | --- |
| Modelagem de negócios | Os processos de negócio são modelados por meio de casos de uso de negócio. |
| Requisitos | Os atores que interagem com o sistema são identificados e casos de uso são desen-volvidos para modelar os requisitos do sistema. |
| Análise e projeto | Um modelo de projeto é criado e documentado com modelos de componentes, modelos de objetos e modelos de sequência. |
| 
Implementação | Os componentes do sistema são implementados e estruturados em subsistemas de implementação. A geração automática de código a partir de modelos de projeto ajuda a acelerar esse processo. |
| Teste | O teste é um processo iterativo que é feito em conjunto com a implementação. O teste do sistema segue a conclusão da implementação. |
| Implantação | Um release do produto é criado, distribuído aos usuários (alguns) e instalado em seu local de trabalho. |
| Gerenciamento de configuração e mudanças | Workflow de apoio que gerencia as mudanças do sistema. |
| Gerenciamento de projeto | Workflow de apoio que gerencia o desenvolvimento do sistema. |
| Meio ambiente | Workflow de apoio relacionado com a disponibilização de ferramentas adequadas a equipe. |

![](../imagens/aula-04-12.png)

- Boas práticas recomendadas
    - Desenvolver software iterativamente.
    - Gerenciar requisitos.
    - Usar arquitetura baseada em componentes.
    - Modelar software visualmente.
    - Verificar a qualidade do software.
    - Controlar as mudanças do software.

---

## Relembrando

![](../imagens/aula-04-13.png)

![](../imagens/aula-04-14.png)

---

---

[← Engenharia de Requisitos I](03-engenharia-de-requisitos-i.md) | [📚 Modelos, Métodos e Técnicas de Engenharia de Software](../README.md) | [Engenharia de Requisitos II →](05-engenharia-de-requisitos-ii.md)
