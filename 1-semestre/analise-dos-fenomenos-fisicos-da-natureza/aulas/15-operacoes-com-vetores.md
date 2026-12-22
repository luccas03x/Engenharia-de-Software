# Operações com Vetores

> ⚛️ **Análise dos Fenômenos Físicos da Natureza** · Aula 15 de 27  
> 📅 24/04/2023 · 👤 Carlos Lauand

## Multiplicação de um vetor por um escalar

Quando um vetor é multiplicado por um escalar, seu módulo e seu sentido podem mudar. O resultado é sempre um vetor.

**Exemplo:** seja o vetor $\vec {A}=10\measuredangle 30°$

![](../imagens/aula-15-01.png)

![](../imagens/aula-15-02.png)

$$
sen30°=\frac{Ay}{10} \rightarrow Ay=5
$$

$$
cos30°=\frac{Ax}{10} \rightarrow Ax=8,67
$$

---

- Como será o vetor  $4\vec {A}$?
    
    $4 \vec {A}=4 \centerdot10\measuredangle30°=40\measuredangle30°$ *(coordenada polar)*
    
    $4 \vec{A}=4(8,67î+5ĵ)=34,68î+20ĵ$ *(coordenada retangular)*
    

---

- E se multiplicarmos $\vec{A}$ por -1?

![](../imagens/aula-15-03.png)

$\vec{A}(-1)=-\vec{A}$

$-1-(8,67î+5ĵ)=8,67î+5ĵ$

$10\measuredangle30° \centerdot (-1)=10\measuredangle(30+180°)=10\measuredangle210°$

---

## Soma dos Vetores

- Faremos a soma pelos componentes vetoriais.
- Os vetores devem estar em coordenadas retangulares.
- O resultado será também um vetor.

**Exemplo:** seja $\vec{A}=3î+4ĵ$ e $\vec{B}=-7î+5ĵ$, vamos determinar $\vec{C}=\vec{A}+\vec{B}$.

$\vec{C}=\vec{A}+\vec{B} \rightarrow (3î+4ĵ)+(-7Î+5ĵ)$

$\vec{C}=-4î+4ĵ$

- *Gráfico.*
    
    ![](../imagens/aula-15-04.jpg)
    

---

## Exercício

Calcule o vetor $\vec{V}=\vec{W}+\vec{Z}$, sendo  $\vec{W}=10\measuredangle45°$ e $Z=30\measuredangle200°$. Expresse o $\vec{V}$ em coordenadas polares.

$\vec{W}=10\measuredangle45°$

$\vec{Z}=30\measuredangle200°$

![](../imagens/aula-15-05.png)

$\vec{W}=10\measuredangle45° \\ Wx=Wcos45°=10\centerdot0,0707=7,07 \\ Wy=Wsen45°=10\centerdot0,0707=7,07 \\ \vec{W}=7,07î+7,07ĵ$

$\vec{Z}=30\measuredangle200° \\ Zx=30cos200°=-28,19 \\ Zy=30sen200°=-10,26 \\ \vec{Z}=-28,19î-10,26ĵ$

$\vec{V}=\vec{W}+\vec{Z} \rightarrow (7,07î+7,07ĵ)+(-28,19î-10,26ĵ) \\ \vec{V}=-21,12î-3,19ĵ$

*Convertendo para polar:*

$$
tg \space \theta = \frac{Vy}{Vx}=\frac{-3,19}{-21,12}=0,15
$$

$\theta=tan^{-1}0,15 \cong8,5°$

*O ângulo correto será* $8,5+180=188,5°$

*O módulo será:* $V=\sqrt{3,19^2+21,12^2}=21,35$

$\vec{V}=21,35\measuredangle35°$

---

---

[← Solução de Exercícios](14-solucao-de-exercicios.md) | [📚 Análise dos Fenômenos Físicos da Natureza](../README.md) | [Cinemática Vetorial e Lançamento →](16-cinematica-vetorial-e-lancamento.md)
