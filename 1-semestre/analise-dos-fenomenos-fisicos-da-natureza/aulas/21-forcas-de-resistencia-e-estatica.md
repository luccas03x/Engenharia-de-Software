# Forças de Resistência e Estática

> ⚛️ **Análise dos Fenômenos Físicos da Natureza** · Aula 21 de 27  
> 📅 23/05/2023 · 👤 George Hiroyosi  
> 📎 [Material da aula (PDF)](../materiais/aula-21-forcas-de-resistencia-e-estatica.pdf)

## Forças da Resistência e Estática da Partícula

### Atrito

- As **forças de atrito** ($\vec{F}at$) são muito comuns em nosso dia a dia.
- Exemplos:
1. Se você arremessa um livro sobre uma superfície horizontal, o livro diminui gradualmente de velocidade até parar.
2. Se você empurra um caixote pesado e o caixote não se move, é porque a força aplicada está sendo equilibrada por uma força de atrito.

---

#### Força de Atrito

![](../imagens/aula-21-01.png)

- A força de atrito estático só existe enquanto não há movimento relativo entre o corpo e a superfície de contato.
- A força de atrito estático aumenta quando a força aplicada ao corpo aumenta.
- Quando o corpo começa a escorregar, a força de atrito estático é substituída pela força de atrito cinético, que não depende da força aplicada.
- Em geral, o valor da força de atrito cinético é menor que o valor máximo da força de atrito estático.

Frequentemente, o movimento de deslizamento de uma superfície em relação a outra ocorre “aos solavancos” porque os processos de aderência e deslizamento se alternam.

Exemplos:

- Pneus “cantando” em um piso seco.
- Uma unha arranhando um quadro-negro.
- Uma dobradiça enferrujada sendo aberta.
- Uma corda de violino sendo tocada.

---

#### Propriedades da Força de Atrito

**Propriedade 1 -** Se um corpo não se move, a força de atrito estático $F_s$ e a componente de **$F$** paralela à superfície têm o mesmo módulo e sentidos opostos.

![](../imagens/aula-21-02.png)

---

**Propriedade 2 -** O módulo de $F_s$ tem um valor máximo $f_{s,max}$ dado por:

$$
f_{s,max}=\mu_sF_N
$$

sendo  $\mu_s$ o **coeficiente de atrito estático** e $F_N$ o módulo da **força normal** que a superfície exerce sobre o corpo. Se o módulo da componente de F paralela à superfície é maior que $f_{s,max}$, o corpo começa a escorregar na superfície.

![](../imagens/aula-21-03.png)

---

**Propriedade 3 -** Se o corpo começa a escorregar na superfície, o módulo da força de atrito diminui rapidamente para um valor f_k dado por:

$$
f_k=\mu_kF_N
$$

onde $\mu_k$  é o **coeficiente de atrito cinético**. Daí em diante, uma força de atrito cinético $f_k$ se opõe ao movimento.

![](../imagens/aula-21-04.png)

---

#### Exemplo 1

Se as rodas de um carro ficam "bloqueadas" (impedidas de girar) durante uma frenagem de emergência, o carro desliza na pista. Pedaços de borracha arrancados dos pneus e pequenos trechos de asfalto fundido formam as "marcas de derrapagem" que revelam a ocorrência de uma soldagem a frio. O recorde de marcas de derranacem em via nública foi estabelecido em 1960 pelo motorista de um Jaguar na rodovia MI, na Inglaterra (Fig. 6-3a): as marcas tinham 290 m de comprimento! Supondo que $\mu$ = 0,60 e que a aceleração do carro se manteve constante durante a frena-gem, qual era a velocidade do carro quando as rodas ficaram bloqueadas?

![](../imagens/aula-21-05.png)

Suponha que a aceleração constante *a* se deva apenas a uma força de atrito cinético exercida pelo pavimento sobre o carro, no sentido oposto ao do movimento do carro. Nesse caso, temos:

$$
-f_k=ma \rightarrow \vec{F}_R=m\centerdot\vec{a}
$$

onde $*m*$ é a massa do carro. O sinal negativo indica o sentido da força de atrito cinético.

***Cálculos:*** o módulo da força de atrito é:

$$
f_k=\mu_kF_N
$$

