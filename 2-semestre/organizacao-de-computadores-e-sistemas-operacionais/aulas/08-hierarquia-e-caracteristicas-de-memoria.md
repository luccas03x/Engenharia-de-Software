# Hierarquia e Características de Memória

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 8 de 21  
> 📅 28/09/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-08-hierarquia-e-caracteristicas-de-memoria.pdf)

## Hierarquia de Memória - Diagrama

![](../imagens/aula-08-01.png)

![               Hierarquias de memória de quatro ou cinco níveis.](../imagens/aula-08-02.png)

               Hierarquias de memória de quatro ou cinco níveis.

---

## Hierarquia de Memória - Papéis

- Memória Principal.
    - Armazenar programas em execução com os respectivos dados.
- Memória Secundária.
    - Armazenar todos os programas e dados.
- Backup = cópia de segurança.
    - Migrando principalmente para a nuvem.
    - Servidores de armazenamento (*Storage*) na nuvem, ou locais.
- Cache visa melhorar o desempenho da memória principal que é lenta.

---

### Localização

- CPU.
    - Registradores.
- Interna.
    - Acessíveis diretamente pela CPU.
        - Memória Cache.
        - Memória Principal.
- Externa.
    - Periféricos de armazenamento.
        - Memória Secundária.

---

### Hierarquia Contextualizada

![](../imagens/aula-08-03.png)

---

### Unidade de Transferência

- Tamanho de palavra:
    - A unidade de organização natural.
- Unidade de transferência:
    - Palavra (ou Byte).
    - Bloco (ou setor).

---

### Desempenho

- Tempo de acesso:
    - Tempo entre apresentar o endereço e obter os dados válidos.
- Tempo de ciclo de memória:
    - Tempo que pode ser exigido para a memória se “recuperar” antes do próximo acesso.
    - Tempo de ciclo é acesso + recuperação.
- Taxa de transferência:
    - Taxa de dados que pode ser lida ou escrita ao longo do tempo (MB/s).

---

## Métodos de acesso

- Formas de acessar (encontrar) os dados em cada memória.
    - Sequencial.
    - Direto.
    - Associativo.
    - Aleatório.
- **Sequencial:**
    - Começa no início e lê em ordem.
    - Tempo de acesso depende da localização dos dados e local anterior.
    - Por exemplo: fita.
- **Direto:**
    - Blocos individuais possuem endereço exclusivo.
    - Acesso saltando para vizinhança, mais busca sequencial.
    - Tempo de acesso depende da localização e local anterior.
    - Por exemplo: discos.
- **Aleatório:**
    - Endereços individuais identificam localizações com exatidão.
    - Tempo de acesso é independente da localização ou acesso anterior.
    - Por exemplo: memória principal (DRAM).
- **Associativo:**
    - Dados são localizados por uma comparação com conteúdo de uma parte de armazenamento.
    - Tempo de acesso é independente do local ou acesso anterior.
    - Por exemplo: cache.

---

### Mídias

- Semicondutor.
    - RAM, ROM e Flash.
- Magnéticas.
    - Disco e fita.
- Ópticas.
    - CD, DVD e Blu-Ray.

---

### Características físicas

- Volatilidade.
    - Os dados permanecem quando não há energia?
- Apagável ou não.
- Consumo de energia.

### Outras características

- Organização.
    - Arranjo físico dos bits em palavras ou blocos.
- Portabilidade.
- Capacidade.
    - Quantidade de posições X tamanho da posição.
- Frequência de acesso.

---

## Visão geral do sistema de memória do computador

![](../imagens/aula-08-04.png)

---

## Características em relação à hierarquia

![Capacidade X Tempo de Acesso X Custo por GB.](../imagens/aula-08-05.png)

Capacidade X Tempo de Acesso X Custo por GB.

---

## Características x Hierarquia

![](../imagens/aula-08-06.png)

---

## Registradores

- A memória mais básica do computador.
- CPU precisa ter algum espaço de trabalho (armazenamento temporário).
- Número e função variam entre projetos de processador.
- Uma das principais decisões de projeto.
- Mais alto nível de hierarquia de memória.
- 2 tipos:
    - Visíveis ao usuário (programa).
    - De controle e de Estado (unidade de controle).

---

### Registradores Visíveis ao Usuário

- Uso geral (Acumulador).
- Dados.
- Endereços.
- Códigos de condição/flags/indicadores.
    - Sinal.
    - Zero.
    - *Carry* (vai um).
    - *Borrow* (empresta um).
    - *Overflow* (estouro).

---

### Registradores de Controle e Estado

- Contador de programa (PC)
- Registrador de instrução (IR)
- Registrador de endereço de memória (MAR)
- Registrador *buffer* de memória
- *Program Status Word* (PSW)
    - Inclui *flags* (códigos condicionais)
    - Habilitar / desabilitar interrupção.
    - Modo supervisor.
    - Configurações de clock.

---

---

[← Subprocessos e Threads](07-subprocessos-e-threads.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Memória Principal →](09-memoria-principal.md)
