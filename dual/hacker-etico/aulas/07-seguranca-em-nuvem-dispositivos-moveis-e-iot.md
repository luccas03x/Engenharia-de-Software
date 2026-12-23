# Segurança em Nuvem, Dispositivos Móveis e IoT

> 🕵️ **Hacker Ético** · Aula 7 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **Nuvem**

| Ataque | Descrição |
| --- | --- |
| **Roubo de credenciais** | Phishing e chaves de acesso vazadas (ex.: em repositórios públicos) |
| **Armazenamento mal configurado** | Buckets ou contêineres de arquivos **públicos** por engano |
| **Escalada de privilégio** | Permissões amplas demais (IAM) |
| **Tomada de conta** | Controle da conta inteira do cliente na nuvem |
| **Serviço de metadados** | Obter credenciais temporárias a partir de uma instância (geralmente via SSRF) |
| **Esgotamento de recursos** | Gerar custos ou indisponibilidade |

> [!NOTE]
> **Lembrete:** na nuvem vale a **responsabilidade compartilhada**. A maior parte dos incidentes vem de **configuração errada do cliente**, e não de falha do provedor.

---

## **Dispositivos Móveis**

| Risco | Descrição |
| --- | --- |
| **Engenharia reversa** | Descompilar o app para achar chaves, senhas e lógica |
| **Armazenamento inseguro** | Dados sensíveis salvos sem criptografia no aparelho |
| **Comunicação insegura** | Tráfego sem TLS ou sem validação de certificado |
| **Apps maliciosos e permissões excessivas** | Apps que pedem acesso a tudo |

- Análise **estática** (código) e **dinâmica** (rodando em *sandbox*). Ferramentas como **MobSF** e **Frida**.

---

## **IoT e Sistemas Industriais**

| Problema | Exemplo |
| --- | --- |
| **Senhas padrão** | Câmeras e roteadores com usuário e senha de fábrica |
| **Protocolos sem segurança** | **BLE**, **Zigbee**, **MQTT** sem autenticação |
| **Firmware desatualizado** | Sem mecanismo de atualização |
| **Interfaces de gerenciamento expostas** | Painel web aberto na internet |
| **ICS / SCADA** | Protocolos como **Modbus** foram criados sem autenticação |

> [!NOTE]
> **Cuidado redobrado:** em sistemas industriais, um teste agressivo pode **parar uma planta** ou causar risco físico. O escopo precisa ser muito bem definido.

---

## **Virtualização e Contêineres**

- **Escape de VM:** sair da máquina virtual e acessar o hipervisor ou outras VMs.
- **Contêineres:** imagens com vulnerabilidades, contêineres rodando como **root**, segredos dentro da imagem, APIs do Docker/Kubernetes expostas.

---

[← Explorando Vulnerabilidades em Aplicações](06-explorando-vulnerabilidades-em-aplicacoes.md) | [📚 Hacker Ético](../README.md) | [Técnicas de Pós-Exploração →](08-tecnicas-de-pos-exploracao.md)