onde $F_N$ é o módulo da força normal exercida pelo piso. Como não existe aceleração vertical, $F_N=mg$ e, portanto, $f_k=\mu_kF_N=\mu_kmg$ e $a=-f_k/m=$ $-\mu_k\bcancel m g/\bcancel m=-\mu_kg$, onde o sinal negativo indica que a aceleração é no sentido negativo do eixo. Podemos escrever que:

$$
v^2=v^2_0+2a(x-x_0)
$$

onde $(x-x_0)=290m$ e a velocidade final é 0. Explicitando $v_0$, temos:

$$
v_0=\sqrt{2\mu_kg(x-x_0)}=58m/s \\ a=-0,6\centerdot9,81 \\ a=-5,886m/s^2 \\ \bcancel v^2=v_o^2+2a \Delta x
$$

Supusemos que $v = 0$ no local onde as marcas de derrapagem desapareceram, mas na verdade, as marcas só desapareceram porque o Jaguar caiu da pista depois de 290m. Assim $v_0$ era pelo menos 210km/h.

---

#### Exemplo 2

Na figura, um bloco de massa *m* = 3,0 kg escorrega em um piso enquanto uma força $\vec{F}$ de módulo 12 N, fazendo um ângulo $\theta$ para cima com a horizontal, é aplicada ao bloco. O coeficiente de atrito cinético entre o bloco e o piso é $\mu_k$ = 0,40. O ângulo $\theta$ pode variar de 0 a 90° (o bloco permanece sobre o piso). Qual é o valor de $\theta$ para o qual o módulo *a* da aceleração do bloco é máximo?

**Cálculo de $F_N$:** Como precisamos conhecer o módulo $f_k$ da força de atrito, vamos calcular primeiro o módulo $F_N$ da força normal. A figura é um diagrama de corpo livre que mostra as forças paralelas ao eixo vertical y. A força normal é para cima, a força gravitacional $\vec{F}_g$, de módulo $mg$, é para baixo e a componente vertical $F_y$, da força aplicada é para cima. Essa componente aparece na figu-ra, onde podemos ver que $F_y= F \space sen \space\theta$. Podemos escrever a segunda lei de Newton    ($\vec{F}_{xs}=m\vec{a}$) para essas forças ao longo do eixo y como:

$$
F_N+F \space sen \space \theta -mg=m(0), \\ F_N=mg-F \space sen \space \theta
$$

**Cálculo da aceleração *a*:** A figura é um diagrama de corpo livre para o movimento ao longo do eixo $*x*$. O sentido da componente horizontal $F_x$, da força aplicada é para a direita; de acordo com a figura,               $F_x = F \space cos \space \theta$. A força de atrito tem módulo $f_k(=\mu_kF_x$) e aponta para a esquerda. Aplicando a segunda lei de Newton ao movimento ao longo do eixo $*x*$, temos:

![](../imagens/aula-21-06.png)

$$
F \space cos \space \theta -\mu_kF_N=ma \\ \vec{Fx} -\vec{Fx}=m\vec{a}
$$

$$
a=\frac{F}{m}cos \space \theta-\mu_k(g-\frac{F}{m}sen \space \theta)
$$

**Cálculo do máximo:** Para determinar o valor de $\theta$ que maximiza a, derivamos a em relação a $\theta$ e igualamos o resultado a zero:

$$
\frac{da}{d\theta}=-\frac{F}{m}sen \space \theta+\mu_k\frac{F}{m}cos \space \theta=0 \\ \frac{F}{m}(cos \space \theta \mu_k-sen \space \theta)=0
$$

$$
tan \space \theta=\mu_k \\ \theta=tan^{-1}\mu_k\\cos \theta\mu_k-sen\theta=0 \\ cos\theta\mu_k=sen\theta \\ \mu_k=\frac{sen\theta}{cos\theta} \\ \mu_k=21,8° \cong 22°
$$

---

### Força de Arrasto e Velocidade Terminal

Sempre que existe uma velocidade relativa entre um fluido e um corpo, o corpo é submetido a uma força de arrasto, $D$, que se opõe ao movimento relativo e aponta no sentido do movimento do fluido em relação ao corpo.

![](../imagens/aula-21-07.png)

**Figura 6-5**. A esquiadora se agacha na “posição de ovo” para minimizar a área da seção reta efetiva e assim reduzir a força de arrasto.

Nos casos em que o fluido é o ar, o corpo tem forma rombuda (como uma bola de tênis) e não aguçada (como um dardo) e o movimento relativo é suficientemente rápido para que o ar se torne turbulento atrás do corpo:

