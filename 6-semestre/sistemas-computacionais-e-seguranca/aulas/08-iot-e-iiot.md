# IoT e IIoT

> 🔐 **Sistemas Computacionais e Segurança** · Aula 8 de 9  
> 📅 07/10/2025 · 👤 Inês Brosso  
> 📎 [Material da aula (PDF)](../materiais/aula-08-iot-e-iiot.pdf)

## O Conceito de Internet das Coisas (IoT)

- O conceito **Internet das Coisas**, também conhecido como **IoT**, surgiu em **1999**.
- Foi criado pelo pesquisador britânico **Kevin Ashton**.
- A **"Internet das Coisas"** (em inglês, **Internet of Things**, ou **IoT**) corresponde a uma **revolução tecnológica**.
- O objetivo é **conectar objetos usados no dia a dia** à rede mundial de computadores.
- Exemplos de objetos: eletrodomésticos, meios de transporte, tênis, roupas e até maçanetas.
- A ideia de conectar objetos é discutida desde **1991**, quando a conexão **TCP/IP** e a Internet que conhecemos hoje começou a se popularizar.
- **Bill Joy**, cofundador da Sun Microsystems, pensou sobre a conexão de **Device para Device (D2D)**, um tipo de ligação que faz parte do conceito maior de **"várias webs"**.
- Em 1999, Kevin Ashton do MIT propôs o termo "Internet das Coisas" e, dez anos depois, escreveu o artigo **"A Coisa da Internet das Coisas"** para o RFID Journal.
- De acordo com o especialista, a rede oferecia, na época, **50 Pentabytes de dados** acumulados em gravações, registros e reprodução de imagens.

---

## Alcance e Aparelhos da IoT

- A IoT está conquistando cada vez mais aparelhos que antes funcionavam **desconectados**.
- Exemplos de aparelhos que podem se tornar inteligentes: geladeiras, aspiradores de pó, lâmpadas e cidades inteiras.
- Esses aparelhos podem oferecer recursos como **programação pelo smartphone** e escolha de funções.
- Até o mais simples "ligar e desligar" pode ser feito sem que o usuário precise estar ao lado do eletrodoméstico.
- **Qualquer objeto pode entrar na Internet das Coisas**.
- Um dos principais pontos da IoT é a **ampla abertura** para o uso do conceito, pois **não há limites** nos objetos físicos que podem ser conectados, desde que ofereçam funções.
    - Exemplos: Uma lâmpada pode ser controlada à distância ou a partir de sensores de movimento ajustados por um aplicativo. Ar-condicionado ou aspirador de pó inteligente podem facilitar o trabalho doméstico, operando em horários programados. Garrafas de água, vasos de flores e armários também podem ficar conectados.
- Na IoT, **tudo depende da criatividade do desenvolvedor**.
- Aparelhos vestíveis (**wearables**), como o **Google Glass** e o **Apple Glass**, transformam a mobilidade e a presença da Internet em diversos objetos em uma realidade cada vez mais próxima.

---

## Controle e Conectividade na IoT

- O conceito de IoT chega principalmente para **facilitar o uso** de determinados aparelhos e a realização de ações.
- A maior parte dos dispositivos podem ser **controlados a partir de um único smartphone ou tablet**.
- Isso exige que o dispositivo esteja conectado a uma rede **Wi-Fi**, 3G/4G ou 5G.
- Alguns equipamentos permitem também conexão **Bluetooth** ou **NFC**.

**Opções de Conectividade na IoT:**

- Wi-fi.
- Rfid - rádio frequência.
- Bluetooth.
- Redes celulares.
- LoRaWAN - tecnologia de rede de longo alcance e baixa taxa de transmissão.

---

### Sistemas Operacionais na IoT

- Contiki.
- FreeRTOS.
- Mbedos.
- Linux embarcado.
- Android.
- Ios.

---

## A Importância do RFID

- A tecnologia **RFID** (identificação por radiofrequência) foi uma das **principais impulsionadoras** para o desenvolvimento da Internet das Coisas.
- Utilizada na Segunda Guerra Mundial para identificar a aproximação de aviões, a RFID usa **antenas e etiquetas** para criar uma **comunicação sem fio**.
- Permite dar vida às próteses, por exemplo.
- Com a evolução da banda larga, o método foi espelhado para eletrodomésticos, criando o que hoje conhecemos por **IoT**.

---

## Previsões e Estatísticas da IoT

