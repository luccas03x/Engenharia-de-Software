# Carrinho de E-commerce com Flask e SQLite

> 📱 **Usabilidade, Desenvolvimento Web, Mobile e Jogos** · Aula 2 de 2  
> 📅 05/10/2026 · 👤 Fabio Tadeu, Nelson Augusto  
> 📎 [Material da aula (PDF)](../materiais/aula-02-carrinho-de-e-commerce-com-flask-e-sqlite.pdf)

## **O que foi construído**

- Nesta aula construímos, passo a passo, um **carrinho de compras** de e-commerce usando **Python**, **Flask** e **SQLite**.
- A aula foi dividida em **6 partes** ao longo de 100 minutos. Cada parte acrescenta uma funcionalidade e tem um **checkpoint**, que precisa funcionar antes de passar para a próxima.

| Tecnologia | Função |
| --- | --- |
| **Python 3** | Linguagem principal |
| **Flask** | Framework web: rotas, session e templates |
| **sqlite3** | Banco de dados (biblioteca padrão do Python, sem ORM) |
| **Jinja** | Templates HTML |

> [!NOTE]
> **Ideia principal:** os **produtos** e os **itens do carrinho** ficam no **banco de dados**. A **session** do Flask guarda **somente** um identificador do carrinho, o `cart_id`. As queries são sempre **parametrizadas** com `?`, nunca concatenando strings.

---

## **Arquitetura do Sistema**

![](../imagens/aula-02-01.png)

- O **navegador** faz as requisições HTTP para as **rotas** do Flask.
- As rotas usam o arquivo **db.py** para conversar com o banco **loja.db**.
- A **session** guarda só o `cart_id`, gerado com `uuid4()`.
- No final, tudo vira um **blueprint**, que pode ser plugado em qualquer outro site Flask.

---

## **O Banco de Dados**

![](../imagens/aula-02-02.png)

```sql
CREATE TABLE produtos (
    id    TEXT PRIMARY KEY,
    nome  TEXT NOT NULL,
    preco REAL NOT NULL
);

CREATE TABLE itens_carrinho (
    cart_id    TEXT NOT NULL,
    produto_id TEXT NOT NULL,
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    PRIMARY KEY (cart_id, produto_id),
    FOREIGN KEY (produto_id) REFERENCES produtos(id)
);
```

- Cada carrinho é identificado por um `cart_id`. Vários carrinhos podem existir no mesmo banco.
- A **chave primária composta** `(cart_id, produto_id)` impede que o mesmo produto apareça duas vezes no mesmo carrinho. Se o produto for adicionado de novo, só a **quantidade** aumenta.
- O `CHECK (quantidade > 0)` impede que fique um item com quantidade zero no banco.

---

## **Parte 1: Schema, Seed e Vitrine**

1. Criar as tabelas `produtos` e `itens_carrinho`.
2. Popular o catálogo com 3 produtos usando `INSERT OR IGNORE` (assim, rodar de novo não duplica os produtos).
3. Fazer a rota `GET /` mostrar a vitrine lendo do banco.

```python
@app.route("/")
def vitrine():
    with connect(DB_PATH) as conn:
        produtos = conn.execute("SELECT id, nome, preco FROM produtos").fetchall()
    return render_template("vitrine.html", produtos=produtos)
```

- **Checkpoint:** a página inicial mostra **Caderno**, **Caneta** e **Mochila**, vindos do `loja.db`.
- O catálogo fica no **banco**, e nunca em uma lista Python solta dentro da rota.

---

## **Parte 2: Adicionar ao Carrinho (UPSERT)**

- O **UPSERT** é uma operação que **insere** a linha se ela não existe ou **atualiza** se ela já existe.

```python
import uuid

def get_cart_id():
    if "cart_id" not in session:
        session["cart_id"] = str(uuid.uuid4())
    return session["cart_id"]

@app.route("/add", methods=["POST"])
def add():
    produto_id = request.form["produto_id"]
    with connect(DB_PATH) as conn:
        conn.execute("""
            INSERT INTO itens_carrinho (cart_id, produto_id, quantidade)
            VALUES (?, ?, 1)
            ON CONFLICT (cart_id, produto_id)
            DO UPDATE SET quantidade = quantidade + 1
        """, (get_cart_id(), produto_id))
    flash("Produto adicionado ao carrinho!")
    return redirect(url_for("vitrine"))
```

- **Checkpoint:** adicionar o Caderno duas vezes deixa **quantidade = 2** na mesma linha.

---

## **Parte 3: Página do Carrinho com JOIN**

- A tabela `itens_carrinho` só tem o **id** do produto. Para mostrar o **nome** e o **preço**, juntamos as duas tabelas com um **JOIN**.

