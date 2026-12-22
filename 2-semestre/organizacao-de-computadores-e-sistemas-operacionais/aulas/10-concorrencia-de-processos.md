# Concorrência de processos

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 10 de 21  
> 📅 29/09/2023 · 👤 Cleber Silva  
> 📎 [Material da aula (PDF)](../materiais/aula-10-concorrencia-de-processos.pdf)

## Concorrência / Problemas

- O acesso de dois ou mais processos a recursos compartilhados pode trazer problemas que comprometam a integridade das informações.
- Temos dois processos, A e B que utilizam uma variável X (do sistema) de modo compartilhado e apresentam as seguintes instruções:
    
    
    | Processo A | Processo B |
    | --- | --- |
    | X = X+1 | X = X-1 |
- Se admitirmos que o valor inicial de X é 0 e que os processos serão executados na ordem A depois B, teremos a seguinte sequência:
    
    
    | Executando proc. A | Executando proc. B |
    | --- | --- |
    | X = X+1 | X = X - 1 |
    | **Valor de X (RAM)** | **Valor de X (RAM)** |
    | X = 1 | X = 0 |
- Agora vamos lembrar que estamos trabalhando com linguagens de alto nível.
- Uma instrução escrita pelo programador (ex: x = x + 1), será decodificada em algumas outras.
- Desta forma o mais correto seria demonstrar o exemplo anterior da seguinte forma:
    
    
    | Executando proc. A | Executando proc. B |
    | --- | --- |
    | 1) Ler X na memória | 1) Ler X na memória |
    | 2) Somar 1 em X | 2) Subtrair 1 em X |
    | 3) Escrever X na memória | 3) Escrever X na memória |
    | **Valor de X (RAM)** | **Valor de X (RAM)** |
    | X = 0 | X = 1 |
    | X = 0 | X = 1 |
    | X = 1 | X = 0 |
- O processo A obtém o valor de X na memória que é o 0 (instrução 1).
- Adiciona 1 (instrução 2).
- E atualiza o valor de X na memória (instrução 3).
- Somente neste momento, o valor de X é escrito na memória, passando a ser 1.
- O processo B, repetirá a mesma sequência, subtraindo ao invés de somar.
- Até este momento tudo certo.
- Mas e se ao invés de B executar após o término de A, B estiver concorrendo com o processo A?
- E se por algum motivo (preempção por tempo ou por prioridade), ganhar a CPU, antes do término de A?
- O que pode acontecer?
- Vamos supor a sequência a seguir:
    
    
    | Executando proc. A | Valor de X (RAM) |
    | --- | --- |
    | 1) Ler X na memória | X = 0 |
    | 2) Somar 1 em X | X = 0 |
    | **Proc. A é interrompido** |  |
    | **Proc. B assume a CPU** |  |
    | 1) Ler X na memória | X = 0 |
    | 2) Subtrair 1 de X | X = 0 |
    | 3) Escrever X na memória | X = -1 |
    | **Proc. A retorna** |  |
    | 3) Escrever X na memória | X = 1 |
- O que ocorreu?
- Um grande erro!
- X deveria estar com o valor 0, mas por uma infeliz coincidência terminou com o valor 1!
- Houve perda de integridade dos dados.
- Na prática é como se o processo B não tivesse rodado, pois tudo que ele fez (em relação a X) foi perdido!

---

## Concorrência / Solução Teórica

- Para evitar esse problema, processos não podem acessar um determinado recurso que um outro processo estiver utilizando.
- Para que isto ocorra é estabelecida uma solução como “**região crítica**”.
- Quando um processo estiver na região crítica, outro processo tem que aguardar que ele saia da região crítica.
- Ao sair da região crítica, o processo libera o recurso, para que então outro processo possa utilizá-lo (entrar na sua região crítica).
- Esta situação é designada “**Exclusão mútua**”.
- Desta forma, retomando o mesmo exemplo, teríamos:
    
    
    | Processo A | Processo B |
    | --- | --- |
    | Região crítica de X | Região crítica de X |
    | X = X +1 | X = X - 1 |
    | Fim da região crítica de X | Fim da região crítica de X |

---

## Concorrência / Race Condition

- Caso um processo seja muito mais lento que outro, poderá demorar para liberar a região crítica por muito tempo.
- Outro problema é que podemos ter vários processos aguardando a liberação da região crítica.
- Um processo poderá sofrer **STARVATION**, ou seja, permanecer de forma indefinida aguardando para entrar na região crítica.
- Quando processos concorrentes sofrem algum dos problemas descritos anteriormente, denomina-se que ocorreu uma **Race Condition**.
- Para que a solução implementada seja viável, devemos evitar que ocorra uma Race Condition.
- Condições para evitar a Race Condition:
    - Garantir que apenas 1 processo esteja na região crítica.
    - Solução não deve depender da velocidade ou quantidade de CPU’s.
    - Processos fora da região crítica não devem bloquear outros processos.
    - Um processo não deve aguardar indefinidamente sua vez.

