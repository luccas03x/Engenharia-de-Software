# Relatório e Comunicação

> 🕵️ **Hacker Ético** · Aula 9 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **O Relatório é o Produto**

- Para o cliente, o pentest **é o relatório**. Não adianta encontrar falhas se elas não forem bem explicadas e priorizadas.

### **Estrutura do Relatório**

| Seção | Conteúdo |
| --- | --- |
| **Resumo executivo** | Para a diretoria: riscos em linguagem de negócio, sem detalhes técnicos |
| **Escopo** | O que foi testado e quando |
| **Metodologia** | Como o teste foi feito |
| **Achados** | Cada vulnerabilidade com evidência, **gravidade** e impacto |
| **Recomendações** | Como corrigir, em ordem de prioridade |
| **Conclusão** | Visão geral da postura de segurança |
| **Apêndices** | Saídas de ferramentas, detalhes técnicos |

- A gravidade normalmente usa o **CVSS** (0 a 10): baixa, média, alta e crítica.

---

## **Comunicação Durante o Teste**

- Definir **contatos** e canais de comunicação antes de começar.
- Avisar o cliente **imediatamente** quando:
    - Encontrar uma vulnerabilidade **crítica**.
    - Encontrar sinais de que **alguém já invadiu** o ambiente.
    - Causar alguma **instabilidade** sem querer.

---

## **Recomendações de Correção**

| Tipo de controle | Exemplos |
| --- | --- |
| **Técnico** | Hardening dos sistemas, MFA, criptografia, gestão de patches, validação de entrada, senhas fortes |
| **Administrativo** | Políticas, controle de acesso por função, conscientização |
| **Operacional** | Rotação de funções, monitoramento, processos de mudança |
| **Físico** | Controle de acesso aos prédios, câmeras |

> [!NOTE]
> **Boa recomendação:** é **específica** e **aplicável**. "Melhorar a segurança" não ajuda; "usar consultas parametrizadas no formulário de login" ajuda.

---

## **Depois do Relatório**

1. **Limpeza:** remover shells, contas e arquivos criados durante o teste.
2. **Aceite do cliente** e entrega formal.
3. **Atestado:** documento confirmando que o teste foi realizado (útil para *compliance*).
4. **Lições aprendidas** com a equipe.
5. **Reteste:** verificar se as correções funcionaram.

---

[← Técnicas de Pós-Exploração](08-tecnicas-de-pos-exploracao.md) | [📚 Hacker Ético](../README.md) | [Ferramentas e Análise de Código →](10-ferramentas-e-analise-de-codigo.md)
