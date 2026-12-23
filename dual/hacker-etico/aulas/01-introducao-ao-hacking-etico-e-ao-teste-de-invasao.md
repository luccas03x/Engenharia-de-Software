# Introdução ao Hacking Ético e ao Teste de Invasão

> 🕵️ **Hacker Ético** · Aula 1 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **Hacking Ético e Teste de Invasão**

- **Hacking ético:** usar as mesmas técnicas de um atacante, mas **com autorização**, para encontrar falhas antes que alguém mal-intencionado encontre.
- **Teste de invasão (pentest):** um tipo de hacking ético **formal**, com escopo, prazo e contrato definidos.

> [!NOTE]
> **A diferença entre um hacker ético e um criminoso é a autorização.** Sem permissão por escrito, é crime, mesmo com boas intenções.

### **Quem São os Atacantes**

| Ator | Motivação |
| --- | --- |
| **Hacktivistas** | Causas políticas ou sociais |
| **Crime organizado** | Dinheiro (ransomware, fraudes) |
| **Estados-nação** | Espionagem e sabotagem (APTs) |
| **Ameaças internas** | Funcionários insatisfeitos ou descuidados |
| **Amadores** | Curiosidade, usam ferramentas prontas |

---

## **Tipos de Teste**

| Tipo | O que o pentester sabe |
| --- | --- |
| **Caixa-preta** (*unknown environment*) | Nada: simula um atacante de fora |
| **Caixa-cinza** (*partially known*) | Algumas informações, como um usuário comum |
| **Caixa-branca** (*known environment*) | Tudo: código, diagramas, credenciais |

---

## **Metodologias**

| Metodologia | Foco |
| --- | --- |
| **MITRE ATT&CK** | Base de táticas e técnicas reais usadas por atacantes |
| **OWASP WSTG** | Guia de testes de aplicações web |
| **NIST SP 800-115** | Guia técnico de testes de segurança |
| **OSSTMM** | Testes de segurança operacional (pessoas, físico, redes) |
| **PTES** | Padrão de execução de pentest, do planejamento ao relatório |

### **Fases de um Pentest**

1. **Planejamento e escopo**
2. **Coleta de informações e varredura de vulnerabilidades**
3. **Ataques e exploração**
4. **Pós-exploração**
5. **Relatório e comunicação**

> [!NOTE]
> O curso segue essa mesma ordem nos módulos seguintes.

---

## **Montando o Laboratório**

- Os testes são feitos em um **ambiente isolado**, nunca em sistemas reais sem autorização.
- **Kali Linux:** distribuição Linux com centenas de ferramentas de segurança.
- **Máquinas virtuais** (VirtualBox, VMware) com sistemas **propositalmente vulneráveis** para praticar.
- O curso usa uma VM própria com Kali e alvos prontos para os laboratórios.

---

[📚 Hacker Ético](../README.md) | [Planejamento e Escopo do Teste de Invasão →](02-planejamento-e-escopo-do-teste-de-invasao.md)