---

## Concorrência / Soluções de Hardware

### Desabilitar Interrupções

- Todo o problema discutido, surgiu por causa da Interrupção de um processo que não tinha completado sua região crítica.
- A solução é simples: antes de entrar na região crítica o processo desabilita as interrupções, restabelecendo-as após sair da região crítica.
    
    
    | Processo A | Processo B |
    | --- | --- |
    | Desabilita Int( ) | Desabilita Int ( ) |
    | X = X+1 | X = X-1 |
    | Habilita Int ( ) | Habilita Int ( ) |
- Problema: Caso não sejam restabelecidas as interrupções, o funcionamento do sistema será comprometido.
- Ou seja, não se deve permitir que um processo acesse uma instrução (privilegiada) do S.O.
- Pode comprometer o funcionamento do sistema.

---

### Instrução TLS (Test and Lock Set)

- Uma única instrução acessa uma variável de controle, testa o valor e troca o conteúdo da mesma.
- Dessa forma, pode ser utilizada para deixar a informação que a região crítica está presa.

---

### Semáforos

- O semáforo implementa a exclusão mútua através do uso de uma variável global de controle.
- A ideia básica é trabalhar com os valores binários 0 e 1.
- Sendo que 1 significa que aquele recurso está disponível, se 0 ele está ocupado.
- Os semáforos utilizam duas instruções atômicas (TLS) Down e Up.
- Ao entrar na região crítica o processo faz uma instrução Down, decrementando o valor do semáforo (inicialmente 1) para 0.
- Se algum outro processo tentar entrar na região crítica, vai encontrar o valor 0 e ficará aguardando.
- Quando o processo for sair da região crítica é ativada a instrução Up que incrementa a variável de controle para 1.
- Desta forma, fica liberado o acesso da região crítica para os demais processos.
    
    
    | Processo A | Processo B |
    | --- | --- |
    | Down (n) | Down (n) |
    | X = X + 1 | X = X - 1 |
    | Up (n) | Up (n) |

---

### Monitores

- O monitor é uma rotina que contém todas as formas de região crítica descritas como procedimentos.
- Nesta rotina estão inclusas todas as variáveis de controle.
- Quando um determinado processo (X), chama um destes procedimentos, o monitor verifica se já existe outro processo que tenha chamado este mesmo procedimento.
- Se sim, o processo X ficará aguardando.
- A vantagem dos monitores sobre os semáforos é que sua implementação é única, e as rotinas o acessam de forma parametrizada.

---

### Troca de Mensagens

- Dois ou mais processos trocam mensagens a fim de garantir que exista sincronização na execução dos processos.
- A troca permite sinalizar quando um processo toma um recurso exclusivo para si.
- Esta troca pode ser:
    - Direta, quando ocorre a troca de mensagens é entre os processos.
    - Indireta, quando existe uma espécie de “mailbox”, onde as mensagens são lidas e gravadas.

---

## Deadlock

- Legendas:

![](../imagens/aula-10-01.png)

Processo.

![](../imagens/aula-10-02.png)

Recurso.

![](../imagens/aula-10-03.png)

Processo prende recurso em modo exclusivo.

![](../imagens/aula-10-04.png)

Processo precisa prender um recurso em modo exclusivo.

---

### Deadlock - Dada a situação

Processo A prende em modo exclusivo o Recurso 1. Processo B prende em modo exclusivo o Recurso 2.

Processo A precisa prender o Recurso 2. Processo B precisa prender o Recurso 2.

![](../imagens/aula-10-05.png)

- **Definição:** “Um conjunto de processos está em deadlock se cada processo do conjunto, está esperando por um recurso, que somente outro processo do conjunto pode liberar.”
- Condições para que ocorram Deadlock:
    1. Recursos dedicados — Exclusão mútua.
    2. Requisição de novos recursos, enquanto são mantidos os atuais.
    3. Recursos não preemptivos — precisam ser liberados explicitamente pelo detentor.
    4. Encadeamento circular de recursos, ou seja, um processo espera por outro e vice-versa.

---

![](../imagens/aula-10-06.png)

- Temos carros em quatro sentidos diferentes.
- Os que estão no sentido “A” pedem espaço para os que estão no sentido B.
- Mas o perdido é negado.
- E em vez de liberar espaço para os que estão no sentido A, os que estão no sentido B solicitam espaço para os que estão no sentido C.
- Mas o pedido é negado.
- E em vez de liberar espaço para os que estão no sentido B, os que estão no sentido C solicitam espaço para os que estão no sentido D.
- Mas o pedido é negado.
- E em vez de liberar um espaço para os que estão no sentido C, os que estão no sentido D solicitam espaço para os que estão no sentido A.
- E assim, estamos em um impasse, ou seja, em Deadlock.

---

---

[← Memória Principal](09-memoria-principal.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Memória Cache →](11-memoria-cache.md)
