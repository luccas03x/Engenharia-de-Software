# Algoritmos pt. 2

> 💻 **Programação de Soluções Computacionais** · Aula 4 de 32  
> 📅 28/08/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-04-algoritmos-pt-2.pdf)

## Linguagens de Programação

### Classificação das Linguagens

**Linguagens de Alto Nível:**

- Linguagem próxima ao ser humano.
- Grande maioria é em inglês.
- Alto poder de expressividade.

**Linguagens de Baixo Nível:**

- Mais próxima da máquina.
- Pouco Legível.
- Pouca expressividade.

**“Linguagens de Médio Nível”**

---

### Compilação X Interpretação

**Compilação:**

- Código-fonte gera um código em linguagem de máquina: código-objeto.
- Só é carregado em memória no momento da execução.

**Interpretação:**

- Não gera um código-objeto, as instruções são traduzidas somente no tempo de execução. De instrução a instrução.

---

### Compiladores

Vão servir para transformar o código-fonte em linguagem de máquina.

![](../imagens/aula-04-01.png)

---

### 1ª Geração - Linguagem máquina

- Conjunto de dígitos binários do “instruction set” do processador.
- Os programas correm apenas no computador para o qual foram projetados.

![](../imagens/aula-04-02.png)

---

### 2ª Geração - Assembler

- Mnemônicas do “*instruction set*” do processador
    - Assemblador — Programa que traduz o código assembly para linguagem máquina.
- Os programas funcionam apenas num tipo de processador:
    - Mov → 00001100
    - int → 10001101
- Desenvolvimento de programas muito difícil e demorado.

![Assembly para o IBM-PC.](../imagens/aula-04-03.png)

Assembly para o IBM-PC.

**Desvantagens**

- Pequeno número de instruções.
    - Programas longos.
    - Pouco legíveis.
    - Difíceis de modificar.
- Utiliza diretamente os recursos da máquina.
- Os programas não são portáteis entre computadores.

**Vantagens**

- Código optimizado.
- Velocidade de processamento elevado.
- Controle total do hardware.

---

### 3ª Geração - Linguagens de Médio a Alto Nível

- Uma instrução pode corresponder a um grande número de instruções em assembly.
    - Instruções em linguagem natural.
        - write, read, print, …
        - Ler, escrever, repetir, …
- Linguagens de propósito geral.
    - Cálculo matemática.
    - Gestão de documentos.
    - Controle.

- Exemplos:
    - Basic
    - Pascal
    - C
    - Cobol
    - Fortran

![Basic](../imagens/aula-04-04.png)

Basic

![C](../imagens/aula-04-05.png)

C

![Pascal](../imagens/aula-04-06.png)

Pascal

![Fortran](../imagens/aula-04-07.png)

Fortran

![Cobol](../imagens/aula-04-08.png)

Cobol

---

### 4ª Geração - Linguagens de alto nível com aplicações a áreas concretas

- Funções muito específicas.
    - Gestão de bases de dados.
    - Elaboração de relatórios.
    - Geração de ecrãs.

- Exemplos:
    - DBASE.
    - SQL.
    - CLIPPER.

![DBASE](../imagens/aula-04-09.png)

DBASE

![SQL](../imagens/aula-04-10.png)

SQL

---

### 5ª Geração - Linguagens de muito alto nível

- Programação declarativa
    - Declaração dos problemas
    - Métodos específicos de resolução dos problemas
- Linguagens de Inteligência Artificial
    - Prolog
    

![Prolog](../imagens/aula-04-11.png)

Prolog

---

### Programação Imperativa X Declarativa

**Programação imperativa**

- “Qual é o procedimento que resolve o problema?”
    - Descrição pormenorizada de como um problema deve ser resolvido.
        - Algoritmo.
    - O computador segue os passos descritos no programa.

**Programação declarativa**

- “Qual é o problema?”
    - O programador declara o conhecimento necessário para a resolução do problema.
    - A linguagem possui métodos próprios para a resolução dos problemas.
        - Inferência.

**Exemplo de linguagem imperativa**

![](../imagens/aula-04-12.png)

**Exemplo de linguagem declarativa**

![](../imagens/aula-04-13.png)

---

## Resolução de Problemas

### Algoritmo

**Origem da palavra**

- al-Khwariszmi - Matemático árabe.
    - Algoritmo.
    - Algarismo.

**Definição**

- É uma sequência finita de passos ou instruções, ordenadas de forma lógica, que levam a execução de uma tarefa ou solução de um problema.

---

