# Engenharia de Requisitos II

> 👥 **Modelos, Métodos e Técnicas de Engenharia de Software** · Aula 5 de 12  
> 📅 12/03/2024 · 👤 Erica Rodrigues  
> 📎 [Material da aula (PDF)](../materiais/aula-05-engenharia-de-requisitos-ii.pdf)

## Requisito de Software

- Um requisito é uma característica que pode ser observada no sistema desenvolvido (ou em desenvolvimento).
- Ele define o que o sistema deve fazer.
- Exemplos: registrar as notas dos alunos, calcular a média final, verificar aprovação, etc.

---

## Engenharia de Requisitos

Um processo, ou seja, um conjunto organizado de atividades que deve ser seguido para identificar, avaliar e manter os requisitos e artefatos relacionados.

![](../imagens/aula-05-01.png)

### **As Etapas do Processo**

![](../imagens/aula-05-02.png)

- Fase inicial que envolve as atividades de descoberta dos requisitos.

![](../imagens/aula-05-03.png)

![](../imagens/aula-05-04.png)

- Fase de modelagem conceitual do sistema.
    - preocupação com o domínio do problema e não com soluções técnicas para o mesmo.
    - Objetivos da fase
        1. Prover uma base para o entendimento e concordância entre clientes e desenvolvedores sobre o que o sistema deve fazer.
        2. Prover uma especificação que guie os desenvolvedores nas demais etapas do desenvolvimento.

![](../imagens/aula-05-05.png)

- Fase de registro e oficialização dos resultados da engenharia de requisitos.
    - Objetivos da fase
        1. Prover uma base para o entendimento e concordância entre clientes e desenvolvedores sobre o que o sistema deve fazer.
        2. Diferentes interessados têm propósitos diferentes. Assim, pode ser útil ter mais do que um documento para registrar os resultados da engenharia de requisitos.

![](../imagens/aula-05-06.png)

- Fase para assegurar que os requisitos, e o software deles derivado, atendem ao uso proposto. Deve ser:
    - Completo.
    - Correto.
    - Consistente.
    - Realista.
    - Necessário.
    - Passível de ser priorizado.
    - Rastreável.

---

### **Compreender o Domínio da aplicação**

Antes de iniciar a “descoberta” de requisitos propriamente dita, é importante…

- Compreender os objetivos gerais do negócio.
- Esboçar uma descrição do problema a ser resolvido e identificar:
    - por que o sistema é necessário.
    - quais são suas restrições.
- Identificar as Regras de Negócio.

---

### Análise de Interessados e Fontes de Requisitos

- Selecionar e trabalhar com indivíduos que representam cada grupo de usuários.
- Estabelecer um acordo sobre quem serão as pessoas responsáveis por tomar decisões relativas a requisitos.
    - Sobretudo no que concerne a estabelecer prioridades e resolver conflitos.
- Identificação e Análise stakeholders (i.e., toda pessoa que tem interesse no sistema).

---

## Técnicas de Levantamento de Requisitos

### Seleção das Técnicas de Levantamento de Requisitos

- Entrevistas.
- Questionários.
- Observação.
- Análise Documental ou Pesquisa.
- Prototipagem.
- Elaboração de Cenários de Uso.
- Dinâmicas de Grupo (Brainstorm).

---

### Entrevistas

- É a técnica mais eficaz de levantamento de dados.
- Deve ser realizada após o recolhimento e análise dos questionários.
- Deve ser previamente agendada, respeitando os compromissos dos usuários.
- O analista deve ter conhecimento prévio sobre o assunto.
- O analista deve usar linguagem adequada e evitar opiniões próprias.
- O analista deve evitar o uso de jargões técnicos.
- Entrevista: introdução, entrevista propriamente dita e encerramento.

---

### Questionários

- Técnica auxiliar de levantamento de dados e fatos.
- Pode obter dados qualitativos ou quantitativos.
- Deve ser implementado antes das entrevistas.
- Agendar entrega e recebimento.
- Facilidade operacional.
- Desafio: convencer as pessoas a participar.

---

### Observação

- Vivenciar a rotina de trabalho dos usuários.
- Participar das atividades operacionais em conjunto com o usuário.
- Constatar problemas de relacionamentos entre os usuários e entre os departamentos.

---

### Análise Documental

- Solicitação de todos os documentos usados pelos departamentos.
- Documentos emitidos e recebidos pelo departamento.
- Confrontar e analisar as informações dos documentos com as informações obtidas nas outras técnicas.

---

## Projeto de Software (modelagem)

- É o processo de conversão de uma especificação do sistema em um sistema executável.
- Envolve processos de projeto e programação de software.

![](../imagens/aula-05-07.png)

- Dividido em duas etapas:
    - **Projeto Preliminar** define a estrutura modular do software, as interfaces e as estruturas de dados utilizadas.
        - Modelo de Arquitetura.
    - **Projeto Detalhado** descreve, detalhadamente, cada módulo definido do projeto preliminar.
        - Modelo de Projeto.

![Projeto de uma casa.](../imagens/aula-05-08.png)

Projeto de uma casa.

![Projeto de um software.](../imagens/aula-05-09.png)

Projeto de um software.

---

### Implementação

- A implementação segue as definições da fase anterior.
    - Transcreve as decisões de projeto arquitetural e detalhado para uma linguagem de programação.
- Abordado em outras UCs.
    - Programação de computadores, desenvolvimento web, mobile, etc.

---

### Verificação e Validação

- Tem por objetivo garantir que o sistema satisfaça os requisitos.
- Verificação consiste na realização de alguns testes para encontrar erros.
- A inexistência de erros não representa a adequação operacional do sistema.
- Deve ser feita a validação com o cliente.

---

### Depuração de Software

Localizar e corrigir erros:

![](../imagens/aula-05-10.png)

---

### Tipos de Testes

- Teste de Unidade.
    - Garantir que um componente funcione.
- Teste de Integração.
    - Garantir que dois ou mais componentes funcionem juntos.
- Testes de Aceitação.
    - Garantir que o sistema faz o que o cliente deseja.

---

### Modelo V

![](../imagens/aula-05-11.png)

---

### Manutenção e Evolução

- O custo de manutenção normalmente é muito maior que o custo de desenvolvimento.
- Cada vez menos sistemas são desenvolvidos “do zero”
    - Sistema são desenvolvidos/adaptados a partir de outros sistemas.
- Faz sentido considerar desenvolvimento e manutenção como atividades contínuas.

---

### Custo da Manutenção

![](../imagens/aula-05-12.png)

---

### Processo de Evolução

![](../imagens/aula-05-13.png)

---

---

[← Solicitação e Processo de Software](04-solicitacao-e-processo-de-software.md) | [📚 Modelos, Métodos e Técnicas de Engenharia de Software](../README.md) | [SCRUM I →](06-scrum-i.md)
