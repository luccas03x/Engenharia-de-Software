# Baterias de Alta Performance

> 🌌 **Aplicações Inovadoras da Computação Quântica** · Aula 4 de 7  
> 📅 11/11/2025 · 👤 Ricardo Mendes  
> 📎 [Material da aula (PDF)](../materiais/aula-04-baterias-de-alta-performance.pdf)

## **Unidade 3: Baterias de Alta Performance**

### **Computação Quântica x Baterias**

| Direção | Como uma ajuda a outra |
| --- | --- |
| **Quântica → baterias** | Simular materiais (ex.: íons de lítio com **VQE**), otimizar a fabricação e analisar dados experimentais |
| **Baterias → quântica** | Alimentar os computadores quânticos e seus **sistemas de resfriamento** |

### **Baterias Quânticas**

- A ideia é armazenar energia em **sistemas quânticos** (átomos ou qubits), usando **superposição** e **emaranhamento**.
- Um átomo de dois níveis funciona como uma bateria: no estado |1⟩ está **carregado**, no |0⟩ está **descarregado**.
- Para extrair energia, aplica-se uma **evolução unitária**, $U(t) = e^{-iHt/\hbar}$, que leva o sistema de |1⟩ para |0⟩ e libera o trabalho.
- Com **N átomos emaranhados** (via portas **CNOT**), a ideia é carregar e descarregar de forma **coletiva**, potencialmente mais rápido que N baterias independentes.

> [!NOTE]
> **Desafio:** de novo, a **decoerência**. Os estados quânticos perdem a energia armazenada ao interagir com o ambiente, e a pesquisa ainda está nos estágios iniciais.

---

## **Estudos de Caso: Baterias**

| Empresa | O que fez |
| --- | --- |
| **Daimler AG** (Mercedes-Benz) | Com a **IBM**, em 2020, simulou em computador quântico moléculas que se formam em baterias de **lítio-enxofre** (Li-S): LiH, H₂S, LiSH e Li₂S. Foi a primeira vez que um **momento de dipolo** foi calculado em hardware quântico, usando 4 qubits. |
| **Volkswagen** | Pesquisa a química de baterias com computação quântica e ficou conhecida pelos testes de **otimização de tráfego** com a **D-Wave** (rotas de táxis em Pequim e de ônibus em Lisboa). |

- **Por que lítio-enxofre:** promete baterias com **mais energia**, mais leves e mais baratas que as de íon-lítio, mas a química das reações é difícil de simular classicamente.
- O método usado nesses estudos é o **VQE**, visto na aula 2.

---

## **Atividade de Extensão: Mapeamento Local**

- O passo a passo da plataforma **Dreamshaper** está nos materiais desta aula.
- O relatório pede o **endereço** e a **geolocalização** do local da atividade, e os itens ficam a critério do professor.
- Quem usa iPhone precisa usar outro navegador (como o Chrome) e o Google Maps para a geolocalização funcionar.

---

[← Novos Materiais](03-novos-materiais.md) | [📚 Aplicações Inovadoras da Computação Quântica](../README.md) | [Machine Learning Quântico →](05-machine-learning-quantico.md)
