# Comandos Git

> 💻 **Programação de Soluções Computacionais** · Aula 13 de 32  
> 📅 19/09/2023 · 👤 Danilo de Souza

## Explicações de funcionamento GIT

1. **Branches (Ramos):** Um branch no Git é simplesmente um ponteiro móvel para um desses commits. De maneira simplificada, os ramos (branches) no Git são semelhantes a um ramo de uma árvore, onde o tronco seria a base do código. Desse modo é possível criar diversos ramos e fazer alterações, enquanto a base permanece intacta. Por padrão o ramo principal é denominado de main (master, na versão antiga).
2. **Versões:** No Git, cada commit representa uma versão específica do seu projeto. Você pode pensar em um commit como uma captura instantânea do seu projeto em um determinado ponto no tempo. Cada commit tem um identificador único (chamado de hash SHA) e inclui informações sobre o autor do commit, a data e hora do commit e uma mensagem de commit que descreve as alterações feitas.
3. **Commits:** Um commit no Git é um ponto no histórico do seu projeto que você pode voltar mais tarde se necessário. Quando você faz um commit, o Git registra as alterações que você fez no seu projeto desde o último commit. Essas alterações podem incluir adicionar novos arquivos, modificar arquivos existentes ou excluir arquivos.
4. **Merge (Mesclagem):** Mesclagem é o jeito do Git de unificar um histórico bifurcado. O comando git merge permite que você pegue as linhas de desenvolvimento independentes criadas pelo git branch e as integre em uma ramificação única. O Git merge vai combinar várias sequências de commits em um histórico unificado.
5. **Links:**

[Git merge | Atlassian Git Tutorial](https://www.atlassian.com/br/git/tutorials/using-branches/git-merge)

[[Tutorial Git] git branch: O que são branches (ramos) no Git?](https://dev.to/womakerscode/tutorial-git-o-que-sao-branches-ramos-no-git-57pn)

---

## Comandos Essenciais

1. **git config:** Configura detalhes do usuário como nome e e-mail. Exemplo:
    
    `$ git config –global user.name “Seu nome”
    $ git config –global user.email “Seu email”`
    
2. **git init:** Inicia um novo repositório Git. Exemplo:
    
    `$ git init`
    
3. **git clone:** Faz uma cópia de um repositório existente. Exemplo:
    
    `git clone <URL do seu projeto>`
    
4. **git add:** Adiciona novos arquivos ou alterações de arquivos existentes ao índice. Exemplo:
    
    `$ git add seu_arquivo
    $ git add *`
    
5. **git commit:** Registra as alterações feitas no índice. Exemplo:
    
    `$ git commit -m "Sua mensagem de commit"`
    
6. **git status:** Mostra o estado do diretório de trabalho. Exemplo:
    
    `$ git status`
    
7. **git push:** Envia as alterações para o repositório remoto. Exemplo:
    
    `$ git push origin <branch-name>`
    
8. **git pull:** Busca e integra as alterações do repositório remoto. Exemplo:
    
    `$ git pull origin <branch-name>`
    
9. **git branch:** Lista, cria ou exclui branches. Exemplo:
    
    `$ git branch (lista os branches)
    $ git branch <branch-name> (cria um novo branch)
    $ git branch -d <branch-name> (exclui um branch)`
    
10. **git checkout:** Muda para um branch diferente ou cria um novo branch. Exemplo:
    
    `git checkout -b <branch-name>`
    
11. **git merge:** Combina dois ou mais históricos de desenvolvimento juntos. Exemplo:
    
    `$ git merge <branch-name>`
    

---

## Mais alguns comandos

1. **git diff:** Mostra as diferenças entre os arquivos no seu diretório de trabalho e o índice. Exemplo:
    
    `$ git diff`
    
2. **git revert:** Desfaz as alterações de um commit específico. Exemplo:
    
    `$ git revert <commit-id>`
    
3. **git stash:** Salva temporariamente todas as alterações que você fez no seu diretório de trabalho que ainda não foram commitadas. Exemplo:
    
    `$ git stash`
    
4. **git reset:** Desfaz as alterações até um ponto específico. Exemplo:
    
    `$ git reset --hard <commit-id>`
    
5. **git rm:** Remove arquivos do índice de preparação e do diretório de trabalho. Exemplo:
    
    `$ git rm <file-name>`
    
6. **git log:** Exibe o histórico de commits. Exemplo:
    
    `$ git log`
    
7. **git show:** Mostra várias alterações entre commits, commit e árvore de trabalho, etc. Exemplo:
    
    `$ git show <commit-id>`
    
8. **git tag:** É usado para marcar pontos específicos no histórico como importantes. Exemplo:
    
    `$ git tag <tag-name>`
    
9. **git fetch:** Este comando baixa objetos e referências de outro repositório. Exemplo:
    
    `$ git fetch origin`
    

---

---

[← Linguagem de Programação Java II](12-linguagem-de-programacao-java-ii.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Programação Orientada a Objetos III →](14-programacao-orientada-a-objetos-iii.md)