$$
D=\frac{1}{2}CpAv^2
$$

onde $\rho$ é a massa específica do ar, $A$ é a área da seção reta do corpo em um plano perpendicular à velocidade e $C$ é o coeficiente de arrasto.

No caso de um corpo rombudo em quedra livre no ar, a força de arrasto aponta para cima e o módulo da força de arrasto aumenta progressivamente por causa do aumento da velocidade do corpo. Aplicando a segunda lei de Newton a um eixo vertical, temos:

$$
D-F_g=ma
$$

onde $*m$* é a massa do corpo. Depois de algum tempo, $*a*$ = 0 e o corpo passa a cair em uma velocidade constante conhecida como velocidade terminal ($v_t$):

$$
\frac{1}{2}CpAv^2_t-F_g=0 \\ v_t=\sqrt{\frac{2F_g}{C\rho A}}
$$

---

#### **Alguns valores típicos de velocidade terminal**

| Objeto |       Velocidade Terminal (m/s) |          Distância para 95% (m) |
| --- | --- | --- |
| Peso *(do arremesso de peso)* |                         145 |                        2500 |
| Paraquedista em queda livre *(típico)* |                          60 |                         430 |
| Bola de beisebol |                          42 |                         210 |
| Bola de tênis |                          31 |                         115 |
| Bola de basquete |                          20 |                          47 |
| Bola de pingue-pongue |                           9 |                          10 |
| Gota de chuva *(raio = 1,5mm)* |                           7 |                           6 |
| Paraquedista *(típico)* |                           5 |                           3 |

---

#### Exemplo 3

Uma gota de chuva de raio $R$ = 1,5mm cai de uma nuvem que está a uma altura $h$ = 1200m acima do solo. O coeficiente de arrasto $C$ da gota é 0,60. Suponha que a gota permanece esférica durante toda a queda. A massa espe-cífica da água, $\rho_a$ é 1000kg/m³ e a massa es-pecífica do ar, $\rho_{ar}$ é 1,2kg/m³.

**a)** De acordo com a tabela, a gota atinge a velocidade terminal depois de cair apenas alguns metros. Qual é a velocidade terminal?

A gota atinge a velocidade terminal $v$, quan-do a força gravitacional e a força de arrasto se equilibram, fazendo com que a aceleração seja nula. Poderíamos aplicar a segunda lei de Newton e a equação da força de arrasto para calcular $v_z$, mas a equação já faz isso para nós.

**Cálculos:** Para usar a equação, precisamos conhecer a área efetiva da seção reta *$A$* e o módulo $F_g$ da força gravitacional. Como a gota é esférica, $*A*$ é a área de um círculo          ($\pi R^2$) com o mesmo raio que a esfera. Para determinar $F_g$, usamos três fatos: 

1.  $F_g=mg$, onde m é a massa da gota; 
2.  o volume da gota (esférica) é:             $V=\frac{4}{3}\pi R^3$; 
3. a massa específica da água da gota é igual à massa por unidade de volume: $\rho_a=\frac{m}{V}$. 

Assim, temos:

$$
F_g=V\rho_wg=\frac{4}{3}\pi R^3\rho_wg \\ \vec{F_g}=\frac{4}{3}\pi(1,5x10^{-3})^3\centerdot1000\centerdot9,81 \\ \vec{F_g}1,4x10^{-4}N
$$

Em seguida, substituímos esse resultado, a expressão para $*A*$ e os valores conhecidos na equação. Tomando cuidado para não confundir a massa específica do ar, $\rho_{ar}$, com a massa específica da água, $\rho_a$, obtemos:

$$
v_t=\sqrt{\frac{2F_g}{C\rho_gA}}=\sqrt{\frac{8\pi R^3\rho_wg}{3C\rho_a\pi R^2}}=\sqrt{\frac{8R\rho_wg}{3C\rho_a}} \\ =\sqrt{\frac{(8)(1,5x10^{-3}m)(1000kg/m^3)(9,8m/s^2}{(3)(0,60)(1,2kg/m^3)}} \\ =7,4m/s\cong27km/h
$$

Note que a altura da nuvem não entra no cálculo.

**b)** Qual seria a velocidade da gota imediatamente antes do impacto com o chão se não existisse a força do arrasto?

Na ausência da força de arrasto para reduzir a velocidade da gota durante a queda, a gota cairia com a aceleração constante de queda livre $g$ e, portanto, as equações do movimento com aceleração constante da tabela podem ser usadas.

