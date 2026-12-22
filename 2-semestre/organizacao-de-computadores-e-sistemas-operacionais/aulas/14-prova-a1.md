# Prova A1

> 🖥️ **Organização de Computadores e Sistemas Operacionais** · Aula 14 de 21  
> 📅 20/10/2023 · 👤 Cleber Silva  
> 📎 [Material da aula (PDF)](../materiais/aula-14-prova-a1.pdf)

**Exercício 1 —** Os sistemas operacionais são o núcleo invisível de qualquer dispositivo de compu-tação, desempenhando um papel fundamental na gestão de recursos de hardware e na interação entre o usuário e a máquina. Eles funcionam como um supervisor, coordenando as atividades de todos os programas e aplicativos em execução, alocando eficientemente memória, tempo de processador e outros recursos essenciais.

Um dos conceitos mais importantes em SO é o “**escalonamento de processos**”. Explique com suas palavras a diferença do algoritmo de escalonamento preemptivo e não preemptivo.

*A principal diferença entre eles está na maneira como tratam a interrupção ou mudança na tarefa.*

*Escalonamento Não Preemptivo:*

- *Também conhecido como escalonamento cooperativo.*
- *Nesse tipo de escalonamento, um processo em execução cede voluntariamente a CPU para outros processos.*
- *A CPU só é liberada quando o processo em execução decide liberá-la ou quando o processo entra em um estado de espera (por exemplo, aguardando entrada/saída).*
- *Os processos cooperam para garantir que a CPU seja compartilhada de maneira justa.*
- *Isso significa que um processo pode monopolizar a CPU se não ceder o controle, causando problemas de responsividade do sistema.*

*Escalonamento Preemptivo:*

- *Nesse tipo de escalonamento, o sistema operacional pode interromper um processo em execução a qualquer momento, mesmo que o processo não tenha terminado sua execução.*
- *As interrupções podem ocorrer por várias razões, como a chegada de um processo de alta prioridade ou o término de uma operação de E/S.*
- *O sistema operacional decide quando e por quanto tempo cada processo pode utilizar a CPU, garantindo que todos os processos tenham a chance de serem executados de acordo com sua prioridade.*
- *Isso permite um controle mais rígido sobre a CPU e a capacidade de responder a eventos em tempo real.*

*Em resumo, a diferença fundamental é que o escalonamento preemptivo permite ao sistema operacional interromper um processo em execução, enquanto o escalonamento não preemptivo depende da cooperação dos processos para liberar a CPU. O escalonamento preemptivo é mais eficaz para sistemas multitarefa onde a responsividade e o controle estrito da CPU são necessários, enquanto o escalonamento não preemptivo é menos intrusivo, mas pode ser suscetível a problemas de desempenho se um processo não cooperar adequadamente.*

---

**Exercício 2 —** Os sistemas operacionais são o alicerce invisível da computação moderna. Eles desempenham um papel central na gestão dos recursos de hardware, permitindo que aplicativos e programas funcionem de maneira eficiente em uma variedade de dispositivos, desde computadores pessoais a servidores em data centers.

Um dos conceitos mais importantes de um SO é o conceito sobre escalonamento de processo. Explique a ideia central do algoritmo SJF.

- *A tradução dá bem uma ideia de como esse algoritmo trabalha: shortest job first, o menor processo primeiro.*
- *Mas muita atenção, não estamos falando “menor” em relação ao tamanho do executável, nem mesmo em ocupação de memória, mas sim, em tempo de execução.*
- *Esse algoritmo de escalonamento associa cada processo ao seu tempo de execução, organizando a fila de prontos por este critério.*
- *A fila é ordenada, portanto, do menor, para o maior processo.*
- *Dessa forma, quando o processo está livre, o processo em estado de pronto que precisar de menos tempo de CPU para terminar seu processamento é selecionado para execução.*
- *O escalonamento SJF favorece os processos que executam programas menores, além de reduzir o tempo médio de espera em relação ao FIFO.*
- *O problema em relação a esse algoritmo é determinar, exatamente, quanto tempo de CPU cada processo necessita para terminar seu processamento.*

---

---

[← Sistema de Numeração II](13-sistema-de-numeracao-ii.md) | [📚 Organização de Computadores e Sistemas Operacionais](../README.md) | [Análise de Desempenho & Benchmarks →](15-analise-de-desempenho-benchmarks.md)
