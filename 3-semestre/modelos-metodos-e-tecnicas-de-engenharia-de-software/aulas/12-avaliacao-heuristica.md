# Avaliação Heurística

> 👥 **Modelos, Métodos e Técnicas de Engenharia de Software** · Aula 12 de 12  
> 📅 21/05/2024 · 👤 Erica Rodrigues  
> 📎 [Material da aula (PDF)](../materiais/aula-12-avaliacao-heuristica.pdf)

## Avaliação de IHC através de Inspeção

- **Não envolvem** a participação de **usuários**.
- O avaliador tenta se colocar no lugar do usuário enquanto examina (ou inspeciona) uma solução de IHC.
- Permite **identificar problemas** que os **usuários podem vir a ter** quando interagirem com o sistema, e quais formas de apoio o sistema oferece para ajudá-los a contornarem esses problemas.
- Alguns métodos de inspeção em IHC são:
    - avaliação heurística.
    - percurso cognitivo.
    - método de inspeção semiótica.

---

## Heurísticas

- **Regras e Princípios** que emanam da **prática**.
- É um método ou processo criado com o objetivo de encontrar soluções para um problema.
- A experiência passada leva à consolidação de conhecimentos que se cristalizam em princípios gerais, para uso próprio ou de uma comunidade maior (quando divulgados).

---

## Avaliação Heurística

- Método de avaliação de IHC criado para **encontrar problemas** de **usabilidade.**
- Método **simples, rápido** e de **baixo custo** para avaliar IHC, quando comparado aos métodos empíricos
- Tem como **base** um conjunto de **heurísticas** de **usabilidade**, que descrevem características desejáveis da interação e da interface.
- **Jakob Nielsen** propõem um **conjunto** de inicial de **10 heurísticas**, que pode ser complemen-tado conforme o avaliador julgar necessário.

---

## Heurísticas de Nielsen

> [!NOTE]
> **1.** Visibilidade do estado do sistema.
> **2.** Correspondência entre o sistema e o mundo real.
> **3.** Controle e liberdade do usuário.
> **4.** Consistência e padronização.
> **5.** Reconhecimento em vez de memorização.
> **6.** Flexibilidade e eficiência de uso.
> **7.** Projeto estético e minimalista.
> **8.** Prevenção de erros.
> **9.** Suporte para reconhecer, diagnosticar e reparar erros.
> **10.** Ajuda e documentação.

1. **Visibilidade do estado do sistema:** oferecer feedback, adequado e no tempo certo, ao usuário.
    
    ![**Heurística é respeitada!**](../imagens/aula-12-01.png)
    
    **Heurística é respeitada!**
    
2. **Correspondência entre o sistema e o mundo real:** o sistema deve utilizar palavras, expressões e conceitos que são familiares aos usuários. Seguir a lógica e a linguagem que o usuário conhece.

![](../imagens/aula-12-02.png)

![**Heurística é respeitada!**](../imagens/aula-12-03.png)

**Heurística é respeitada!**

![](../imagens/aula-12-04.png)

iTunes 2.0
Organizado como uma biblioteca que contém sua biblioteca de mídia: música, filmes, shows, áudio books. Abaixo da biblioteca é a loja onde você pode comprar mais mídia para colocar em sua biblioteca.

**Heurística é respeitada!**

1. **Controle e liberdade do usuário:** deixar o usuário experimentar e errar, sem prejuízos.

![](../imagens/aula-12-05.png)

![](../imagens/aula-12-06.png)

**Heurística é respeitada!**

1. **Consistência e padronização:** tudo que é logicamente assemelhado tem uma aparência parecida, e vice-versa. O designer deve seguir as convenções da plataforma ou do ambiente computacional.
    - *Onde se localiza o carrinho de compras nos sites de e-commerce?*

![](../imagens/aula-12-07.png)

![](../imagens/aula-12-08.png)

                                                              **Heurística é respeitada!**

![](../imagens/aula-12-09.png)

![](../imagens/aula-12-10.png)

**Heurística é respeitada!**

