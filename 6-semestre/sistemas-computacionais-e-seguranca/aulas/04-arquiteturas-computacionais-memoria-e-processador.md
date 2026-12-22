# Arquiteturas Computacionais, Memória e Processador

> 🔐 **Sistemas Computacionais e Segurança** · Aula 4 de 9  
> 📅 09/09/2025 · 👤 Inês Brosso  
> 📎 [Material da aula (PDF)](../materiais/aula-04-arquiteturas-computacionais-memoria-e.pdf)

## Processadores

O processador, também conhecido como **CPU** (Central Processing Unit), é o **cérebro do computador**. Entender como ele funciona e como os sistemas operacionais interagem com ele é essencial para quem estuda ou trabalha com tecnologia. Processadores controlam funções e executam operações em diversos dispositivos, como smartphones, PCs e câmeras.

---

### Como funciona o processador (CPU)

O processador executa instruções de programas e do sistema operacional em ciclos, chamados de

**ciclo de instrução**, que têm três etapas principais:

- **Busca (Fetch)**: A CPU busca a próxima instrução na memória RAM.
- **Decodificação (Decode)**: A instrução é interpretada para entender a operação a ser realizada.
- **Execução (Execute)**: A CPU realiza a operação, que pode ser um cálculo, movimentação de dados ou uma decisão lógica.

Essas etapas ocorrem bilhões de vezes por segundo, o que permite que múltiplos núcleos e

*threads* executem instruções simultaneamente.

---

### Componentes internos da CPU

A CPU é composta por:

- **UC (Unidade de Controle)**: Coordena todas as operações.
- **ULA (Unidade Lógica e Aritmética)**: Realiza cálculos e decisões lógicas.
- **Registradores**: Pequenas memórias internas ultrarrápidas.
- **Cache**: Uma memória intermediária entre a RAM e a CPU que acelera o acesso a dados frequentes.

---

### Tipos de processadores

Além da CPU, que é um processador de uso geral, existem **chips especializados** que realizam tarefas específicas. Alguns dos principais tipos de processadores encontrados em dispositivos eletrônicos de consumo são:

- **GPU (Unidade de Processamento Gráfico)**: Processa gráficos de forma eficiente. É fundamental para jogos, edição de vídeo e outras aplicações visuais. A GPU utiliza o processamento paralelo e pode ter centenas ou milhares de núcleos de processamento independentes.
- **NPU (Unidade de Processamento Neural)**: Acelera tarefas relacionadas à inteligência artificial, como *deep learning*, redes neurais e visão computacional. Também conhecida como
    
    **IPU** (Unidade de Processamento Inteligente), pode ser usada para melhorar a qualidade de imagem em Smart TVs através da técnica de *upscaling*.
    
- **DSP (Processador Digital de Sinal)**: Processa sinais digitais, como áudio e vídeo, em tempo real. É útil para tarefas como codificação e decodificação de vídeos, cancelamento de ruído em fones de ouvido e filtros de melhoria de imagem.
- **ISP (Processador de Sinal de Imagem)**: Processa as imagens capturadas por câmeras. Trabalha com a CPU e o DSP para gerenciar cores, reduzir ruídos e melhorar a nitidez de fotos e vídeos em celulares e outros eletrônicos.

---

### Propriedades dos processadores

Os processadores são definidos por várias propriedades:

- **Litografia**: É a tecnologia de fabricação usada na produção de um semicondutor. Ela afeta a densidade de transistores, a velocidade de processamento, a eficiência energética e o gerenciamento de calor do chip. A litografia é expressa em **nanômetros (nm)**; quanto menor o valor, maior a quantidade de transistores na mesma área física.
- **Transistores**: São componentes semicondutores, geralmente de silício, que agem como interruptores para controlar o fluxo de eletricidade e a execução de instruções e cálculos.
- **Arquitetura**: Refere-se ao projeto do chip e à forma como ele processa os dados. Existem dois tipos principais:
    - **Arquitetura von Neumann**: Usa uma única memória para armazenar dados e instruções. É mais comum em computadores pessoais. Sua limitação é o "gargalo de Von Neumann".
    - **Arquitetura Harvard**: Usa memórias separadas para dados e programas, permitindo que o processador acesse ambos simultaneamente. É mais rápida e usada em sistemas embarcados e microcontroladores.
- **Conjunto de instruções**: Refere-se às operações que o processador pode executar. Os tipos são:
    - **CISC** (Complex Instruction Set Computer): Usa um conjunto de instruções complexo e variado. Menos instruções por programa, mas cada uma é mais poderosa. Exemplo: Processadores Intel x86. A desvantagem é a execução mais lenta por instrução.
    - **RISC** (Reduced Instruction Set Computer): Usa um conjunto de instruções simples e rápidas. Mais instruções por programa, mas cada uma é executada rapidamente. Exemplo: Processadores ARM, usados em smartphones. A vantagem é a alta eficiência energética e desempenho.

---

## Outras Arquiteturas de Sistemas Computacionais

