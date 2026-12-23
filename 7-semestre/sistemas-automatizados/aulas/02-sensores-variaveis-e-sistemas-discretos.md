# Sensores, Variáveis e Sistemas Discretos

> ⚙️ **Sistemas Automatizados** · Aula 2 de 11  
> 📅 24/02/2026 · 👤 Débora Nogueira  
> 📎 [Material da aula (PDF)](../materiais/aula-02-sensores-variaveis-e-sistemas-discretos.pdf)

## **Revisão: os 3 Pilares**

- **Energia:** permite que o processo físico aconteça.
- **Programa de instruções:** define o que fazer e em qual ordem.
- **Sistema de controle:** garante que o processo ocorra corretamente, corrigindo desvios.

---

## **Automação no Dia a Dia**

| Sistema | Como funciona |
| --- | --- |
| **Portão automático** | Sensores de presença e controle remoto acionam o motor |
| **Elevador** | Sensores de posição, peso e porta garantem segurança e parada no andar certo |
| **Ar-condicionado** | O termostato mede a temperatura e ajusta a potência (malha fechada) |
| **Máquina de lavar** | Sensores de nível, rotação e tempo controlam cada etapa |

- **Automatização** é usar sistemas que executam tarefas com **mínima ou nenhuma intervenção humana**.
- Para decidir, o sistema precisa de **informação**, e ela vem dos **sensores**.

```text
Sensor ──► Controlador ──► Atuador
(capta)    (processa)      (age)
```

---

## **Sensores: os "Sentidos" do Sistema**

Se o controlador é o cérebro, o sensor é o sistema nervoso: ele capta informações do ambiente e as transforma em **sinais elétricos**.

| Grandeza | Sensores |
| --- | --- |
| **Temperatura** | Termopares e RTDs |
| **Pressão** | Transdutores de pressão (sistemas hidráulicos e pneumáticos) |
| **Luz** | Fotocélulas e LDRs |
| **Posição** | Encoders e potenciômetros |
| **Proximidade** | Sensores indutivos, capacitivos e ópticos (detectam sem contato) |

### **Sensor x Transdutor**

- **Sensor:** **detecta** a grandeza física (temperatura, pressão, luz).
- **Transdutor:** **converte** essa grandeza em sinal elétrico.
- Exemplo: o termopar **detecta** a temperatura (sensor) e a **converte** em tensão (transdutor).

### **Sensores Analógicos x Digitais**

| Analógicos | Digitais |
| --- | --- |
| Sinal **contínuo**, que varia gradualmente | Estados **definidos**: 0 ou 1 |
| Temperatura subindo, nível de um tanque | Ligado/desligado, presença/ausência |

---

## **Parâmetro, Variável e Ação de Controle**

| Conceito | O que é | Exemplo |
| --- | --- | --- |
| **Parâmetro (setpoint)** | O valor **desejado** | Temperatura alvo de 180 °C |
| **Variável de processo** | O valor **medido** agora | Temperatura atual de 172 °C |
| **Ação de controle** | A correção quando os dois são diferentes | Aumentar a potência do aquecedor |

---

## **Variáveis Contínuas x Discretas**

- **Contínuas:** mudam de forma suave, passando por todos os valores intermediários. Ex.: temperatura de 20 °C a 25 °C.
- **Discretas:** mudam de **estado**, sem valores intermediários. Ex.: motor ligado ou desligado. Não existe "meio ligado".

### **Sistemas Discretos**

- São sistemas que funcionam por **eventos** e **estados** definidos: algo acontece → o sistema reage.
- Exemplos: esteira que liga quando o sensor detecta uma peça, robô que executa uma sequência de passos, **semáforo** alternando entre verde, amarelo e vermelho.

Os 5 elementos para modelar um sistema discreto:

| Elemento | Significado |
| --- | --- |
| **Estados** | As situações em que o sistema pode estar |
| **Eventos** | O que provoca a mudança de estado |
| **Entradas** | Os sinais que o sistema recebe |
| **Saídas** | As ações que o sistema executa |
| **Transições** | A passagem de um estado para outro |

---

### **Atividade: Think – Pair – Share**

1. **Pensar:** cada um reflete sozinho sobre o problema.
2. **Discutir:** troca de ideias em grupo.
3. **Construir:** modelagem coletiva do sistema discreto, identificando os 5 elementos.

---

[← Fundamentos dos Sistemas Automatizados](01-fundamentos-dos-sistemas-automatizados.md) | [📚 Sistemas Automatizados](../README.md) | [Sistemas Discretos na Prática →](03-sistemas-discretos-na-pratica.md)
