# Lei de Hooke

> 📐 **Medição em Ciências e Representação Gráfica** · Aula 12 de 19  
> 📅 14/04/2023 · 👤 Wylliams Bezerra  
> 📎 [Material da aula (PDF)](../materiais/aula-12-lei-de-hooke.pdf)

## Lei das deformações elásticas

Cientista inglês, essencialmente mecânico e meteorologista nascido em Freshwater, na Isle of Wight, que formulou a teoria do movimento planetário e a primeira teoria sobre as propriedades elásticas da matéria. Começou como assistente de laboratório de Robert Boyle (1655), e posteriormente seu colaborador nos estudos sobre gases, mostrando-se ser um exímio experimentador e ter forte inclinação para a mecânica. Seu primeiro invento foi o relógio portátil de corda (1657) e enunciou a lei da elasticidade ou lei de Hooke (1660), segundo a qual as deformações sofridas pelos corpos são, em princípio, diretamente proporcionais às forças que se aplicam sobre eles.

> [!NOTE]
> **Lei de Hooke** para as deformações elásticas:
>
> $$
> F(x)=-kx
> $$

$F$ = força aplicada na mola

$k$ = constante elástica da mola

$x$ = deformação

O sinal negativo indica o sentido oposto entre a deformação e a força elástica.

## Sistema massa mola (M.H.S.)

![](../imagens/aula-12-01.png)

- Corpo de massa m, preso a uma mola, na posição de equilíbrio 0.

- Força externa aplicada no corpo, que o desloca da posição de equilíbrio até uma posição x = A. A força elástica atua no sentido oposto à deformação.

- O corpo é abandonado e passa pela posição de equilíbrio com velocidade máxima.

- Corpo na posição x = -A: possui velocidade nula nesse instante e está sujeito à força elástica restauradora de intensidade máxima.

---

> [!NOTE]
> **2ª Lei de Newton:**
>
> $$
> ma_x=-kx \rightarrow m\frac{d^2x}{dt^2}=-kx \rightarrow \frac{d^2x}{dt^2}=-\frac{k}{m}x
> $$

---

> [!NOTE]
> *Assumindo:*
>
> $$
> \sqrt{\frac{k}{m}}= \omega
> $$

> [!NOTE]
> *Vem:*
>
> $$
> \frac{d^2x}{dt^2}+ \omega ^2x=0
> $$

> [!NOTE]
> *Cuja solução é:*
>
> $$
> x(t)=Acos(\omega t+ \varphi _0)
> $$

---

> [!NOTE]
> *‎Para um movimento periódico:*
>
> $$
> \omega=\frac{2\pi}{\Tau}
> $$

> [!NOTE]
> *‎Logo:*
>
> $$
> \Tau=2\pi \sqrt{\frac{m}{k}}
> $$

---

## Atividade Prática 3 - Experimento em Grupo

### Objetivos:

1. Aplicar a lei da deformação elástica para determinação de massas desconhecidas.
2. Determinar a constante elástica de uma mola pelo método dinâmica.
3. Determinar a aceleração da gravidade de planeta X pela deformação elástica.

### Parte 1 — Aplicar a lei da deformação elástica para determinação de massas desconhecidas.

*Utilizando o simulador “Masses and Springs: Basics” determinar as 3 massas desconhecidas: verde(v), azul(a) e vermelha (r) pela deformação da mola com massas aferidas.*

| Massas | verde | azul | vermelha |
| --- | --- | --- | --- |
| $m$($g$) |  |  |  |

Observe a seguir algumas condições do experimento. Descreva a metodologia utilizada.

- **Observações.**
    
    ![](../imagens/aula-12-02.png)
    

### Parte 2 — Determinar a constante elástica de uma mola pelo método dinâmico.

- *Selecione a mola de menor constante $k$ ($k_1$). Com o cronômetro fornecido no simulador, meça o tempo de 5 oscilações ($t_5$) e divida por 5 para obter o período $T$.*

