# Princípios e Diretrizes para Design de IHC

> 👥 **Modelos, Métodos e Técnicas de Engenharia de Software** · Aula 9 de 12  
> 📅 16/04/2024 · 👤 Erica Rodrigues  
> 📎 [Material da aula (PDF)](../materiais/aula-09-principios-e-diretrizes-para-design-de-ihc.pdf)

## Princípios e Diretrizes de Design

- Podem auxiliar um projeto de IHC por apontarem soluções boas conhecidas para problemas comuns.
- **Princípios** (genéricos)
    - Costumam representar objetivos gerais e de alto nível.
    - Aplicáveis a uma ampla gama de problemas, mas não oferecem soluções diretas.
- **Diretrizes** (específicas)
    - Regras gerais comumente observadas na prática.
    - Mais concretas, aplicáveis a um problema específico, mas como saber se o meu problema “se encaixa” na diretriz?

> Eles **jamais devem substituir as atividades de análise, design e avaliação de Interação Humano-Computador (IHC)**, pois cada caso de design possui suas particularidades que não podem ser ignoradas.
> 

---

### Correspondência com as expectativas dos usuários

- Explorar os mapeamentos naturais.
    - variáveis mentais ↔ variáveis físicas.
    - tarefas ↔ controles utilizados para manipular as variáveis.

**(a)**

![](../imagens/aula-09-01.png)

**(b)** 

![](../imagens/aula-09-02.png)

- O sistema deve permitir que o usuário encontre o produto desejado antes de se identificar, como ele faz em lojas físicas.
- Estruture o diálogo de forma a seguir uma linha de raciocínio e fornecer um fechamento.
- Siga as convenções do mundo real, fazendo com que a informação apareça em uma ordem natural e lógica.

---

### Simplicidade nas estruturas das tarefas

- **Simplifique a estrutura** das tarefas, reduzindo a quantidade de planejamento e resolução de problemas que elas requerem.
    - Mantenha a tarefa a mesma, mas forneça diversas formas de apoio para que os usuários consigam aprender e realizá-la.
    - Use tecnologia para tornar visível o que seria invisível, melhorando o feedback e a capacidade de o usuário se manter no controle da tarefa.
    - Automatize a tarefa ou parte dela, mantendo-a igual*.
    - Modifique a natureza da tarefa.

**Automação excessiva pode tirar controle demais do usuário, escravizando-o ou tornando-o tão confiante e dependente da tecnologia a ponto de reduzir ou até mesmo eliminar sua capacidade de trabalhar sem a automação.*

---

### Equilíbrio entre controle e liberdade do usuário

- **Mantenha o usuário no controle**, pois ele:
    - aprende rapidamente.
    - atinge maestria no uso do sistema.
    - explora mais o sistema — se sabe que pode cancelar, desfazer e refazer suas ações.
- **Usuários não devem ficar presos num caminho de interação único** para realizar uma atividade.
- Forneça os usuários uma “saída” clara e rápida, mas deve ser mais fácil se manter “no caminho” do que sair dele inadvertidamente.
- Liberdade é bom, mas…
- **Opções demais** podem deixar o usuário perdido ou **angustiado**.
    - Devemos tentar reduzir o número de opções ou decisões que o usuário precisa tomar a cada instante.
- O **caminho preferencial** deve ser o de **menor resistência**.
    - Caminhos “perigosos” devem ser mais difíceis de percorrer.
    - Projete restrições para que o usuário se sinta confiante de que fará a coisa “certa”.
    - Escolha bons valores padrão (*defaults*) para quando não for necessário incomodar o usuário.

![Tela de assistente com indicação clara do botão primário.](../imagens/aula-09-03.png)

Tela de assistente com indicação clara do botão primário.

Permite que o usuário cancele, desfaça e refaça suas ações → isso facilita o aprendizado por exploração.

![O usuário frequentemente escolhe funções do sistema por engano e precisam de uma “saída de emergência” claramente marcada para sair do estado indesejado.](../imagens/aula-09-04.png)

O usuário frequentemente escolhe funções do sistema por engano e precisam de uma “saída de emergência” claramente marcada para sair do estado indesejado.

![](../imagens/aula-09-05.png)

Quando uma **operação “perigosa” não puder ser desfeita**, projete medidas de segurança para que ela não seja acionada incidentalmente.

![](../imagens/aula-09-06.png)

---

### Consistência e padronização

- Padronize:
    - ações (ações semelhantes devem funcionar de modo semelhante).
    - resultados das ações.
    - layout dos diálogos.
    - visualizações de informação.
    - perguntas, menus, sistemas de ajuda.
    - termos semelhantes ↔ ações semelhantes.
    - termos diferentes ↔ ações diferentes.
    - salvar ≠ gravar.
- Exemplo
    - O botão “x” não deve ser usado para **fechar** uma aplicação em algumas situações e para **confirmar** ações em outra.
- Promovendo a eficiência do usuário
- **Mantenha o usuário ocupado**, ou seja, os processamentos demorados não devem impedir o usuário de realizar outras atividades no sistema.
- **Proteja o trabalho dos usuários**, ou seja, o sistema deve evitar perder ou deixar de salvar algo que o usuário já fez.
- **Forneça atalhos e aceleradores**, como teclas de atalho e botões na barra de ferramentas.

- Para operações frequentes, o designer pode oferecer também a configuração de valores default, individualmente ou em grupo, formando perfis de execução dessas operações.
- A figura apresenta um diálogo de geração de arquivo PDF de um editor de apresentações que permite armazenar valores de parâmetros na forma de perfis de exportação.

![](../imagens/aula-09-07.png)

---

### Antecipação

