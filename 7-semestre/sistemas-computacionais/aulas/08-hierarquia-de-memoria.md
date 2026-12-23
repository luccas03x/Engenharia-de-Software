# Hierarquia de Memória

> 💾 **Sistemas Computacionais** · Aula 8 de 8  
> 📅 24/04/2026 · 👤 Priscila Correa, Edgard Luiz  
> 📎 [Material da aula (PDF)](../materiais/aula-08-hierarquia-de-memoria.pdf)

## **O Problema da Memória**

- O desempenho de um sistema computacional depende de três coisas: **computação**, **comunicação** e **armazenamento**.
- A memória ideal teria **tamanho ilimitado** e **acesso instantâneo**. Mas esses dois requisitos são **contraditórios**:
    - Quanto **maior** a memória, mais **lenta** ela é.
    - Quanto mais **rápida**, mais **cara**.
- **Solução:** criar uma **hierarquia de memória**, que dá ao processador a "ilusão" de uma memória grande e rápida ao mesmo tempo.

---

## **Exemplo do Estudante na Biblioteca**

Um estudante precisa consultar 10 livros. Ir até a estante e voltar leva 1 minuto, procurar o livro leva 1 minuto e consultar leva 30 segundos.

| Estratégia | Como funciona | Tempo total |
| --- | --- | --- |
| **Um livro por vez** | Vai à estante, pega um livro, volta, consulta, repete | **25 minutos** |
| **Mesa com espaço** | Pega todos os livros de uma vez e deixa na mesa | **16 minutos** |
| **Folha de rascunho** | Anota na folha os trechos mais importantes | Ainda mais rápido, mas cabe menos informação |

- A **estante** é como o disco, a **mesa** é como a memória principal e a **folha de rascunho** é como a cache.

---

## **Princípio da Localidade**

É o que faz a hierarquia funcionar: os programas não acessam a memória de forma aleatória.

| Tipo | Ideia | Exemplo |
| --- | --- | --- |
| **Localidade temporal** | Um item acessado tende a ser acessado **de novo em pouco tempo** | Laços (*loops*) |
| **Localidade espacial** | Um item acessado faz os **itens próximos** serem acessados logo depois | Execução sequencial, percorrer um vetor |

> [!NOTE]
> **Importante:** por causa da localidade espacial, os dados são transferidos entre os níveis em **blocos** (ou páginas), e não um por um. A forma de escrever um programa (por exemplo, a ordem de acesso a um vetor grande) afeta o desempenho.

---

## **Níveis da Hierarquia**

```text
 Mais rápido, menor e mais caro
        ▲
   Registradores
   Cache (L1, L2, L3)
   Memória principal (RAM)
   Memória secundária (disco)
        ▼
 Mais lento, maior e mais barato
```

| Nível | Tamanho | Tempo de acesso | Quem gerencia |
| --- | --- | --- | --- |
| **Registradores** | < 1 KB | 0,25 a 0,5 ns | Compilador |
| **Cache** | < 16 MB | 0,5 a 5 ns | Hardware |
| **Memória principal** | < 16 GB | 50 a 70 ns | Sistema operacional |
| **Disco** | > 100 GB | 5 a 20 ms | Sistema operacional |

- Os níveis são **subconjuntos** uns dos outros: o que está em um nível também está no nível de baixo.
- A hierarquia só funciona bem se **quase todos** os acessos forem resolvidos nos níveis de cima.

---

## **Exercícios (POSCOMP)**

**1. (POSCOMP 2007)** Cache com latência de 1 ns e memória principal com 100 ns. A memória principal só é acessada quando o dado não está na cache. Qual a maior taxa de *miss* para o tempo médio ser no máximo 2 ns?

$$t_{médio} = 1 + \text{miss} \cdot 100 \le 2 \;\Rightarrow\; \text{miss} \le 0{,}01$$

- **Resposta: d) 1%**

**2. (POSCOMP 2003)** Colocar uma cache entre o processador e a RAM:

- **Resposta: c) Diminui o tráfego no barramento de memória**, porque muitos acessos são resolvidos na própria cache.

**3. (POSCOMP 2011)** Um sistema passa muito tempo com a CPU **ociosa** e tem um **alto volume de acessos a disco**. O que melhora o desempenho?

- **Resposta: b) Aumentar a memória.** Com pouca RAM, o sistema fica trocando dados com o disco (*swap*) e a CPU espera.

**4. (POSCOMP 2013)** O que fica no nível **mais alto** da hierarquia?

- **Resposta: e) Registradores do processador.**

---

[← Árvores de Decisão](07-arvores-de-decisao.md) | [📚 Sistemas Computacionais](../README.md)