![](../imagens/aula-12-03.png)

| massa | 0,05kg | 0,10kg | 0,15kg | 0,20kg | 0,30kg |
| --- | --- | --- | --- | --- | --- |
| $t_5$($s$) |  |  |  |  |  |
| $T$($s$) |  |  |  |  |  |
| $T^2$($s^2$) |  |  |  |  |  |

*Faça um gráfico $T^2  \centerdot m$ para determinar o valor de $k_1$.*

- *Selecione a mola de constante intermediária $k$ ($k_5$). Com o cronômetro fornecido no simulador, meça o tempo de 5 oscilações ($t_5$) e divida por 5 para obter o período $T$.*

![](../imagens/aula-12-04.png)

| massa | 0,05kg | 0,10kg | 0,15kg | 0,20kg | 0,30kg |
| --- | --- | --- | --- | --- | --- |
| $t_5$($s$) |  |  |  |  |  |
| $T$($s$) |  |  |  |  |  |
| $T^2$($s^2$) |  |  |  |  |  |

*Faça um gráfico $T^2  \centerdot m$ para determinar o valor de $k_5$.*

- *Selecione a mola de maior constante $k$ ($k_{10}$). Com o cronômetro fornecido no simulador, meça o tempo de 5 oscilações ($t_5$) e divida por 5 para obter o período $T$.*

![](../imagens/aula-12-05.png)

| massa | 0,05kg | 0,10kg | 0,15kg | 0,20kg | 0,30kg |
| --- | --- | --- | --- | --- | --- |
| $t_5$($s$) |  |  |  |  |  |
| $T$($s$) |  |  |  |  |  |
| $T^2$($s^2$) |  |  |  |  |  |

*Faça um gráfico $T^2  \centerdot m$ para determinar o valor de $k_{10}$.*

- *Construa os 3 gráficos de $T^2 \centerdot m$ para determinar o valor de $k_1$, $k_5$ e $k_{10}$.*
    
    $$
    T=2\pi \sqrt{\frac{m}{k}}
    $$
    
    $$
    \frac{T^2}{4\pi ^2}=\frac{m}{k}
    $$
    
    $$
    k=4\pi ^2 \frac{m}{T^2}
    $$
    
    *Para cada gráfico determine o coeficiente angular da reta b.*
    

![](../imagens/aula-12-06.png)

$$
b=\frac{T^2}{m}
$$

*Então*

$$
k=\frac{4\pi ^2}{b}
$$

- *Preencha a tabela com os resultados das constantes da mola determinadas pelo método dinâmico.*
    
    
    | mola | $k_1$ | $k_5$ | $k_{10}$ |
    | --- | --- | --- | --- |
    | k(N/m) |  |  |  |
    
    *Para a determinação do $k$ da mola pelo método dinâmico foi necessário o conhecimento da gravidade? Comente.*
    

### Parte 3 — Determinação da aceleração da gravidade em planeta X.

*Com os valores obtidos para as constantes da mola e levando em consideração de equilíbrio estático do sistema massa mola, podemos escrever que a força peso apresenta mesma intensidade da força elástica.*

$$
F=P
$$

$$
kx=mg
$$

$$
g=\frac{kx}{m}
$$

*Escolha uma massa para cada mola, meça a deformação, utilize o valor de $k$ e determine o valor da gravidade.*

![](../imagens/aula-12-07.png)

|  | 1 | 2 | 3 |
| --- | --- | --- | --- |
| m(kg) |  |  |  |
| x(m) |  |  |  |
| k(N/m) |  |  |  |
| g(m/s²) |  |  |  |

Qual a valor (médio e desvio) da gravidade do planeta X?

---

---

[← Projeções, Vistas e Diedros](11-projecoes-vistas-e-diedros.md) | [📚 Medição em Ciências e Representação Gráfica](../README.md) | [Determinação de Pi →](13-determinacao-de-pi.md)
