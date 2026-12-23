# Ataques, Conceitos e Técnicas

> 🛡️ **Introdução à Cibersegurança** · Aula 2 de 5  
> ✅ Concluído em 13/11/2025 · 🏫 Cisco Networking Academy

## **Tipos de Malware**

| Malware | O que faz |
| --- | --- |
| **Spyware** | Espiona o usuário: rastreia atividades, captura teclas, coleta dados |
| **Adware** | Exibe anúncios automaticamente, muitas vezes junto com spyware |
| **Backdoor** | Cria um acesso escondido que ignora a autenticação normal |
| **Ransomware** | **Criptografa** os dados e exige **resgate** para liberar |
| **Scareware** | Assusta o usuário com alertas falsos para que ele execute algo |
| **Rootkit** | Modifica o sistema operacional para esconder o invasor e criar um backdoor |
| **Vírus** | Se anexa a arquivos executáveis e precisa de **ação do usuário** para se espalhar |
| **Cavalo de Troia** | Se disfarça de programa legítimo |
| **Worm** | Se **replica sozinho** pela rede, sem ação do usuário |

---

## **Métodos de Infiltração**

### **Engenharia Social**

Manipular **pessoas** para que revelem informações ou executem ações.

| Técnica | Exemplo |
| --- | --- |
| **Pretexting** | Ligar fingindo ser do banco para "confirmar dados" |
| **Tailgating** | Entrar em uma área restrita logo atrás de alguém autorizado |
| **Quid pro quo** | Oferecer algo (um brinde, um "suporte") em troca de informação |

### **Outros Ataques**

| Ataque | Descrição |
| --- | --- |
| **DoS** | Sobrecarrega um serviço até ele ficar indisponível |
| **DDoS** | O mesmo, vindo de **muitas máquinas** ao mesmo tempo (uma **botnet**) |
| **Botnet** | Rede de computadores infectados (*zumbis*) controlados por um servidor de comando |
| **On-path** (*man-in-the-middle*) | O atacante intercepta a comunicação entre duas partes |
| **Envenenamento de SEO** | Faz sites maliciosos aparecerem no topo das buscas |
| **Quebra de senha Wi-Fi** | Descobrir a senha da rede sem fio |
| **Ataques de senha** | Força bruta, dicionário, *password spraying* |
| **APT** | Ataque avançado e persistente, longo e discreto, contra um alvo específico |

---

## **Vulnerabilidades e Exploits**

- **Vulnerabilidade:** uma falha em hardware ou software.
- **Exploit:** o código ou técnica que **aproveita** essa falha.

### **Vulnerabilidades de Software**

| Falha | Descrição |
| --- | --- |
| **Buffer overflow** | Escrever dados além do limite de memória reservado |
| **Entrada não validada** | O programa aceita dados maliciosos sem checar |
| **Condição de corrida** | O resultado depende da ordem ou do tempo dos eventos |
| **Más práticas de segurança** | Algoritmos de criptografia caseiros, senhas fixas no código |
| **Problemas de controle de acesso** | Permissões erradas que deixam acessar o que não deveria |

- **Vulnerabilidades de hardware:** falhas de projeto, como **Meltdown** e **Spectre** (processadores) e **Rowhammer** (memória RAM).

> [!NOTE]
> **Atualizações importam:** a maioria dos ataques explora falhas que **já têm correção**. Manter o sistema atualizado fecha a porta.

---

## **Criptomoedas e Cryptojacking**

- Criptomoedas são moedas digitais baseadas em **blockchain**.
- **Cryptojacking:** o atacante usa o processamento do computador da vítima para **minerar** criptomoedas sem ela saber. O sintoma é o computador **lento** e **esquentando**.

---

[← Introdução à Cibersegurança](01-introducao-a-ciberseguranca.md) | [📚 Introdução à Cibersegurança](../README.md) | [Protegendo seus Dados e sua Privacidade →](03-protegendo-seus-dados-e-sua-privacidade.md)
