# Análise de Desempenho & Benchmarks

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 15 de 21  
> 📅 26/10/2023 · 👤 Carlos Noriega  
> 📎 [Material da aula (PDF)](../materiais/aula-15-analise-de-desempenho-benchmarks.pdf)

### Introdução

O desempenho de um sistema computacional pode ser medido através de uma série de parâmetros quantitativos e, eventualmente qualitativos, em um processo ao qual se dá o nome de análise de desempenho.

Através da análise, ou avaliação, de desempenho é possível comparar sistemas computacionais entre si, avaliar o custo-benefício de aquisição ou expansão de um sistema, avaliar, ou prever, o impacto de alterações na configuração do sistema para seu desempenho final. Também é possível aplicar as técnicas de análise em máquinas virtuais, comparando o desempenho do sistema virtualizado com o desempenho do sistema hospedeiro, ou de um sistema físico correspondente, bem como avaliar o ganho de desempenho de um cluster (aglomerado) computacional, em relação a um sistema componente do cluster individualmente.

Desta forma a análise de desempenho se torna importante para o planejamento estratégico e requer investimento de capital intelectual e, muitas vezes, também financeiro.

O mapa mental a seguir sintetiza alguns dos principais conceitos sobre a avaliação de desempenho:

![](../imagens/aula-15-01.png)

Os benchmarks são uma das principais ferramentas para avaliação de desempenho ao potencializar a comparação entre diferentes sistemas utilizando uma carga de trabalho padronizada que pode corresponder a uma utilização real, ou a um “stress” do sistema, realizando uma análise quantitativa.

As métricas a serem usadas para avaliar o desempenho de um sistema são importantes. Quais métricas você analisaria ao avaliar a compra de um carro novo, um aparelho de ar condicionado, ou uma geladeira?