- Em **2017**, 8,4 bilhões de dispositivos receberam a tecnologia da Internet das Coisas, um aumento de 31% em relação a 2016.
- A previsão é de que em **2025** o mundo conte com **100 bilhões de objetos conectados**. (Aparece como "80 bilhões de dispositivos em 2025" no título do slide 18 ).
- A maioria dos aparelhos pode ser encontrada na **China**, na **América do Norte** e na **Europa**.
- Os tipos mais comuns são: **alto-falantes inteligentes** e **medidores elétricos**.

---

## O que Não Faz Parte da IoT

- **Computadores não fazem parte da Internet das Coisas**.
- O termo "Internet das Coisas" é usado para indicar dispositivos que **geralmente não teriam conexão com a Internet**.
- Esses dispositivos ganham a possibilidade de realizar algumas ações **sem que um humano interaja fisicamente**.
- Por conta disso, um **computador** ou um **smartphone não estão dentro do conceito IoT**.
- Eles são criados para navegar *online*, **diferente** de geladeiras, lâmpadas, portas e aspiradores de pó.

---

## Desafios e Riscos da IoT

### 1. Problemas de Privacidade

- Muitos dispositivos da IoT ficam ligados por todo o tempo fazendo **gravações** até identificarem uma palavra-chave que acione suas funções (ex: comandos de voz).
- Dessa forma, alguns aparelhos deixam em risco as informações dos usuários, com **grandes brechas de privacidade**.
- Exemplo: O **Amazon Echo** (com assistente virtual Alexa) foi alvo de críticas nos Estados Unidos após um casal ter sua conversa gravada e enviada por e-mail, e por pessoas identificarem risadas vindo do aparelho.

### 2. Vulnerabilidade a Hackers

- Assim como computadores e celulares, os dispositivos IoT também estão **vulneráveis a hackers**.
- O principal motivo é a **inexistência de *softwares* de segurança** para esses aparelhos.
- Ao invadir um equipamento, criminosos podem ter acesso a:
    - arquivos sensíveis
    - senhas
    - microfones, câmeras e sensores do objeto
- Isso permite que monitorem todas as atividades domésticas dos usuários.
- Especialistas já identificaram *hackers* agindo em: brinquedos inteligentes, babás eletrônicas, sistemas de carros e *smart TVs*.
- Empresas de segurança indicam que **70% dos dispositivos da Internet das Coisas estão vulneráveis** a esses tipos de ataques.

### 3. Barreira do Idioma

- A expansão da IoT ainda é recente.
- A maioria dos produtos disponíveis contam somente com **configurações e interfaces em inglês**, mesmo para os aparelhos já vendidos no Brasil.
- Essa característica pode prejudicar quem não domina o idioma, atrapalhando nos comandos de voz ou nas programações de serviços.

---

## Impacto da IoT em Cidades e Previsão de Necessidades

### Cidades Inteligentes

- A conexão com a Internet pode chegar às ruas e avenidas, tornando **cidades inteiras inteligentes**.
- Em alguns locais, como na Espanha, monitores estão sendo planejados para **ajudar idosos**.
- Há empresas investindo no **monitoramento de pontes e rodovias** para identificar rachaduras.
- No Brasil, uma cidade inteligente está sendo construída na região Nordeste. O local deverá contar com:
    - iluminação *smart*
    - mobilidade otimizada por sensores
    - praças com equipamentos que geram energia quando utilizados

### Previsão de Necessidades

- Ao utilizar diariamente os aparelhos conectados, a tecnologia passa a **aprender os costumes e tarefas dos usuários**.
- Assim, geladeiras inteligentes, por exemplo, têm potencial para **prever as necessidades** dos donos e informá-los sobre quais produtos estão faltando a partir de notificações no celular.
- De uma forma mais simples, isso pode ser observado com as **assistentes virtuais** que aprendem a falar automaticamente todas as manhãs a previsão do tempo ou as notícias do dia para os usuários.

---

## Edge Cloud Computing

- **Edge Cloud Computing** é a **nuvem para uso com equipamentos móveis**.
- É utilizada em *apps* de acesso a dados de clientes de IoT.
- É conhecida como **cloud da borda**, ou **das proximidades**.

---

---

[← Análise de Riscos](07-analise-de-riscos.md) | [📚 Sistemas Computacionais e Segurança](../README.md) | [Cloud Computing →](09-cloud-computing.md)
