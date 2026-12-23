# Representação de Redes

> 🌐 **Sistemas de Comunicação e Redes** · Aula 2 de 5  
> 📅 31/08/2026 · 👤 José Carmino, Maria Inês  
> 📎 [Material da aula (PKA)](../materiais/aula-02-representacao-de-redes.pka)

## **Componentes de uma Rede**

Toda rede de computadores é formada por três grupos de componentes:

- **Dispositivos finais (hosts):** são a origem ou o destino das mensagens. É com eles que as pessoas interagem.
    - Exemplos: computadores, notebooks, celulares, servidores, impressoras, telefones IP.
- **Dispositivos intermediários:** conectam os dispositivos finais entre si e garantem que os dados cheguem ao destino certo.
    - Exemplos: **switches**, **roteadores**, pontos de acesso sem fio e firewalls.
- **Meios de transmissão:** o "caminho" por onde a mensagem viaja.
    - **Fios de metal** (cabos de cobre): os dados são enviados como **impulsos elétricos**.
    - **Fibra óptica:** os dados são enviados como **pulsos de luz**.
    - **Sem fio (wireless):** os dados são enviados como **ondas de rádio**.

---

### **Funções dos Dispositivos Intermediários**

- Regenerar e retransmitir os sinais de dados.
- Manter informações sobre os caminhos que existem na rede.
- Avisar outros dispositivos sobre erros e falhas de comunicação.
- Escolher caminhos alternativos quando um link falha.
- Classificar e priorizar mensagens (QoS).
- Permitir ou negar o fluxo de dados, com base em regras de segurança.

---

## **Representações e Topologias**

Para documentar uma rede, usamos **diagramas de topologia**, que mostram os dispositivos com ícones padronizados e as conexões entre eles.

- **Diagrama de topologia física:** mostra a **localização** real dos equipamentos (prédio, sala, rack) e como os cabos estão instalados.
- **Diagrama de topologia lógica:** mostra os **dispositivos**, as **portas** e o **esquema de endereçamento** da rede.

Alguns termos que aparecem nesses diagramas:

| Termo | Significado |
| --- | --- |
| **NIC** (Placa de Interface de Rede) | Conecta fisicamente o dispositivo à rede |
| **Porta física** | Conector no dispositivo onde o cabo é ligado |
| **Interface** | Porta especializada de um dispositivo de rede (ex.: `FastEthernet0/1`) |

---

## **Tipos de Redes**

- **LAN (Local Area Network):** rede de uma área pequena, como uma casa, escola ou escritório. Normalmente é administrada por uma única pessoa ou empresa e tem alta velocidade.
- **WAN (Wide Area Network):** conecta várias LANs em uma área geográfica grande, como cidades ou países. Normalmente é contratada de um provedor de serviços.
- **Internet:** é um conjunto mundial de redes interconectadas (uma "rede de redes").
- **Intranet:** rede privada de uma organização, acessível apenas por seus membros.
- **Extranet:** permite que pessoas de fora (fornecedores, clientes) acessem partes da rede da organização de forma segura.

---

## **Tipos de Cabos no Packet Tracer**

| Cabo | Quando usar |
| --- | --- |
| **Console** (azul claro) | Ligar um PC à porta de console de um roteador ou switch para configurá-lo |
| **Cobre direto** (*straight-through*) | Ligar dispositivos **diferentes**: PC ↔ switch, switch ↔ roteador |
| **Cobre cruzado** (*crossover*) | Ligar dispositivos **iguais**: switch ↔ switch, PC ↔ PC, roteador ↔ roteador |
| **Fibra óptica** | Ligações de longa distância ou alta velocidade entre portas de fibra |
| **Serial** | Ligações WAN entre roteadores |
| **Automático** (raio) | O próprio Packet Tracer escolhe o cabo certo |

> [!NOTE]
> **Dica:** no Packet Tracer, a cor da bolinha em cada ponta do cabo indica o estado do link. **Verde** significa que a conexão está ativa, **laranja** que ainda está negociando e **vermelho** que a conexão está desativada.

---

## **Exploração da Atividade**

Nesta atividade foi apresentada uma rede já montada com vários tipos de dispositivos. O objetivo foi:

- Identificar quais são os **dispositivos finais**, os **intermediários** e os **meios** usados.
- Passar o mouse sobre cada dispositivo para ver suas informações e conexões.
- Observar como uma rede doméstica, uma rede de pequena empresa e a Internet se conectam.
- Usar o **modo Simulação** para acompanhar uma mensagem saindo de um PC até um servidor.

---

[← Introdução ao Packet Tracer](01-introducao-ao-packet-tracer.md) | [📚 Sistemas de Comunicação e Redes](../README.md) | [Navegando no Cisco IOS →](03-navegando-no-cisco-ios.md)