```python
@app.route("/carrinho")
def carrinho():
    with connect(DB_PATH) as conn:
        conn.row_factory = sqlite3.Row
        itens = conn.execute("""
            SELECT p.id, p.nome, p.preco, i.quantidade
            FROM itens_carrinho i
            JOIN produtos p ON p.id = i.produto_id
            WHERE i.cart_id = ?
        """, (get_cart_id(),)).fetchall()
    return render_template("carrinho.html", itens=itens)
```

- O `row_factory = sqlite3.Row` permite acessar as colunas **pelo nome** (`item["nome"]`) em vez da posição (`item[1]`).
- Sem o JOIN, seria preciso fazer **uma query para cada item** do carrinho. Com ele, é tudo em uma query só.

---

## **Parte 4: Alterar Quantidade e Remover**

Tudo é feito com **formulários POST** simples, sem JavaScript.

```sql
-- alterar a quantidade
UPDATE itens_carrinho SET quantidade = ?
WHERE cart_id = ? AND produto_id = ?;

-- remover o item
DELETE FROM itens_carrinho
WHERE cart_id = ? AND produto_id = ?;
```

- Se o usuário zerar a quantidade, o item deve ser **removido** com `DELETE`, porque deixar `quantidade = 0` viola o `CHECK` da tabela.
- **Checkpoint:** os botões **+**, **−** e **Remover** se refletem no banco.

---

## **Parte 5: Total, Carrinho Vazio e o Bug Proposital**

- O **total** do carrinho deve ser calculado **no banco**, com `SUM`:

```sql
SELECT SUM(p.preco * i.quantidade) AS total
FROM itens_carrinho i
JOIN produtos p ON p.id = i.produto_id
WHERE i.cart_id = ?;
```

- O código da parte 5 vinha com um **bug proposital** no cálculo do total, que mostrava um valor errado. A correção foi trocar o cálculo pela query com `SUM`.
- **Empty state:** quando o carrinho está vazio, a página precisa mostrar uma **mensagem clara** (ex.: "Seu carrinho está vazio"), e não uma tabela em branco.

> [!NOTE]
> **Importante:** o total deve **nascer no banco** com `SUM`, e nunca em um loop Python. Assim ele sempre bate com os dados que estão gravados.

---

## **Parte 6: Blueprint e Integração no Site**

- Um **blueprint** é um "pedaço" de aplicação Flask que pode ser registrado em outro app. Ele permite reaproveitar o carrinho em qualquer site.
- O carrinho foi movido para uma pasta `carrinho/`, com `__init__.py` e `db.py`, e registrado no site principal:

```python
from carrinho import carrinho_bp

app.register_blueprint(carrinho_bp)
```

- O carrinho usa o **mesmo** `loja.db` do site, sem duplicar o arquivo.
- **Checkpoint:** um **badge** no cabeçalho mostra a quantidade de itens (calculada com `SUM(quantidade)`), e o total está correto depois da correção da parte 5.

---

## **Fluxo Completo de uma Compra**

![](../imagens/aula-02-03.png)

O `cart_id` passa por todas as rotas pela session, mas os dados reais (nome, preço, quantidade e total) **sempre** vêm do banco.

---

## **Dicas e Armadilhas Comuns**

| Problema | Solução |
| --- | --- |
| **SQL Injection** | Nunca montar a query com f-string (`f"... WHERE id = '{produto_id}'"`). Sempre usar `?` e passar os valores separados. |
| **Session vazia** | Conferir se o `app.secret_key` está definido e se o `get_cart_id()` é chamado antes das queries. |
| **loja.db travado** | Usar sempre `with connect(DB_PATH) as conn:`, que fecha a conexão sozinho. |
| **Total errado** | Calcular com `SUM(preco * quantidade)` no SQL. |
| **Quantidade = 0** | Remover a linha com `DELETE`. |

---

## **Checklist de Usabilidade do Carrinho**

Ao final, o carrinho foi avaliado com este checklist:

- Mensagem (*flash*) de confirmação ao adicionar um item.
- Badge do cabeçalho com a quantidade certa, vinda do banco.
- Página do carrinho com nome, preço e quantidade.
- Alterar a quantidade funciona sem JavaScript.
- Remover um item faz ele sumir da página.
- Mensagem clara quando o carrinho está vazio.
- Total correto depois da correção do bug.
- Os itens continuam lá depois de recarregar a página.

---

### **Ticket de Saída**

1. **O que a session guarda: a lista de produtos ou só o `cart_id`?** Só o `cart_id`. A session é guardada em um cookie, que é pequeno e fica com o usuário. Os dados de verdade ficam no banco, que é a fonte da verdade.
2. **Por que usar `?` nas queries?** Para evitar **SQL Injection**. Com o `?`, o banco trata o valor sempre como dado, e nunca como parte do comando SQL.
3. **Onde calcular o total?** Com `SUM` no SQL, porque o resultado vem direto dos dados gravados, sem depender de um loop no Python.

---

[← Introdução à Interação Humano-Computador](01-introducao-a-interacao-humano-computador.md) | [📚 Usabilidade, Desenvolvimento Web, Mobile e Jogos](../README.md)