**Cálculo:** Como sabemos que a aceleração é $g$, a velocidade inicial $v_0$ é zero e o deslocamento $x-x_0$ é $-h$, usamos a equação para calcular $v$:

$$
v^2=v_o^2+2gh \\ v=\sqrt{2gh} \\ v=\sqrt{(2)(9,8m/s^2)(1200m)} \\ v=153m/s \cong 550km/h
$$

---

### Movimento Circular Uniforme (MCU)

Um corpo que se move em uma **trajetória circular de raio $R$ com velocidade $v$  constante** está submetido a uma aceleração.

$$
a=\frac{v^2}{R}
$$

Na direção do centro da trajetória, conhecida como **aceleração centrípeta**.

Exemplos:

1. Em um ônibus espacial, tanto a nave como os tripulantes são submetidos a uma aceleração centrípeta na direção do centro da Terra, produzida pela atração gravitacional.
2. Quando um carro faz uma curva, é submetido a uma aceleração na direção do centro da curva, produzida pela força de atrito que o pavimento exerce sobre os pneus.

---

#### Exemplo de um disco de metal

![](../imagens/aula-21-08.png)

$$
\vec{T}=m_D-\vec{a}
$$

A figura mostra um disco de metal que se move com velocidade constante $v$ em uma trajetória circular de raio $R$ em uma superfície horizontal sem atrito. A força centrípeta é $T$, a tração da corda, que está alinhada com o eixo radial $r$ que passa pelo disco e pelo centro da circunferência.

---

A **força centrípeta** acelera um corpo fazendo variar a orientação da velocidade do corpo sem mudar a velocidade escalar do corpo.

De acordo com a 2ª Lei de Newton:

$$
F=m\frac{v^2}{R}
$$

No caso do movimento circular uniforme, como a velocidade escalar v é constante, o módulo da força e o módulo da aceleração também são constantes.

---

#### Exemplo 4

Em 1901, em um espetáculo de circo, Allo “Dare Devil” Diavolo apresentou pela primeira vez um número de acrobacia que consistia em descrever um *loop* vertical pedalando uma bicicleta. Supondo que o *loop* seja um círculo de raio $R$ = 2,7m, qual é a menor velocidade $v$  que o Diavolo podia ter na parte mais alta do *loop* para permanecer em contato com a pista?

![](../imagens/aula-21-09.png)

![](../imagens/aula-21-10.png)

Podemos supor que Diavolo e sua bicicleta passam pela parte mais alta do *loop* como uma única partícula em movimento circular uniforme. Assim, no alto, a aceleração $\vec{a}$ dessa partícula deve ter módulo $a = \frac{v^2}{R}$ dado pela equação e estar voltada para baixo, em direção ao centro do loop circular.

**Cálculos:** As forças que agem sobre a partícula quando está na parte mais alta do *loop* são mostradas no diagrama de corpo livre da figura. A força gravitacional $\vec{F_g}$  aponta para baixo ao longo do eixo y, o mesmo acontece com a força normal $\vec{F_N}$ exercida pelo *loop* sobre a partícula. A segunda lei de Newton para as componentes $y(F_{xy}=ma_y)$ nos dá:

$$
-F_N-F_g=m(-a) \\ \bcancel F_N- \bcancel mg=\bcancel m(-\frac{v^2}{R})
$$

Se a partícula possui a *menor velocidade* $v$ necessária para permanecer em contato com a pista, está na iminência de perder contato com o *loop* (cair do *loop*), o que significa que $F_N$ = 0 no alto do *loop* (a partícula e o piso se tocam, mas não há força normal). Substitu-indo $F_N$ por 0 na equação, explicitando v e substituindo os valores conhecidos, obtemos:

$$
v=\sqrt{gR}=\sqrt{(9,8m/s^2)(2,7m)}\\ 5,1m/s
$$

---

### Estática da Partícula

#### Equilíbrio

O termo equilíbrio refere-se a uma condição de repouso ou movimento com velocidade constante. Trataremos aqui da condição de repouso, conhecida como equilíbrio técnico.

Nesta condição, o corpo ou partícula encontra-se em repouso de modo que o somatório das forças que atuam sobre ele são nulas. Temos, portanto, como condição necessária e suficiente ao equilíbrio.

- **Forças no Plano**
    
    $\Sigma F_x=0 \\ \Sigma F_y=0$
    

