# Técnicas de Pós-Exploração

> 🕵️ **Hacker Ético** · Aula 8 de 10  
> ✅ Concluído em 25/11/2025 · 🏫 Cisco Networking Academy

## **O que Vem Depois da Invasão**

- Conseguir o primeiro acesso é só o começo. A **pós-exploração** mostra ao cliente **até onde** um atacante conseguiria chegar.

```text
Acesso inicial ──► Persistência ──► Escalada de privilégio ──► Movimentação lateral ──► Objetivo
```

---

## **Shells**

| Tipo | Como funciona |
| --- | --- |
| **Bind shell** | A vítima **abre uma porta** e o atacante se conecta nela |
| **Reverse shell** | A vítima **se conecta** ao atacante. Passa mais fácil por firewalls, que costumam liberar conexões de saída. |

- **Meterpreter** (Metasploit): shell avançado, com comandos para enumerar, capturar dados e se mover pela rede.

---

## **Persistência**

Manter o acesso mesmo se a máquina reiniciar:

- Tarefas agendadas (**cron** no Linux, **Agendador de Tarefas** no Windows).
- Novos usuários ou chaves SSH.
- Serviços e chaves de registro que iniciam com o sistema.
- **C2** (comando e controle): servidor que manda comandos para as máquinas comprometidas.

## **Escalada de Privilégio**

- De usuário comum para **administrador/root**: explorando serviços mal configurados, permissões erradas, senhas salvas ou falhas no kernel.

## **Movimentação Lateral**

| Técnica | Descrição |
| --- | --- |
| **PsExec, WMI, WinRM** | Executar comandos em outras máquinas Windows |
| **RDP / SSH** | Acesso remoto com credenciais obtidas |
| **Pass-the-hash** | Reutilizar hashes capturados |
| **Mimikatz** | Extrai credenciais da memória do Windows |

- **Living off the land:** usar ferramentas que **já existem** no sistema (PowerShell, WMI) para não levantar suspeitas.

---

## **Cobrindo os Rastros**

- Atacantes reais apagam logs e arquivos para não serem descobertos.

> [!NOTE]
> **No pentest é diferente:** o pentester **documenta tudo** o que fez e, no final, **remove** o que instalou (usuários, shells, arquivos), deixando o ambiente como estava.

---

[← Segurança em Nuvem, Dispositivos Móveis e IoT](07-seguranca-em-nuvem-dispositivos-moveis-e-iot.md) | [📚 Hacker Ético](../README.md) | [Relatório e Comunicação →](09-relatorio-e-comunicacao.md)