### Componentes de um Algoritmo

**Problema**

- Conjunto das possíveis entradas.
- Conjunto das saídas.
- Conjunto das operações válidas.

**Solução Algorítmica**

- Conjunto ordenado de operações válidas que transformam o conjunto de entradas na saída desejada.

![](../imagens/aula-04-14.png)

---

### Exemplos

Como se constroem algoritmos?

> *“A formulação de um problema é frequentemente mais essencial do que a sua solução, a qual pode ser meramente uma questão de habilidade matemática ou experimental.”*
Einstein
> 

**Problema**

Trocar uma lâmpada fundida.

**Algoritmo 1**

Retirar a lâmpada fundida.

Colocar a lâmpada boa.

**Entrada**

- Lâmpada fundida.
- Lâmpada nova.
- Escada.

**Saída**

- Lâmpada nova a funcionar.

**Operações válidas**

- Retirar a lâmpada.
- Colocar a lâmpada.
- Subir a escada.
- Descer a escada.

**Algoritmo 2**

- Subir a escada.
- Retirar a lâmpada fundida.
- Colocar a lâmpada boa.
- Descer a escada.

**Entrada**

- Lâmpada fundida.
- Lâmpada nova.
- Escada.
- Caixote de reciclagem.

**Saída**

- Lâmpada nova a funcionar.
- Lâmpada fundida na reciclagem.

**Operações válidas**

- Retirar a lâmpada.
- Colocar a lâmpada.
- Subir a escada.
- Descer a escada.
- Deitar a lâmpada na reciclagem.

**Algoritmo 3**

- Subir a escada.
- Retirar a lâmpada fundida.
- Colocar a lâmpada boa.
- Descer a escada.
- Colocara a lâmpada fundida na reciclagem.

**Entrada**

- Lâmpada nova.
- Escada.
- Caixote de reciclagem.

**Saída**

- Lâmpada nova a funcionar.

**Operações válidas**

- Retirar a lâmpada.
- Colocar a lâmpada.
- Subir a escada.
- Descer a escada.
- Deslocar a escada.
- Deitar a lâmpada na reciclagem.

**Algoritmo 3**

- Colocar a escada debaixo da lâmpada.
- Colocar a lâmpada boa no bolso.
- Subir a escada.
- Retirar a lâmpada fundida.
- Colocar a lâmpada boa.
- Descer a escada.
- Colocar a lâmpada fundida na reciclagem.
- Arrumar a escada.

É um bom algoritmo?

---

### Características dos bons algoritmos

**Interagir com o utilizador**

- Realiza uma tarefa útil ao utilizador.
- Resolve o problema.

**Ser finito**

- Termina sempre e com o resultado previsto.

**Ser corretamente definido**

- Instruções claras que o utilizador consegue compreender e seguir.

**Ser eficaz**

- Resolve sempre o problema mesmo nas situações mais problemáticas.

**Ser eficiente**

- Utiliza o mínimo de recursos possíveis.

---

### É um bom algoritmo?

- Interagir com o utilizador.
- Ser finito.
- Ser corretamente definido.
- Ser eficaz.
- Ser eficiente.

**Algoritmo 3**

- Colocar a escada debaixo da lâmpada.
- Colocar a lâmpada boa no bolso.
- Subir a escada.
- Retirar a lâmpada fundida.
- Colocar a lâmpada boa.
- Descer a escada.
- Colocar a lâmpada fundida na reciclagem.
- Arrumar a escada.

---

### Conclusão

**O algoritmo não é a solução de um problema**

- É uma forma de chegar à solução.

**Não se aprende**

- A copiar algoritmos.
- Ler algoritmos prontos.
- A decorar algoritmos.

**Aprende-se**

- Construindo algoritmos.
- Testando algoritmos.

**Qual é o problema?**

- O que pretendemos do algoritmo.

**Definir quais são os dados que entram**

- Qual a situação atual.
- O que é necessário para resolver o problema.

**Definir quais são os dados que saem**

- Qual a situação final.
- Que resultados devem ser apresentados.

**Definir o Algoritmo**

- Definir quais as instruções disponíveis/necessárias.
- Organizar as instruções de forma a resolver o problema.
- Transformar as entradas na saída.

**Testar o algoritmo**

- Verificar se resolve o problema.
- Verificar se resolve todos os casos.

**Otimizar os algoritmos**

- Verificar se não utiliza recursos supérfluos.

---

---

[← Algoritmo](03-algoritmo.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Lógica de Programação →](05-logica-de-programacao.md)