- Um grande exemplo de consistência e padronização é o Google (Material Design). [https://material.io/](https://material.io/)

![](../imagens/aula-12-11.png)

1. **Reconhecimento em vez de memorização:** dar pistas do que os controles de interface significam.

**Heurística respeitada!**

![](../imagens/aula-12-12.png)

![](../imagens/aula-12-13.png)

**Heurística violada!**

1. **Flexibilidade e eficiência de uso:** acomodar preferências pessoais e evolução de desempenho do usuário. 
    - Atalhos – invisíveis para o usuário iniciante – geralmente aceleram a interação do usuário experiente, de modo que o sistema possa atender a usuários inexperientes e experientes.

![](../imagens/aula-12-14.png)

![](../imagens/aula-12-15.png)

                      **Heurística violada!**

Opções de acesso apenas com mouse.

![](../imagens/aula-12-16.png)

                  **Heurística respeitada!**

1. **Projeto estético e minimalista:** apresentar uma interface agradável aos sentidos e que não contenha mais do que o necessário.

![](../imagens/aula-12-17.png)

**Heurística violada!**

Imagens e cores distrativas.

Uma mesma situação pode violar mais de uma heurística.

![](../imagens/aula-12-18.png)

                   **Heurística respeitada!**

1. **Prevenção de erros:** melhor do que uma boa mensagem de erro é um projeto cuidadoso que evite que um problema ocorra, caso isso seja possível.

![](../imagens/aula-12-19.png)

1. **Ajude os usuários a reconhecerem, diagnosticarem e se recuperarem de erros:** dar informação contextualizada sobre erros possíveis e suas soluções.

![](../imagens/aula-12-20.png)

                     **Heurística violada!**

![](../imagens/aula-12-21.png)

                    **Heurística respeitada!**

![](../imagens/aula-12-22.png)

1. **Ajuda e documentação:** é necessário oferecer ajuda e documentação de alta qualidade. Tais informações devem ser facilmente encontradas, focadas na tarefa do usuário, enumerar passos concretos a serem realizados e não ser muito extensas.

![](../imagens/aula-12-23.png)

![](../imagens/aula-12-24.png)

                                                           **Heurística respeitada!**

---

## Como fazer avaliação heurística?

### Procedimento

- **Determinação da Proposta de Design**
    - Apresentação: papel, protótipo ou produto acabado?
    - Verificação das condições gerais da inspeção: material completo e inspecionável a contento?
- **Navegação Geral pelo Sistema (ou sua representação)**
    - Qual o sentido geral que o avaliador dá ao sistema que vai analisar em detalhe?
- **Determinação do Perfil dos Usuários**
    - Quem são os usuários (suas características e contextos individuais, sociais, culturais)?
    - O que almejam realizar com o produto (principais metas)?
- **Determinação de Cenários de Uso**
    - Em que situações hipotéticas mas plenamente plausíveis os usuários (em que os avaliadores estão pensando quando fazem sua inspeção) poderiam encontrar-se?
- **Observação:** Por vezes os avaliadores fazem inspeções de caráter mais geral, sem instanciar usuários específicos ou cenários de uso (é o caso por exemplo de produtos que têm problemas de usabilidade óbvios e demasiado graves).
- Cada avaliador
    - é guiado por um conjunto de heurísticas (princípios e regras básicas para o design);
    - julga a **conformidade** do produto aos princípios e regras selecionados;
    - anota que princípios e regras foram infringidos e onde;
    - julga a gravidade dos problemas encontrados;
    - gera um relatório individual com suas conclusões e comentários.
- As sessões individuais têm duração de 1 a 2 horas. A interface é examinada mais de uma vez a fim de descobrir infrações dos princípios e regras heurísticas adotadas.

### Resultado da Avaliação Heurística

- Um relatório CONSOLIDADO contendo o consenso dos especialistas sobre:
    - Problemas que acham que os usuários vão encontrar, e por quê;
    - Grau de severidade de cada problema (a escala normalmente usada é de 1 (menos severo) a 5 (mais severo);
    - Recomendações sobre:
        - Como resolver os problemas prioritários (ou seja, mais severos);
        - Como resolver problemas fáceis e rápidos de eliminar;
        - Alternativas de encaminhamento de solução de outros problemas.

### Qualificação dos Problemas: Localização

- Localização
    - em um único local na interface.
    - em dois ou mais locais na interface, casualmente.
    - na estrutura geral da interface, de forma sistemática.
    - pode ser algo que “não está lá”, ou seja, precisa ser incluído na interface.

### Qualificação dos Problemas: Gravidade

- Gravidade (ou Severidade)
    - **frequência** com que o problema ocorre.
        - É um problema comum ou raro?
    - **impacto** do problema.
        - Será fácil ou difícil para os usuários superarem o problema?
    - **persistência** do problema.
        - É um problema que ocorre apenas uma vez e que os usuários conseguem superar facilmente, ou os usuários sofrerão com o problema repetidas vezes.

### Escala de Gravidade

- **4: Catastrófico**
    - é imperativo consertar este problema antes do lançamento do produto.
    - muitos usuários não conseguirão atingir seus objetivos (para eles, o produto não funciona).
- **3: Problema grande**
    - importante de ser consertado; deve receber alta prioridade.
    - muitos usuários ficarão muito insatisfeitos.
- **2: Problema pequeno**
    - o conserto deste problema é desejável, mas deve receber baixa prioridade.
    - alguns usuários ficarão insatisfeitos em momentos específicos.
- **1: Problema cosmético**

### Modelo de Tabela

![](../imagens/aula-12-25.png)

### Atividades da Avaliação Heurística

![](../imagens/aula-12-26.png)

---

---

[← Histórias de Usuários - HUs](11-historias-de-usuarios-hus.md) | [📚 Modelos, Métodos e Técnicas de Engenharia de Software](../README.md)