- **Forças no Espaço**
    
    $\Sigma F_x=0 \\ \Sigma F_y=0 \\ \Sigma F_z=0$
    

---

#### Diagrama de Corpo Livre (DCL)

Para os cálculos devemos, primeiramente, fazer o chamado diagrama de corpo livre. Nele, isolamos a partícula (ponto) que desejamos analisar e representamos todas as forças que atuam sobre ele.

De maneira geral, estas **forças são aplicadas por cabos, barras ou molas**.

**Cabos e polias:** Elementos que atuam sempre tracionando (puxando). Não são capazes de suportar a compreensão. Normalmente, a menos que o problema exija, seu peso é considerado desprezível. Outro elemento são as polias que também são consideradas sem massa e sem atrito.

![](../imagens/aula-21-11.png)

**Molas:** São consideradas perfeitamente elásticas, obedecendo assim a lei de hooke.

$$
F=ks
$$

Onde:

$k$ = constante elástica da mola.

$l$ = comprimento deformado.

$l_0$ = comprimento indeformado.

![](../imagens/aula-21-12.png)

Para fazer o diagrama de corpo livre, devemos:

1. Identificar a partícula a ser analisada e isolá-la.
2. Representar TODAS as forças envolvidas, isso é, a força devido a cabos, barras, molas, peso e tudo mais que atuar sobre ela.
3. Aplicar as condições de equilíbrio, levantando assim as equações necessárias para a solução do problema.

![](../imagens/aula-21-13.png)

---

#### Exemplo 5

Uma caixa com massa $m$ = 200kg é sustentada por duas cordas AB e AC. Se cada corda suporta uma força trativa máxima de 10 KN e AB mantém-se sempre na vertical, determine o menor ângulo $\theta$ admitido.

![](../imagens/aula-21-14.png)

Aplicando as condições de equilíbrio, temos:

$$
\Sigma F_x=0 \rightarrow + \\ -F_C\centerdot cos(\theta)+F_B=0
$$

$$
\Sigma F_y=0 \uparrow + \\ F_C\centerdot sen (\theta)-F_D=0 \\ F_C\centerdot sen (\theta)-1962=0
$$

![](../imagens/aula-21-15.png)

Inicialmente o problema possui três incógnitas, porém sabe-se que ambas as cordas possuem a mesma capacidade de carga e não podem exceder 10 KN, logo, será necessário determinar qual delas limitará a capacidade de carga.

$$
F_C=\frac{F_B}{cos(\theta)}
$$

Como cosseno de $\theta$ é sempre menor do que 1, po-demos determinar que a corda AC chega em 10 KN antes da corda AB.

Logo, substituindo $F_C$ = 10 KN na equação, determinamos o valor de $\theta$.

$$
F_C \centerdot sen(\theta)-1962=0 \\ 10(10^3)\centerdot sen(\theta)=1962 \\ sen (\theta)=\frac{1962}{10(10^3)} \\ \theta=11,31°
$$

Substituindo $\theta$ = 11,31° e $F_C$ = 10 KN na equação 1.

$$
-F_C \centerdot cos(\theta)+F_B=0 \\ -10(10^3) \centerdot cos (11,31)+F_B=0 \\ F_B=9,81 KN
$$

---

### Exercícios

#### Desafio 1

Alguns vídeos curiosos da internet mostram derrapagens em estradas escorregadias. Vamos com-parar as distâncias que um carro se move a uma velocidade inicial de 10,0m/s (36km/h) percorre até parar em uma pista horizontal seca, em uma pista horizontal coberta de gelo e (o caso mais divertido) em uma ladeira coberta de gelo.

Que distância um carro percorre até parar em uma pista horizontal seca se o coeficiente de atrito cinético é $\mu_k$=0,60, um valor típico para pneus em bom estado em uma rua asfaltada? Vamos supor que as rodas estão travadas e que o carro está se movendo no sentido positivo de um eixo $x$.

![](../imagens/aula-21-16.png)

---

#### Desafio 2

Determine o comprimento necessário da corda AC para que uma luminária de 8kg seja suspensa conforme mostrado na figura. A mola possui comprimento indeformado $l_0$=0,4m.

![](../imagens/aula-21-17.png)

---

---

[← Exercícios de Aplicação](20-exercicios-de-aplicacao.md) | [📚 Análise dos Fenômenos Físicos da Natureza](../README.md) | [Plano Inclinado →](22-plano-inclinado.md)
