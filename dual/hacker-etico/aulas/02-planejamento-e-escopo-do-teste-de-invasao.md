# Planejamento e Escopo do Teste de Invasão

> 🕵️ **Hacker Ético** · Aula 2 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **Por que Planejar**

- Um pentest mal planejado pode **derrubar sistemas de produção**, testar alvos que não pertencem ao cliente ou virar um problema **jurídico**.

---

## **Conformidade (Compliance)**

Muitas empresas fazem pentest porque são **obrigadas** por normas:

| Norma | Área |
| --- | --- |
| **PCI DSS** | Empresas que processam **cartões de pagamento** |
| **HIPAA** | Dados de **saúde** (EUA) |
| **GDPR / LGPD** | Proteção de **dados pessoais** (Europa / Brasil) |
| **FedRAMP** | Serviços de nuvem para o governo dos EUA |

---

## **Documentos Legais**

| Documento | Para quê |
| --- | --- |
| **SOW** (*Statement of Work*) | Descreve o trabalho, as entregas e o prazo |
| **MSA** (*Master Service Agreement*) | Contrato geral entre as partes, para vários projetos |
| **NDA** | Acordo de **confidencialidade** |
| **Regras de engajamento (RoE)** | Como o teste vai acontecer: horários, técnicas permitidas, contatos |
| **Autorização por escrito** | A **permissão** formal de quem é dono do sistema |

> [!NOTE]
> **Atenção:** quem assina a autorização precisa ter **poder** para autorizar. Um sistema na nuvem, por exemplo, pode exigir autorização também do provedor.

---

## **Definindo o Escopo**

- **Alvos:** quais IPs, domínios, aplicações, redes sem fio, prédios e pessoas podem ser testados.
- **Fora do escopo:** o que **não** pode ser tocado.
- **Restrições:** horários permitidos, técnicas proibidas (ex.: sem DoS).
- **Tipo de avaliação:** baseada em objetivos (ex.: chegar ao banco de dados) ou em conformidade.
- **Scope creep:** quando o cliente vai pedindo mais coisas durante o teste. Tudo que muda precisa ser **formalizado**.

### **Ética e Profissionalismo**

- Manter **sigilo** sobre tudo o que for encontrado.
- Reportar imediatamente se encontrar **indícios de crime** ou uma invasão real em andamento.
- Não ultrapassar o escopo, mesmo que seja "fácil".

---

[← Introdução ao Hacking Ético e ao Teste de Invasão](01-introducao-ao-hacking-etico-e-ao-teste-de-invasao.md) | [📚 Hacker Ético](../README.md) | [Coleta de Informações e Varredura de Vulnerabilidades →](03-coleta-de-informacoes-e-varredura-de.md)