- **MIMD (Multiple Instruction, Multiple Data)**: Vários processadores executam diferentes instruções em diferentes dados. Exemplos de aplicação incluem supercomputadores e inteligência artificial.
- **SIMD (Single Instruction, Multiple Data)**: Uma única instrução é aplicada simultaneamente a múltiplos dados. As GPUs (placas gráficas) são um exemplo , usadas em jogos e processamento de imagem.
- **NUMA (Non-Uniform Memory Access)**: O acesso à memória varia de acordo com a localização do processador. É utilizada em servidores multiprocessados e oferece escalabilidade em sistemas com muitos núcleos.
- **Computação em Cluster**: Vários computadores interligados trabalham como um só. Cada computador é um "nodo". Esta arquitetura é utilizada em data centers e computação em nuvem para alta disponibilidade e processamento distribuído.

---

## Arquiteturas ARM e x86/x64

Atualmente, as arquiteturas **ARM** e **x86/x64** são as principais em smartphones e laptops.

---

### Smartphones: Arquitetura ARM

A arquitetura ARM é utilizada em quase todos os smartphones modernos, incluindo Android e iPhones (iOS). Por ser baseada em RISC, ela é otimizada para:

- Baixo consumo de energia.
- Alta eficiência térmica.
- Desempenho suficiente para multitarefas e aplicativos móveis.

Fabricantes como Apple, Samsung e Qualcomm usam chips ARM em seus SoCs (System on a Chip). Exemplos: Apple (chips M1/M2/M3), Qualcomm (Snapdragon) e Samsung (Exynos). A arquitetura ARM evoluiu com extensões como **Security (TrustZone®)**, **Advanced SIMD (NEON)**, **Virtualization** e **Cryptographic**.

---

### Laptops: x86/x64 vs. ARM

- **Arquitetura x86/x64 (tradicional)**: Dominada por Intel e AMD, é baseada em CISC. Suas vantagens são o **alto desempenho bruto** e a **compatibilidade** com a maioria dos softwares de desktop. É usada em notebooks tradicionais, PCs gamers e profissionais.
- **Arquitetura ARM (em crescimento)**: Está ganhando espaço em laptops com chips como o Apple Silicon e o Snapdragon X Series. As vantagens incluem **maior autonomia de bateria**, **menor aquecimento**, designs mais finos e leves, e integração com IA. O principal desafio é a **compatibilidade de software**.
- **Diferença entre x86 e x64**: A arquitetura **x86** é de 32 bits, com limitação de memória de 4 GB. A
    
    **x64** é de 64 bits e pode trabalhar com até 192 GB de memória. A arquitetura x64 também oferece melhor desempenho em programas pesados e maior estabilidade. Uma desvantagem do x64 é que nem todos os softwares e acessórios foram otimizados para ela, podendo sofrer perda de desempenho.
    

---

## Memória

A memória do computador armazena dados temporária ou permanentemente, servindo como uma ponte entre o processador e os dados em uso. Existem dois grandes grupos:

- **Memória volátil**: perde os dados quando o computador é desligado (ex: RAM e cache).
- **Memória não volátil**: mantém os dados mesmo sem energia (ex: HD e SSD).

---

### Hierarquia de Memória

As memórias são organizadas em uma hierarquia com base em capacidade, velocidade e custo. As mais próximas do processador são as menores, mais rápidas e mais caras.

- **Registradores**: A memória mais rápida, com a menor capacidade, dentro da CPU.
- **Cache**: Memória ultrarrápida entre o processador e a RAM. Usada para armazenar dados frequentemente acessados pelo processador.
- **Memória Principal (RAM)**: Armazena temporariamente os dados e programas em uso. É volátil.
- **Memória Externa (Disco)**: Armazena arquivos e o sistema operacional permanentemente. Tipos:
    - **HD** (Hard Disk Drive): Armazenamento magnético e mais lento.
    - **SSD** (Solid State Drive): Armazenamento eletrônico e muito mais rápido.
- **Memória Virtual**: Usa parte do disco rígido como uma extensão da RAM. Acontece quando a RAM está cheia, movendo dados menos usados para um arquivo no disco (como o *pagefile.sys* no Windows). A desvantagem é que é **mais lenta que a RAM**.
    - O gerenciamento da memória virtual pode ser **automático** (padrão) ou **manual**. O uso excessivo de memória virtual em SSDs pode reduzir a vida útil do disco.

---

## Diferenças entre Sistemas Operacionais

Embora o hardware seja o mesmo, os sistemas operacionais interagem com ele de formas diferentes.

- **Windows**: Usa gerenciadores de tarefas para distribuir processos entre núcleos. Foca em **compatibilidade e usabilidade**. Suporta multitarefa preemptiva.
- **Linux**: Permite controle mais granular sobre o uso da CPU, sendo ideal para servidores e ambientes de alto desempenho. Seu foco principal é o **desempenho e a estabilidade**.
- **macOS**: Otimizado para hardware Apple (chips ARM e x86). Gerencia recursos com foco em
    
    **eficiência energética e integração**.
    
- **Android/iOS**: Ambos usam arquitetura ARM e têm como foco a **economia de energia**. Gerenciam a CPU com base na prioridade de aplicativos.

---

## Redes

### O que são redes