- **Tente prever** o que o usuário quer e precisa, para **fornecer as informações e ferramentas necessárias** para cada passo do processo.
- Tome iniciativa e forneça informações adicionais úteis, em vez de apenas responder precisamente a pergunta que o usuário fez.

![Essa alternativa é eficiente? É neutra? Ou induz a uma determinada opção.](../imagens/aula-09-08.png)

Essa alternativa é eficiente? É neutra? Ou induz a uma determinada opção.

---

### Visibilidade e reconhecimento

- O **estado** do sistema, os objetos, as ações e as opções devem estar **atualizados** e facilmente **perceptíveis**.
- O usuário **não deve ter de se lembrar** de informações de uma parte da aplicação quando tiver passado para uma outra parte da aplicação.

*(a)* *Feedback* sutil:

informações de status podem ser bem sutis.

ações frequentes e com resultado esperado bem sucedido.

*(b)* *Feedback* mais destacado:

ações infrequentes e com grandes consequências.

![](../imagens/aula-09-09.png)

---

### Conteúdo relevante e expressão adequada

- As mensagens de instrução e ajuda devem ser **concisas e informativas**.
- Os rótulos de menus e botões devem ser **claros e livres de ambiguidade**.

| Inserir quebra de página | Inserir quebra de página |
| --- | --- |
| Acrescentar nota de rodapé | Inserir nota de rodapé |
| Construir tabela | Inserir tabela |
- Na 2ª coluna, os usuários conseguem varrer as opções disponíveis mais rapidamente. Na 1ª coluna, a variedade dos verbos utilizados aumenta o tempo que leva para decodificá-los.

![](../imagens/aula-09-10.png)

- Os **rótulos de menus** e botões devem ser claros e livres de ambiguidade.
- Certifique-se de que o **texto** também seja **legível**. Para isso, deve ser apresentado com alto contraste e favorecer texto preto sobre fundo branco ou amarelo-claro, evitando fundos de cor cinza.
- Sempre que possível, deve-se permitir que usuários com deficiências visuais aumentem o tamanho da fonte.

---

## Padrões de Design de IHC

### Design Patterns

- São descrições de **melhores práticas** num determinado domínio de design.
- Apresentado à comunidade de computação em 1990 na forma de padrões de arquitetura de software orientado a objetos utilizados na Engenharia de Software.
- Tidwell (2011) — vantagens do uso de padrões, além da captura da sabedoria coletiva de designers experientes em IHC, o fornecimento de um vocabulário de design comum e divulgação de boas soluções para a comunidade de design.
- Padrões devem ser utilizados como recursos em um processo de design reflexivo e não como soluções prontas.
- Padrões não são soluções prontas, nem regras ou heurísticas!

---

### Estrutura de um padrão

- **Nome:** para transmitir em poucas palavras a ideia do padrão e ser fácil de lembrar.
- **Grau (ranking) de validade:** Zero, ou dois asteriscos, que indicam o grau de confiança que os autores têm sobre o padrão (2 asteriscos indicam um invariante).
- **Figura:** Como exemplo de aplicação do padrão.
- **Contexto:**
    - em que contexto este padrão deve ser utilizado.
    - quais padrões mais amplos ou genéricos este padrão ajuda a implementar.
- **Breve descrição do problema:** sumário da situação geral que o padrão endereça.
- **Descrição detalhada do problema:** descrição utilizando conceito de “forças” concorrentes que o padrão busca resolver ou equilibrar.
- **Solução central:** instruções claras mas genéricas que possam ser aplicadas numa variedade de situações.
- **Diagrama:** ilustração da solução (esboço gráfico da solução e seus principais constituintes).
- **Referências a padrões mais específicos:** recomendações do autor para implementar e desdobrar a solução proposta pelo padrão atual.

---

### Design Patterns — Exemplos

- **Indicador de progresso.**
- Contagem regressiva em micro-ondas.
- Barras de progresso em GUI.
- Mensagem de percentagem completa durante download de arquivo.
- **Contexto:** um processo longo tá acontecendo, e seu andamento é de interesse para o usuário.

![](../imagens/aula-09-11.png)

- **Problema:** como o artefato mostra seu estado atual para o usuário, de modo que ele possa melhor entender o que está ocorrendo e possa agir tendo esse conhecimento?
- Forças:
    - Usuário quer saber quanto tempo ele vai ter que esperar até o processo acabar.
    - Usuário quer saber que o processo está de fato acontecendo, e não está parado.
    - Usuário quer ver velocidade do processo, especialmente em casos onde essa velocidade é variável.
    - Às vezes é impossível para o artefato prever quanto tempo o processo vai demorar.
- **Solução:**
    - Mostrar ao usuário um display de estado de alguma forma, indicando o andamento do mesmo em tempo real.
    - Se o tempo estimado é conhecido, ou se alguma outra quantidade relevante (ex: tamanho do arquivo sendo baixado), sempre mostre a proporção do processo já feita até então, de modo que o usuário possa estimar o tempo restante. Se não há quantidades conhecidas — apenas que o processo pode demorar um pouco — mostre então um indicador de que o processo. está em andamento.
- **Coleção de Patterns:**
    - [http://designinginterfaces.com/](http://designinginterfaces.com/)
    - [http://www.welie.com/](http://www.welie.com/)
    - [http://developer.yahoo.com/ypatter](http://developer.yahoo.com/ypatter)ns/

---

---

[← Introdução ao Levantamento de Requisitos Funcionais](08-introducao-ao-levantamento-de-requisitos.md) | [📚 Modelos, Métodos e Técnicas de Engenharia de Software](../README.md) | [Personas: Como Contar Histórias →](10-personas-como-contar-historias.md)