Aqui no Brasil os selos do Inmetro e, principalmente, do Procel (Programa Nacional de Conservação de Energia Elétrica - [www.procelinfo.com.br](http://www.procelinfo.com.br/) e [www2.inmetro.gov.br/pbe/](http://www2.inmetro.gov.br/pbe/)) nos ajudam a entender a utilidade da avaliação de desempenho para comparação de sistemas e boas métricas. Para o desempenho de sistemas computacionais precisamos escolher as métricas adequadas. Talvez
algumas delas também se enquadrem no selo da Procel, mas em geral a listagem incluirá muitas outras.

Existem diversos benchmarks disponíveis, muitos cuidadosamente elaborados para aplicações específicas, outros mais simples e talvez até pouco úteis. Existem benchmarks “*free and open source*” e outros caríssimos.

Há sites com resultados de benchmarks que podem ser úteis para comparação de desempenho de componente (microprocessadores, placas de vídeo, HDs, etc.) como o [www.cpubenchmark.net](http://www.cpubenchmark.net) e, especialmente, a listagem dos maiores supercomputadores em atividade no planeta, referência na área de HPC (*High Performance Computing*), o top500.org.

---

### Cuidados com o benchmark

Uma “fragilidade” dos benchmarks é que eles podem não representar plenamente a aplicação a ser usada, ou a forma como o sistema será usado. Ao tomarmos as partes medidas pelo todo o resultado da avaliação pode não corresponder à realidade. É preciso ter uma boa ideia do profile (perfil) da aplicação ou do uso do sistema para escolher o benchmark ou os testes adequados.

Outro ponto fraco é que sistemas e aplicações podem ser otimizadas para benchmarks “padrão” de forma a mascarar seu desempenho. Um bom exemplo é destacado na nota explicativa da “aposentadoria” do benchmark de JavaScript Optane ([https://v8.dev/blog/retiring-octane](https://v8.dev/blog/retiring-octane)).

Os autores relatam que estavam sendo feitas otimizações para o código do benchmark e não para todas as aplicações, o que os levou a descontinuarem o projeto pois já haviam levado um grande benefício à comunidade ao incentivar a melhoria das “Java Script engines”, mas mantê-lo no ar começava a ser prejudicial. Resumindo o ponto, a análise quantitativa pode não corresponder à análise qualitativa!

---

### Medindo o desempenho de sistema

Dois programas muito populares para Windows que incorporam pequenas ferramentas de benchmark de CPU são a ferramenta de compactação de arquivos open source 7zip ([www.7-zip.org](http://www.7-zip.org/)) e a ferramenta de identificação de hardware freeware CPU-Z ([www.cpuid.com](http://www.cpuid.com/)).

No primeiro caso a métrica utilizada é MIPS, ou **Milhões de Instruções Por Segundo**, tanto para a compressão como para a descompressão, o que, aliado aos parâmetros que podem ser variados e as outras informações fornecidas é bastante compreensível e comparável, embora limitada a esse tipo de processamento. Já no caso do CPU-Z o resultado é um valor numérico de difícil interpretação. Por mais que seja possível comparar o resultado com uma referência no programa, ou outro sistema, não há muita informação sobre o que de fato esse número significa e seu uso deve ser feito com certa parcimônia.

Para avaliar o desempenho de discos no Windows a Microsoft disponibiliza a ferramenta DISKPD em seu GitHub:  [https://github.com/microsoft/diskspd](https://github.com/microsoft/diskspd). Há também o Crystal Disk Mark, disponível em [https://crystalmark.info/en/software/crystaldisk](https://crystalmark.info/en/software/crystaldisk)mark/

O sysbench (System Benchmark) é muito popular no Linux e outros Unix, e pode ser usado até no Windows com o WSL. Há opções de teste de I/O (E/S), CPU, memória e outros. Alguns exemplos:

- sysbench cpu run
    - Executa o teste de CPU que envolve cálculo de números primos.
    - Para ajustar o número de threads use: sysbench --threads=4 cpu run
- sysbench memory run
    - Executa o teste de memória.
    - Também é possível ajustar a quantidade de threads utilizada da mesma forma que no item anterior.
    - Consulte a ajuda para verificar testes de I/O e banco de dados.

O hdparm serve para obter parâmetros e configurar discos nos sistemas Linux e também possui opções para a realização de testes de performance. Use:

- hdparm -t /dev/sda
    - para testar o desempenho de leitura do disco.
- hdparm -T /dev/sda
    - para testar o desempenho de leitura do cache de disco.

O comando dd também permite realizar testes de disco. Na linha de comando o 7zip (7z b) permite testar o desempenho da CPU de forma similar à interface gráfica. Outros comandos Linux úteis para benchmark, ou simplesmente coleta de informações e estatísticas do sistema são procinfo, vmstat, iostat, mpstat e pidstat. O comando time permite avaliar o tempo de execução de um outro processo e vários outros parâmetros. Execute time nomedoprograma. Na maior parte das distribuições haverá uma saída mais completa executando /usr/bin/time -- verbose nomedoprograma. O kernel do Linux possui uma ferramenta de profiling e benchmark no comando perf.

---

### Medindo o desempenho de rede

Para avaliar o desempenho de redes o iPerf é uma ferramenta muito útil nos sistemas Unix e Linux. Se sua intenção é avaliar o desempenho da conexão com a Internet experimente a ferramenta do SIMET ([https://simet.nic.br/projetos/](https://simet.nic.br/projetos/)) mantida pelo [NIC.br](http://nic.br/).

**iPerf**

- iPerf3 - [https://iperf.fr/](https://iperf.fr/)
- Ferramenta de testes de desempenho de redes para os protocolos TCP, UDP e SCTP disponível para quase todos os sistemas operacionais.
- Tendo 2 sistemas disponíveis com o iPerf servidor um testebem simples pode ser feito executando no terminal:
    - No sistema que será o servidor do teste:
        - iperf3 -s
    - No sistema que será o cliente:
        - iperf3 -c 192.0.2.1
            - Substitua pelo IP do servidor.
- O resultado é algo como:
    
    ![](../imagens/aula-15-02.png)
    
- Para selecionar UDP, ao invés do TCP padrão, use a flag -u. Veja as demais opções na ajuda do iperf3, é possível selecionar tempo de teste, carga, parâmetros do TCP, formatação de exibição dos resultados, etc.
- Para testar o desempenho de servidores web o Siege e o Apache Benchmark podem ser muito úteis.

Um pouco de teoria e prática sobre a aceleração de sistemas A Lei de Ahmdal nos permite avaliar como a aceleração (ou melhoria) de uma parte específica de um sistema afeta o desempenho global do sistema e também abre caminho para discutir o equilíbrio de um sistema em termos de desempenho. Ela pode ser usada para avaliar uma melhoria dentro de um sistema, ou através de paralelismo em sistemas distribuídos como clusters e grids. Essa melhoria pode ser um simples
upgrade, ou até uma nova tecnologia. A fórmula da Lei de Ahmdal é a seguinte:

![](../imagens/aula-15-03.png)

Um exemplo de aplicação prática da Lei de Ahmdal: **Qual é o impacto no desempenho de um
sistema na troca de um HDD por um SSD?**

Há algum tempo fiz o upgrade de um notebook trocando o HDD, que virou HD externo com
um case USB 3.0, por um SSD. Antes e depois da troca usei alguns dos benchmarks de disco
mencionados anteriormente. Calculando a média de algumas rodadas de benchmark o ganho
de desempenho de disco médio foi de 7,67 vezes. Mas este é o ganho de desempenho obtido
no disco!

Na minha avaliação qualitativa o desempenho realmente fez parecer um novo notebook.
Usuário completamente satisfeito e isso importa muito. Mas, e quantitativamente!? Mas e se
eu precisasse avaliar isso antes de fazer o upgrade para ter certeza que o investimento valeria
a pena!? O custo realmente compensa o benefício? E se fosse uma situação menos óbvia do
que a troca de um HDD por um SSD? Ou um sistema de maior porte ainda sendo projetado
onde está sendo avaliada justamente as diferentes possibilidades de construção?

A Lei de Ahmdal acaba nos salvando dessas perguntas. Eu poderia obter o ganho de
desempenho de disco através dos datasheets, antes de adquirir um dispositivo novo, por
exemplo. E a aceleração geral dependerá do quanto o disco é usado no sistema. Geralmente
em servidores isso é mais facilmente mensurável. Em sistemas desktop de múltiplos usos isso
é literalmente uma incógnita. Aplicando então a Lei de Ahmdal tendo a aceleração usada
como 7,67 e variando a parcela de aceleração utilizada de 0 a 90% obtém-se o gráfico abaixo.

![](../imagens/aula-15-04.png)

---

---

[← Prova A1](14-prova-a1.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Operações Aritméticas com Binários →](16-operacoes-aritmeticas-com-binarios.md)
