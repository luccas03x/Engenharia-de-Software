# Novos Materiais

> 🌌 **Aplicações Inovadoras da Computação Quântica** · Aula 3 de 7  
> 📅 04/11/2025 · 👤 Ricardo Mendes

## **Unidade 2: Novos Materiais**

### **Materiais Quânticos Topológicos**

São materiais cujas propriedades eletrônicas dependem da **topologia**, ou seja, de propriedades que **não mudam** com deformações contínuas (esticar, comprimir).

| Tipo | Característica |
| --- | --- |
| **Isolantes topológicos** | Isolantes por dentro, mas **condutores na superfície**. Esses estados são resistentes a defeitos e impurezas. |
| **Semimetais topológicos** | As bandas de condução e valência se tocam em pontos (**pontos de Dirac e de Weyl**) |
| **Supercondutores topológicos** | Podem abrigar estados de **Majorana**, candidatos a **qubits topológicos** |
| **Líquidos de Hall quântico** | Sistemas 2D com condutância de Hall quantizada e estados de borda protegidos |

> [!NOTE]
> **Por que isso importa:** os **qubits topológicos** são protegidos pela própria estrutura do material, então são **mais resistentes a erros** que os qubits convencionais. Isso ataca justamente o maior problema da era NISQ.

- **Simetria + topologia:** o **grafeno** (rede hexagonal de carbono) tem simetria de rotação de 60° e pontos de Dirac, onde as bandas de energia se encontram.

### **QCAD**

**Quantum Computer-Aided Design**: usar computação quântica para projetar e simular.

| Aplicação | Exemplo |
| --- | --- |
| **Circuitos quânticos** | Otimizar a conectividade dos qubits e o controle de erros |
| **Simulação de materiais** | Supercondutores, materiais topológicos, semicondutores |
| **Catalisadores e moléculas** | Modelar elétrons em reações químicas, descoberta de medicamentos |
| **Redes quânticas** | Projetar a distribuição de **emaranhamento** para comunicação segura |

### **Quantum Autoencoder**

- Versão quântica do **autoencoder**: **comprime** estados quânticos em menos qubits e depois **reconstrói**.

```text
Estado de entrada ──► Codificador (PQC) ──► Estado compacto ──► Decodificador ──► Estado reconstruído
```

- O treino otimiza os parâmetros dos circuitos para **perder o mínimo** de informação.
- Usos: compressão de dados quânticos, classificação, detecção de anomalias e redução de erros.

---

## **Estudos de Caso: Novos Materiais**

Simular moléculas e materiais é o uso mais "natural" de um computador quântico: elétrons seguem a mecânica quântica, e um computador clássico precisa de recursos que crescem **exponencialmente** para imitá-los.

| Empresa | O que busca |
| --- | --- |
| **BASF** | A maior química do mundo pesquisa computação quântica para descobrir **novos polímeros e catalisadores** mais rápido. Tem parcerias com Google, Zapata e SEEQC, e é membro do consórcio alemão **QUTAC**. |
| **Bosch** | Em parceria com a **IBM** (desde 2022), usa simulação quântica de materiais para encontrar **substitutos para metais preciosos e terras raras** em motores elétricos e células de combustível. |
| **NASA** | Mantém o laboratório **QuAIL**, que testa computadores quânticos (como os da D-Wave e do Google) em problemas de otimização, planejamento de missões e ciência de materiais. |
| **Airbus** | Lançou o **Airbus Quantum Computing Challenge** para problemas da aviação: física de voo, projeto de asas mais leves e otimização do carregamento das aeronaves. |

> [!NOTE]
> **Padrão em comum:** as empresas ainda **não** usam computação quântica na produção. Elas investem agora para ter algoritmos e equipes prontos quando o hardware amadurecer.

---

[← A Era NISQ e os Algoritmos Variacionais](02-a-era-nisq-e-os-algoritmos-variacionais.md) | [📚 Aplicações Inovadoras da Computação Quântica](../README.md) | [Baterias de Alta Performance →](04-baterias-de-alta-performance.md)
