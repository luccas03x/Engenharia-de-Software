# Sistemas Computacionais e Segurança I

> 🏢 **Gestão em Tecnologia da Informação** · Aula 9 de 15  
> 📅 25/04/2025 · 👤 Maria Inês  
> 📎 [Material da aula (PDF)](../materiais/aula-09-sistemas-computacionais-e-seguranca-i.pdf)

## **Sistemas de Controle de Acesso**

Um sistema de controle de acesso é um conjunto ordenado de elementos (**hardware, software e suporte humano**) interligados que interagem entre si com o objetivo de **gerenciar o acesso a espaços pré-determinados**.

Com esse sistema, torna-se possível gerenciar o acesso de pessoas e objetos **previamente cadastrados e identificados** por meio de:

- Cartão de proximidade.
- Características biométricas.
- Senhas.

Essas ferramentas permitem acesso seletivo ou **controle estatístico de movimentação** em áreas supervisionadas.

**Objetivo principal:**

Gerenciar a movimentação de:

- Empregados.
- Visitantes.
- Prestadores de serviços.
- Veículos em áreas estratégicas.

---

## **Biometria**

**(Bio = vida | Metria = medidas)**

Tecnologias biométricas utilizam **características genéticas únicas** dos seres humanos para **identificação automática**.

**Tipos de Biometria:**

- Impressão digital.
- Palma da mão.
- Reconhecimento facial.
- Íris.
- Retina.
- Veias.
- Voz.
- Geometria da mão.

---

### **Biometria Eleitoral**

Exemplo comum de uso da biometria no Brasil. O **Tribunal Superior Eleitoral (TSE)** realiza o cadastramento biométrico dos eleitores para:

- **Aumentar a credibilidade e segurança das votações.**
- **Evitar fraudes e ampliar a transparência dos pleitos.**

**Como funciona:**

- Registro das **digitais dos 10 dedos**, **foto** e **assinatura digital**
- Apenas os **polegares e indicadores** são usados na votação.
- Sistema permite **até 8 tentativas** de leitura da digital.
- Dados armazenados no **banco de dados do TSE.**
- Também podem ser usados para **investigações criminais.**

---

### Biometria no Controle de Acesso

**Físico:**

- Controle de entrada/saída em áreas físicas.
- **Visa saber:** quem, quando, para onde e por que o acesso foi concedido.

**Lógico:**

- Controle de acesso a recursos tecnológicos.
- Protege redes, sistemas, bancos de dados, dispositivos móveis, etc.

---

### **Biometria na Segurança Pública**

Usada para:

- Emissão de **RG.**
- **Elucidação de crimes** via impressão digital.
- **Vídeo-monitoramento** com reconhecimento facial.
- Identificação por **DNA** (gotas de sangue, fios de cabelo).

---

### **Biometria na Segurança Privada**

Aplicações:

- Controle de acesso em empresas e instituições.
- Registro de ponto.
- Acesso a computadores, salas restritas etc.

**Vantagem:** dispensa o uso de senhas, que podem ser esquecidas.

---

### **Origem e Evolução da Biometria**

**Histórico:**

- **Pré-história:** registros em cavernas (500 a.C.).
- **China (800 d.C.):** uso de digitais em transações comerciais.
- **Egito antigo:** diferenciação por cor dos olhos, arcada dentária, cicatrizes.

---

### **Biometria na Atualidade**

**Usos comuns:**

- Caixas eletrônicos.
- Aeroportos.
- Empresas.
- Sistemas antifraude.

**Governo Federal:**

- Novo projeto do **Registro de Identificação Civil** com **cartão com chip.**
- Cadastro nacional com **identificação única.**

---

### **Vantagens das Características Biométricas**

- Sempre disponíveis.
- Intransferíveis.
- Únicas.
- Alta variação entre indivíduos.

---

### **Sistemas Biométricos**

Transforma características biológicas em **sinais digitais** para **análise computacional**.

**Classificações:**

- **Características Físicas:**
    - Impressão digital.
    - Odor corpóreo.
    - Face.
    - Calor corporal.
    - Retina e íris.
- **Características Comportamentais:**
    - Assinatura.
    - Voz.
    - Dinâmica de digitação.

**Métodos Automáticos:**

- Captura digital.
- Processamento e classificação.
- Interface de verificação/identificação.
- Verificação de “característica viva” para evitar fraudes.

---

### **Variações das Características Biométricas**

- **Físicas:** mais estáveis (ex: íris não muda após os 2 anos de idade).
- **Comportamentais:** mais voláteis (ex: assinatura muda com humor e prática).

Sistemas baseados em comportamento exigem **atualizações frequentes** e têm **maior custo de manutenção**.

---

## Risco

Risco, em administração, designa a combinação entre a probabilidade de ocorrência de um determinado evento (aleatório, futuro e independente da vontade humana) e os impactos (positivos ou negativos) resultantes, caso ele ocorra.

**Exemplos de riscos em projetos de software:**

- Requisitos pouco claros.
- Tecnologias não conhecidas pela equipe.
- Ideias e conceitos novos.
- Novas pessoas na equipe.
- Mudanças de situações e prioridades.
- Planejamentos irreais.

> *“É essencial que os riscos assumidos sejam os certos.”*
> 

**Tipos de Riscos**

- **Projeto:** cronograma, custos, pessoal, requisitos.
- **Técnico:** complexidade, novas tecnologias, manutenção.
- **Negócio:** viabilidade, apoio da gestão, orçamento.

---

### **Identificação de Riscos**

**Técnicas:**

- Checklists.
- Brainstorming.
- Análise de cenários.
- Lições aprendidas.

**Exemplo de categorias analisadas:**

- Tamanho do produto.
- Impacto no negócio.
- Características do cliente.
- Definição de processo.
- Ambiente de desenvolvimento.
- Experiência da equipe.

---

### **Análise de Riscos – Matriz**

**Matriz de Impacto:**

- Define elementos críticos que podem ser afetados.
- Lista eventos/ameaças.
- Estima os impactos.

**Matriz de Probabilidade:**

- Avalia controles existentes.
- Identifica vulnerabilidades.
- Determina a probabilidade de ocorrência.

**Colunas:**

- Tipo de ameaça.
- Elemento crítico.
- Impacto (Alto, Médio, Baixo).
- Controle existente.
- Vulnerabilidade.
- Probabilidade.
- **Risco = Impacto x Probabilidade.**

---

---

[← Big Data](08-big-data.md) | [📚 Gestão em Tecnologia da Informação](../README.md) | [Sistemas Computacionais e Segurança II →](10-sistemas-computacionais-e-seguranca-ii.md)
