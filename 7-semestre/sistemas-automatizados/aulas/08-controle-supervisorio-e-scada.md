# Controle Supervisório e SCADA

> ⚙️ **Sistemas Automatizados** · Aula 8 de 11  
> 📅 14/04/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-08-controle-supervisorio-e-scada.pdf)

## **Se Tudo se Comunica... Quem Supervisiona?**

- Na aula passada, vimos que vários CLPs trocam informações. Mas alguém precisa **centralizar** tudo isso.
- Sem supervisão:
    - Falhas passam despercebidas.
    - Os operadores decidem sem visão completa.
    - Os dados são coletados, mas nunca analisados.
    - Paradas inesperadas causam grandes perdas.

> [!NOTE]
> **Resumindo:** sem supervisão, temos **dados**, mas não temos **inteligência operacional**.

---

## **Controle Supervisório**

É o nível da automação que **monitora**, **visualiza** e **interage** com todo o sistema em tempo real, **acima** do controle local dos CLPs.

| Função | O que faz |
| --- | --- |
| **Monitora** | Acompanha as variáveis e os estados do processo |
| **Visualiza** | Mostra o sistema de forma gráfica ao operador |
| **Interage** | Permite ajustes e comandos remotos |
| **Coordena** | Integra vários CLPs em uma visão única |

- O supervisório **não substitui** o CLP: o CLP executa o controle local e o supervisório coordena e apoia as decisões.

---

## **SCADA**

**S**upervisory **C**ontrol **A**nd **D**ata **A**cquisition: **Supervisão, Controle e Aquisição de Dados**.

### **Pirâmide da Automação**

```text
        ┌───────────────┐
        │     SCADA     │  monitora, registra, alarma, apoia decisões
        ├───────────────┤
        │      CLP      │  executa a lógica e comanda os atuadores
        ├───────────────┤
        │ Sensores/campo│  temperatura, pressão, nível, estados
        └───────────────┘
```

---

## **O que o Supervisório Faz**

| Função | Descrição |
| --- | --- |
| **Monitoramento em tempo real** | Acompanha todas as variáveis e detecta desvios na hora |
| **Registro histórico** | Guarda o histórico da operação para análise de tendências e auditorias |
| **Alarmes** | Avisa os operadores sobre falhas e situações de risco |
| **Tela sinótica** | Representa a planta com animações, cores e indicadores |
| **Controle remoto** | Permite ajustar parâmetros e comandar equipamentos à distância |

### **Tela Sinótica**

- É a interface gráfica do SCADA, que representa visualmente a planta.
- **Motores** aparecem girando quando ligados, **temperaturas** em indicadores numéricos e barras, e **alarmes** piscam em cores que indicam a urgência.

---

## **Exemplo: Linha de Produção com SCADA**

- **CLP 1:** controla a máquina de produção (velocidade, temperatura, ciclos).
- **CLP 2:** controla a esteira (posição, ritmo, destino das peças).
- **SCADA:** mostra tudo em uma tela só.

Se um motor superaquecer, o SCADA:

1. Emite um **alarme** visual e sonoro.
2. **Registra** a hora e a causa da falha.
3. Indica **qual equipamento** falhou.
4. Permite uma **ação imediata** do operador.

---

## **IHM x SCADA**

| IHM | SCADA |
| --- | --- |
| Painel **local**, junto da máquina | Sistema **central**, para a planta inteira |
| Opera um equipamento ou uma célula | Integra vários CLPs e áreas |
| Pouco ou nenhum histórico | Banco de dados histórico, relatórios e tendências |

---

[← Comunicação Industrial](07-comunicacao-industrial.md) | [📚 Sistemas Automatizados](../README.md) | [Revisão Geral →](09-revisao-geral.md)
