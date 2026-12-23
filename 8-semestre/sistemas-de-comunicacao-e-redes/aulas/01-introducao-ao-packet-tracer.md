# Introdução ao Packet Tracer

> 🌐 **Sistemas de Comunicação e Redes** · Aula 1 de 5  
> 📅 17/08/2026 · 👤 José Carmino, Maria Inês  
> 📎 [Material da aula (PKA)](../materiais/aula-01-introducao-ao-packet-tracer.pka)

## **O que é o Cisco Packet Tracer**

- O **Packet Tracer** é um software de **simulação de redes** criado pela Cisco. Com ele dá para montar uma rede inteira no computador, com roteadores, switches, PCs e cabos, sem precisar de nenhum equipamento físico.
- É a ferramenta usada na disciplina para praticar tudo o que é visto em aula: montar topologias, configurar dispositivos e testar se a comunicação entre eles está funcionando.
- As atividades da disciplina vêm em arquivos **.pka** (*Packet Tracer Activity*). Diferente de um arquivo comum (.pkt), o .pka tem **instruções** e um **avaliador automático**, que mostra a porcentagem da atividade que já foi concluída.

---

## **A Interface do Packet Tracer**

A tela do programa é dividida em algumas áreas principais:

| Área | Onde fica | Para que serve |
| --- | --- | --- |
| **Barra de menus** | Topo | Arquivo, Editar, Opções, Ajuda etc. |
| **Barra de ferramentas principal** | Abaixo do menu | Atalhos para salvar, abrir, imprimir, zoom e desenhar |
| **Área de trabalho (Workspace)** | Centro | Onde a rede é montada |
| **Caixa de seleção de dispositivos** | Canto inferior esquerdo | Escolher roteadores, switches, PCs, cabos etc. |
| **Barra de modos** | Canto inferior direito | Alternar entre o modo **Tempo Real** e o modo **Simulação** |

---

## **Espaço de Trabalho Lógico e Físico**

O Packet Tracer tem duas formas de enxergar a mesma rede:

- **Lógico (Logical):** mostra a **topologia**, ou seja, quais dispositivos existem e como estão ligados entre si. É onde passamos a maior parte do tempo.
- **Físico (Physical):** mostra a rede como ela estaria no **mundo real**, com cidades, prédios, salas e racks. Serve para entender a distância e a organização física dos equipamentos.

> [!NOTE]
> **Dica:** é possível alternar entre os dois espaços pelos botões **Logical** e **Physical**, no canto superior esquerdo da área de trabalho.

---

## **Modo Tempo Real e Modo Simulação**

- **Tempo Real (Realtime):** a rede funciona como uma rede de verdade. Um comando de `ping`, por exemplo, responde na hora.
- **Simulação (Simulation):** o tempo "para" e dá para acompanhar **pacote por pacote** o caminho que cada mensagem percorre. É muito útil para entender **como** os dados viajam pela rede.
    - No modo simulação aparece o **Painel de Eventos**, que lista cada pacote, o dispositivo em que ele está e o protocolo usado.
    - Os botões **Play** e **Capture / Forward** controlam o avanço dos pacotes.

---

## **Caixa de Seleção de Dispositivos**

Os equipamentos ficam separados por categorias:

- **Dispositivos de rede:** roteadores, switches, hubs, dispositivos sem fio, firewalls.
- **Dispositivos finais:** PCs, notebooks, servidores, impressoras, telefones IP, tablets.
- **Conexões:** os tipos de cabo (veremos em detalhe na próxima aula).
- **Componentes:** sensores e dispositivos de IoT.

Para adicionar um dispositivo, basta clicar na categoria, escolher o modelo e **arrastar** para a área de trabalho.

---

## **Configurando um Dispositivo**

Ao clicar em um dispositivo, abre uma janela com algumas abas:

- **Physical:** mostra o equipamento por dentro, onde é possível ligar e desligar o aparelho e adicionar módulos (placas de rede, por exemplo).
- **Config:** permite configurar o dispositivo por uma interface gráfica (nome, endereço IP etc.).
- **CLI:** abre a **linha de comando** do equipamento (Cisco IOS), usada em roteadores e switches.
- **Desktop:** aparece nos dispositivos finais e tem ferramentas como **IP Configuration**, **Command Prompt**, **Web Browser** e **Terminal**.

---

## **Ajuda e Tutoriais**

- O menu **Help → Contents** abre a documentação completa do programa.
- Em **Help → Tutorials** ficam vídeos curtos mostrando como usar cada recurso.
- Nas atividades .pka, o botão **Check Results** mostra o que já foi feito corretamente e o que ainda falta.

---

[📚 Sistemas de Comunicação e Redes](../README.md) | [Representação de Redes →](02-representacao-de-redes.md)