Existem diversos tipos de redes, como redes com fio, redes sem fio, redes locais (**LAN**) e redes remotas, mas elas geralmente se resumem a dois conceitos: **redes locais e redes remotas**.

- **Serviços de rede**: Aplicações distribuídas que funcionam em dois ou mais computadores conectados em rede.
- **Rede local (LAN)**: Um grupo de dispositivos conectados em uma área física, compartilhando uma conexão centralizada com a internet. Uma LAN conecta dispositivos próximos, como computadores e impressoras, usando roteadores e switches.
- **Componentes de uma LAN**: Servidores, estações, sistema operacional, dispositivos de rede (como roteadores e switches) e protocolos de comunicação.
- **Serviços de uma LAN**: Permitem a comunicação e o compartilhamento de recursos entre dispositivos. Alguns exemplos incluem:
    - **Serviços de diretórios**: Active Directory da Microsoft, LDAP.
    - **Servidores**: Servidores de arquivos, impressão, backup e atualização.
    - **Soluções de acesso remoto**: VPNs.
    - **Serviços Web, FTP e e-mail**: HTTP, SMTP, IMAP, POP3.
    - **Protocolos**: **HTTP**, **Telnet**, **DHCP**, **SNMP**, **NFS**.

---

### Segurança de Rede

A segurança de rede protege redes e sistemas contra ameaças e ataques cibernéticos. Seus três objetivos principais são:

- Impedir acesso não autorizado.
- Detectar e interromper ataques em andamento.
- Garantir que usuários autorizados tenham acesso seguro aos recursos de que precisam.

O custo médio global de uma violação de dados é de **US$ 4,45 milhões**, e nos Estados Unidos, esse valor é mais do que o dobro. A estratégia de usar múltiplos controles de segurança é chamada de **"defesa em profundidade"**.

---

### Tecnologias de segurança de rede

- **Controle de Acesso à Rede (NAC)**: Funciona como um "porteiro", autenticando e autorizando usuários. Autenticação verifica a identidade do usuário, enquanto a autorização concede permissões. Soluções de NAC podem negar acesso a dispositivos que não estejam protegidos ou comprometidos.
- **Sistemas de Detecção e Prevenção de Intrusões (IDPSs)**: Verificam o tráfego em busca de ameaças e podem responder automaticamente a possíveis violações, bloqueando o tráfego ou redefinindo a conexão. São eficazes contra ataques de força bruta e DoS/DDoS.
- **Firewalls**: Software ou hardware que impede a entrada ou saída de tráfego suspeito. Podem ser implantados nas bordas ou internamente para criar sub-redes menores.
- **Redes Privadas Virtuais (VPNs)**: Protegem a identidade do usuário criptografando seus dados e mascarando seu endereço IP. Ajudam funcionários remotos a acessarem redes corporativas com segurança, mesmo em Wi-Fi públicos não seguros.
- **Zero Trust Network Access (ZTNA)**: Usa políticas de "confiança zero" para conectar usuários remotos. O usuário só tem acesso aos ativos específicos que tem permissão para usar e precisa ser verificado novamente para acessar um novo recurso. A arquitetura de segurança
    
    **zero trust** se baseia em validação contínua e políticas de acesso granular.
    
- **Segurança de aplicativos**: Medidas para proteger aplicativos e APIs contra invasores. Ferramentas comuns incluem firewalls de aplicações web e testes de segurança.
- **Segurança de e-mail**: Ferramentas para prevenir ataques de phishing e proteger contas de e-mail.
- **Outras tecnologias**:
    - **Data Loss Prevention (DLP)**: Garante que dados confidenciais não sejam roubados.
    - **Segurança de endpoints**: Protege dispositivos (notebooks, servidores, etc.) que se conectam à rede.
    - **Segurança na web**: Bloqueia tráfego malicioso e impede conexão com sites suspeitos.
    - **Segurança na nuvem**: Protege data centers e aplicações em nuvem.
    - **Análise de comportamento de usuários e entidades (UEBA)**: Usa análise comportamental para detectar atividades anormais.
    - **Segmentação de rede**: Divide grandes redes em sub-redes menores para limitar a disseminação de *ransomware* e *malware*.

---

## Soluções de Segurança de Rede Corporativa

- **SIEM** (Gerenciamento de informações e eventos de segurança): Coleta informações de ferramentas de segurança, as agrega e identifica anomalias.
- **SOAR** (Orquestração, automação e resposta de segurança): Coleta e analisa dados para permitir respostas automatizadas a ameaças.
- **NDR** (Detecção e resposta de rede): Usa IA e *machine learning* para monitorar o tráfego e detectar atividades suspeitas.
- **XDR** (Detecção e resposta estendidas): Arquitetura de segurança que integra diferentes ferramentas para unificar operações de segurança em todas as camadas (usuários, endpoints, e-mail, redes, nuvem).

---

---

[← Sistemas Computacionais e Conectividade Portas Lógicas](03-sistemas-computacionais-e-conectividade-portas.md) | [📚 Sistemas Computacionais e Segurança](../README.md) | [Sistemas Operacionais →](05-sistemas-operacionais.md)
