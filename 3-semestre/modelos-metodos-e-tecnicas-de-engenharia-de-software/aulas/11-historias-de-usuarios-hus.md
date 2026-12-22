# Histórias de Usuários - HUs

> 👥 **Modelos, Métodos e Técnicas de Engenharia de Software** · Aula 11 de 12  
> 📅 07/05/2024 · 👤 Erica Rodrigues  
> 📎 [Material da aula (PDF)](../materiais/aula-11-historias-de-usuarios-hus.pdf)

## História de Usuário

- Uma história de usuário é um lembrete da necessidade do cliente.
- É uma forma para promover a comunicação e representar os requisitos (necessidades) mais do que documentá-los.

---

## Formato de história do usuário

![](../imagens/aula-11-01.png)

- Cartão
    - A HU deve caber em um cartão, contendo o suficiente para identificá-la.

![](../imagens/aula-11-02.png)

![](../imagens/aula-11-03.png)

- Conversa/Comunicação
    - Muita conversa é necessária para esclarecer dúvidas e detalhar o que é importante para implementar a HU.
    - Trabalhar com HU significa compreender que as conversas são contínuas (ao longo do processo).
    - Os melhores documentos nos ajudam a recordar nossas conversas, não as substituem.
- Confirmação
    - É nesta etapa que determinamos se o objetivo da HU é alcançado.
    - Os critérios de aceite confirmam que a HU foi implementada corretamente.
    - Os critérios de aceite devem ser definidos para cada HU **ANTES** que o time comece a implementá-la.

---

## Critérios de Aceite

- É um formato textual que **descreve como validar** uma história de usuário - HU.
- Uma HU tem alguns critérios de aceite (**CA - *acceptance criteria***).
- CAs fornecem uma lista de verificação que determina quando uma história de usuário está concluída, completa e funcionando.
- São como *check lists*
    - Para garantir que a história está entregando o que foi pedido e planejado em sua definição.
    - É um detalhamento maior sobre **o que deve ser entregue** naquela história, auxiliando também os desenvolvedores na definição e planejamento dos testes.
- **Cenário XX:** Não permitir salvar a inclusão de um novo ativo quando algum campo obrigatório não está preenchido.
    - **Dado que [contexto]** o Usuário incluiu um novo ativo de contrato ao realizar o cadastro do portfólio.
    - **Quando [evento]** o Usuário clica no botão de cadastrar ativo e algum dos campos obrigatórios não está preenchido.
    - **Então [resultado]** a inclusão não será salva e o sistema exibirá a mensagem ERROR_001. <Mensagens do sistema>

> [!NOTE]
> **HU (História do Usuário)**
>
> ---
>
> - COMO cliente.
> - GOSTARIA de sacar dinheiro no caixa eletrônico.
> - POIS ASSIM evitarei a fila do banco.

> [!NOTE]
> **CA (Critério de Aceite)**
>
> ---
>
> - O Cliente com saldo suficiente consegue sacar dinheiro na sua conta.
> - O cliente sem saldo suficiente não consegue sacar dinheiro da sua conta.
> - O cliente com saldo suficiente não consegue sacar dinheiro da sua conta se o caixa eletrônico não tiver dinheiro suficiente para o saque.

> Se uma história tiver + de 5 critérios de aceite, considere dividir em duas.
> 

---

### Exemplo - Sistema Whatsapp

- COMO usuário do Whatsapp.
- GOSTARIA de enviar mensagens de áudio.
- POIS ASSIM evitarei ligações telefônicas e poupo meu tempo.
- Critérios de aceite:
    - Usuário selecionou o contato que deseja enviar o áudio, realizou a gravação e o áudio foi enviado com sucesso.
    - Usuário não consegue enviar a mensagem de áudio porque a internet falhou, ou está sem conexão à internet.
    - Usuário não consegue enviar mensagem ao contato porque o mesmo o bloqueou.
    - Usuário não consegue enviar mensagem porque o aplicativo travou/parou.
    - Usuário não consegue enviar mensagem porque o aplicativo está fora do ar.

---

### Exemplo - Sistema Ulife

- COMO aluno do sistema Ulife.
- GOSTARIA de realizar a prova A1.
- POIS ASSIM terei flexibilidade de tempo e local para realizá-la.
- Critérios de aceite:
    - Aluno matriculado em um curso e turma realiza a prova com sucesso dentro do prazo previsto.
    - Aluno realiza a prova mas o sistema dá erro ao enviar a avaliação.
    - Aluno não consegue enviar a prova pois o prazo para entrega foi finalizado.
    - Aluno não consegue enviar a prova pois o servidor do Ulife está fora do ar.

---

---

[← Personas: Como Contar Histórias](10-personas-como-contar-historias.md) | [📚 Modelos, Métodos e Técnicas de Engenharia de Software](../README.md) | [Avaliação Heurística →](12-avaliacao-heuristica.md)
