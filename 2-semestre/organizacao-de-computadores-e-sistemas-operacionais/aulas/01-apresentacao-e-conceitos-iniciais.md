# Apresentação e Conceitos Iniciais

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 1 de 21  
> 📅 25/08/2023 · 👤 Cleber Silva

## Metas de Compreensão

- Conhecer a organização de computadores.
- Entender o funcionamento da Unidade Central de Processamento, entrada e saída de dados.
- Entender os modos de endereçamento e conjunto de instruções e os mecanismos de interrupção e de exceção.
- Aplicar os conceitos de barramento, comunicações, interfaces e periféricos. Conhecer as arquiteturas RISC e CISC.
- Desenvolver sistemas operacionais.
- Entender concorrência em sistemas operacionais.
- Estudar estrutura no sistema operacional.
- Aplicar processos e threads.
- Compreender sincronização e comunicação entre processos.
- Implementar gerência de processadores.
- Estudar gerência de memórias.
- Desenvolver sistemas operacionais distribuídos e sistemas operacionais de redes.

---

## Conceitos Básicos

Você já teve curiosidade de saber como é um computador por dentro e como ele trabalha?

Quais são seus componentes e como eles se relacionam?

- Um computador precisa de vários circuitos interligados, componentes elétricos e eletrônicos para desempenhar suas funções. A parte física, que corresponde ao hardware, é comandada por conjuntos de instruções, conhecidos como programas, que definem os comandos que o computador deve executar. Assim, os programas correspondem ao software, a parte lógica do computador.
- Os computadores modernos são capazes de executar várias instruções básicas em frações de segundo e fazem muitos cálculos e comparações de modo bastante rápido. Diferentemente dos seres humanos, que usam o sistema decimal para fazer cálculos, os computadores utilizam o sistema binário, que lhes permite realizar suas operações de forma mais adequada.

Um sistema de computação compreende **dois elementos básicos**:

- **Hardware:** conjunto de componentes mecânicos, elétricos e eletrônicos com os quais são construídos os computadores e equipamentos periféricos.
- **Software:** conjunto de programas, procedimentos e documentação que permitem utilizar o processamento fornecida pelo hardware.

---

### SO - Interface

![](../imagens/aula-01-01.png)

![](../imagens/aula-01-02.png)

---

### Tendência de Software

- Hoje, existem muitas fontes para obtenção de software e muito mais recursos para que os usuários criem suas próprias aplicações de software customizadas.
- O uso crescente de software de código aberto e de ferramentas de software baseadas na nuvem exemplifica essa tendência.
- **Linguagem de programação de aplicativos:** Para aplicações empresariais, as mais importantes linguagens de programação são: Java, C#, Cobol, Delphi, PHP, .Net, …

---

### Benefícios trazidos pelo computador

- Confiabilidade e Exatidão.
- Precisão no controle de processos.
- Aumento da produtividade.
- Análise de grandes quantidades de informação.
- Auxílio à tomada de decisões.
- Agilidade nas operações.
- Redução da burocracia.

### Características do Computador

- Alta velocidade de processamento.
- Alta capacidade de armazenamento.
- Possibilidade de replicação.
- Processamento ininterrupto.
- Programável.

---

## Tipos de computadores

- Computadores pessoais (*desktop*).
- Computadores portáteis (*notebooks*).
- Computadores muito portáteis.
- Servidores.
- Mainframes.
- Supercomputadores.

---

### Computadores de Mesa (*desktop*)

- Desktops: também conhecido como PC - Personal Computer, microcomputadores, ou computadores domésticos.
- Terminal de Rede: Unidade central de processamento - CPU e memória mínima. Projetado para ser usado em uma rede de computadores. Às vezes chamado de cliente magro (thin client). Realiza a interface entre o usuário e um servidor.

---

### Computadores portáteis

- Computadores pequenos e leves — *notebooks*, *netbooks*.
- Suas capacidades se comparam às dos computadores de mesa:
    - Processamento e memória similares.
    - Disco rígido, CD/DVD…
