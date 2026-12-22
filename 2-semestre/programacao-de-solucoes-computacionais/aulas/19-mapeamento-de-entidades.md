# Mapeamento de Entidades

> 💻 **Programação de Soluções Computacionais** · Aula 19 de 32  
> 📅 03/10/2023 · 👤 Danilo de Souza  
> 📎 [Material da aula (PPTX)](../materiais/aula-19-mapeamento-de-entidades.pptx)

- Mapear alterando a representação do módulo conceitual para o modelo lógico.
- Auxilia na tradução do modelo conceitual para a implementação.
- Torna-se necessário quando deseja-se utilizar o SGBD (Sistema Gerenciador de Banco de Dados).
- Alguns detalhes (regras).
- O atributo identificador se torna chave primária.
- Atributos compostos são convertidos em atributos simples, mapeados em colunas.
- Atributos derivados não são mapeados.
- Atributos multivalorados.
    - Mapeados como, n colunas.
    - Cria-se uma nova entidade.

---

**1º Exemplo (Atributo identificador e atributo composto):**

*Entidade Cliente, Atributos, cpf (identificador) e nome.*

*Atributo composto endereço (rua, bairro, cidade, estado).*

![](../imagens/aula-19-01.png)

![](../imagens/aula-19-02.png)

---

**2º Exemplo (Atributo multivalorado):**

*Entidade Pessoa, Atributos, identificador (identificador) e nome.*

*Atributo multivalorado telefone (celular e residencial).*

![](../imagens/aula-19-03.png)

![](../imagens/aula-19-04.png)

---

**Mapeamento de entidades fracas:**

*Entidade Funcionário, Atributos, id (identificador) nome e idade.*

*Entidade Dependente, Atributos, código (identificador) e nome.*

![](../imagens/aula-19-05.png)

![](../imagens/aula-19-06.png)

---

**Mapeando relacionamentos 1:1**

*Entidade Carro, Atributos, placa (identificador) cor e modelo.*

*Entidade motor, Atributos, código (identificador) e tipo.*

![](../imagens/aula-19-07.png)

![](../imagens/aula-19-08.png)

---

**Mapeando relacionamentos 1:N**

*Entidade pessoa, Atributos, cpf (identificador) nome e idade.*

*Entidade tênis, Atributos, código (identificador) modelo e marca.*

![](../imagens/aula-19-09.png)

![](../imagens/aula-19-10.png)

---

**Mapeando relacionamentos N:N**

*Entidade funcionário, Atributos, id (identificador) nome e idade.*

*Entidade projeto, Atributos, código (identificador) e nome.*

![](../imagens/aula-19-11.png)

![](../imagens/aula-19-12.png)

---

---

[← Desenvolvendo um jogo](18-desenvolvendo-um-jogo.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Modelo Relacional de Dados →](20-modelo-relacional-de-dados.md)
