# Engenharia de Requisitos I

> 👥 **Modelos, Métodos e Técnicas de Engenharia de Software** · Aula 3 de 12  
> 📅 27/02/2024 · 👤 Erica Rodrigues  
> 📎 [Material da aula (PDF)](../materiais/aula-03-engenharia-de-requisitos-i.pdf)

## Engenharia de Software

- Pode ser organizada em camadas com foco em qualidade.
- A engenharia de software inclui:
    - Processo.
    - Métodos.
    - Ferramentas.

![](../imagens/aula-03-01.png)

---

### Qualidade de Software

- Atributos de um bom software:
    - Facilidade de manutenção.
    - Confiança.
    - Eficiência.
    - Usabilidade, etc.

![](../imagens/aula-03-02.png)

---

### Processo de Software

- Atividades, etapas (e seus resultados) para o desenvolvimento de software.
    - O que fazer?

- Atividades principais:
    - Especificação.
    - Modelagem.
    - Implementação.
    - Verificação.
    - Evolução.

![](../imagens/aula-03-03.png)

---

### Métodos de Software

- Técnicas para desenvolvimento de software.
    - Como fazer?
- Métodos incluem:
    - Modelos (ágil, linear, protótipo, etc.)
    - Notações (UML).
    - Regras, etc.

![](../imagens/aula-03-04.png)

---

### Ferramentas

- Fornecem apoio automatizado (ou semi-automatizado) para o processo e para os métodos.
- Exemplo: ferramentas de modelagem do processo.
    - Permitem definir ações, tarefas, produtos, etc de um modelo de processo.

![](../imagens/aula-03-05.png)

---

## Desenvolvimento de Software

- 5 atividades são comuns em processos de desenvolvimento de software:
    - Especificação de requisitos.
    - Projeto de software (modelagem).
    - Implementação.
    - Verificação e validação.
    - Evolução.
- As duas primeiras são consideradas atividades preliminares ou concepção.

---

## Especificação de Requisitos

- É útil para…
    - **Identificar** as **necessidades** dos **usuários**.
        - Necessidades são expressas na forma de **requisitos**.
- **Verificar** a **viabilidade** de implementar estas necessidades.

---

### O que é um requisito de software?

- Um requisito é uma **característica** que pode ser **observada** no sistema desenvolvido (ou em desenvolvimento).
- Ele define **o que o sistema deve fazer**.
- Exemplos: registrar as notas dos alunos, calcular a média final, verificar aprovação, etc.

---

### Como classificar os requisitos de um software?

![](../imagens/aula-03-06.png)

---

### Requisitos não Funcionais

*Requisitos do Produto*

- **Desempenho**
    - Há restrições no tempo de execução ou de resposta do sistema?
    - Qual o volume de dados que o sistema deve ser capaz de processar?
    - Com que frequência os dados serão recebidos ou enviados?
- **Confiabilidade**
    - O acesso ao sistema ou à informação deve ser controlado?
    - Os dados de um usuário devem ser isolados dos dados dos outros?
    - Que precauções devem ser tomadas contra o uso indevido do sistema?
- **Facilidade de uso**
    - Quão fácil é para um usuário compreender e usar o sistema?
    - Quão fácil é par um usuário aprender como usar o sistema?
    - Quão difícil é para um usuário usar incorretamente o sistema?

*Como medir a qualidade de um produto?*

- **Desempenho**
    - Transações processadas por um segundo.
    - Tempo de resposta ao usuário.
    - Tempo de atualização de tela.
- **Confiabilidade**
    - Tempo médio para falhar.
    - Taxa de ocorrência de falhas.
    - Probabilidade de indisponibilidade.
- **Facilidade de uso**
    - Tempo de treinamento necessário.
    - Número de telas de ajuda.

*Requisitos Organizacionais e Externos*

- **Restrições do ambiente de desenvolvimento e execução**
    - Onde vai ficar o equipamento?
    - Há restrições de temperatura, umidade ou outras
    - Há restrições no tamanho do sistema?
    - Há restrições na linguagem de programação usada, devido a outros sistemas existentes?
- **Restrições de comunicação com outros sistemas**
    - O sistema receberá entrada de outros sistemas?
    - O sistema enviará dados para algum outro sistema?
    - Que meios o sistema deve usar para interagir com o usuário?
- **Restrições normativas ou legais a serem seguidas**
    - Existem normas (IEEE, etc.) que devem ser seguidas?

---

### Regras de Negócio

*as características do negócio*

O que são?

- Propriedades do domínio.
- São fatos sobre o meio em que o sistema vai ser inserido.
- Características importantes:
    - São verdadeiros, mesmo se não houver um sistema.
    - São específicos e variam com o domínio.
    - São relevantes para o desenvolvimento do sistema.

---

---

[← Introdução à MMT](02-introducao-a-mmt.md) | [📚 Modelos, Métodos e Técnicas de Engenharia de Software](../README.md) | [Solicitação e Processo de Software →](04-solicitacao-e-processo-de-software.md)