- Capacidade de conexão em rede cabeada e sem fio (Wi-Fi).

---

### Computadores muito portáteis

- Usos:
    - Agenda de compromissos, contatos, tarefas.
    - Rodam versões reduzidas de software: processador de texto, planilhas eletrônicas, editores de texto, e-mail, web…
    - Acesso sem fio (Wi-Fi ou celular) à Internet.
- Exemplos:
    - Palm.
    - Pocket PC.
    - BlackBerry.
    - Smartphones.

---

### Mainframes

- Computadores muito grandes e potentes:
    - Capazes de processar bilhões de instruções por segundo.
    - Grande capacidade de armazenamento de dados.
- Frequentemente usados para aplicações com milhares de usuários:
    - Sistemas de reservas de passagens aéreas, hotéis.
    - Sistemas financeiros (bancos, seguradoras, financeiras).
    - Servidores de bancos de dados corporativos.

---

### Supercomputadores

- Os computadores mais rápidos e mais poderosos.
- Capazes de processar trilhões de instruções por segundo.
- Usados para aplicações muito sofisticadas que requerem gigantescas manipulações de dados:
    - Previsão do tempo.
    - Simulações e cálculos de alta precisão.
    - Efeitos especiais para cinema.
    - Militares.

---

## Evolução

- Computador, essa palavra vem de **computar.**
- Computar nasceu de **calcular.**
- Então o computador nasceu de uma calculadora?
- Por isso que dizem que o **ábaco** foi o primeiro “computador”, na verdade ele era usado para calcular, computar.
- Então no século XIX chegou um grande aliado matemático.
- Boole trouxe a lógica matemática.
- Essa “invenção” de Boole possibilitou um grande avanço na área de circuitos eletrônicos e consequentemente na área que conhecemos hoje como arquitetura de computadores.
- Ainda no século XIX foi construído uma máquina analítica.
- O criador foi <u>Charles Babbage</u>.
- Ele é considerado por muitos como o “pai” da computação, pois a máquina construída possuía memória e programa.

---

### Evolução (1ª Geração)

- E no século XX os computadores ganharam “gerações”.
- A 1ª geração ocorreu entre 1951-1959.
- Circuitos e Válvulas.
- Máquinas enormes.
- Alto consumo de energia.
- O principal computador foi o Eniac.
- Possuía em torno de 19000 válvulas.

![](../imagens/aula-01-03.png)

---

### Evolução (2ª Geração)

- A 2ª geração trocou as válvulas por transistores.
- Essa troca possibilitou:
    - Maior velocidade.
    - Diminuir (um pouco) o tamanho do computador.
    - A utilização para uso comercial.

![](../imagens/aula-01-04.png)

---

### Evolução (3ª Geração)

- A 3ª geração ocorreu entre 1965 e 1975.
- Nesta geração foram usados os circuitos integrados, substituindo os transistores.
- Esses computadores “ganharam” um tamanho que conhecemos como Desktop.
- Outro ponto importante que modificou foi a capacidade de processamento (aumento bastante essa capacidade).
- Foi nessa geração que surgiram os chips.
- Também foi nessa geração que começou a ser comercializado como Computador Pessoal.

---

### Evolução (4ª Geração)

- A 4ª geração começou em 1975.
- Criação dos microprocessadores.
- Melhoria da capacidade de processamento.
- Melhoria na atenção ao computador pessoal.

![](../imagens/aula-01-05.png)

---

### Evolução (5ª Geração)

- A 5ª geração começou em meados de 1990.
- Trouxe transformação em:
    - Barramentos.
    - Memória.
    - Processadores.

![](../imagens/aula-01-06.png)

- Foco no computador pessoal, que também é utilizado em empresas.
- Exemplo (**Intel i7**):
    - Cerca de dois bilhões de transistores.
    - Quatro unidades de processamento (cores).
    - 149 mm² de área de silício.

---

---

[📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Introdução →](02-introducao.md)
