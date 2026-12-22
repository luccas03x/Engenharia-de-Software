# If, Else e Switch

> 💻 **Programação de Soluções Computacionais** · Aula 10 de 32  
> 📅 12/09/2023 · 👤 Danilo de Souza

> Método para calcular a média escolar das notas de uma pessoa, com direito ao programa dizer se a pessoa foi aprovada, reprovada ou está de recuperação. Aprendendo novos códigos como `if`, `else` e `switch`, tudo isso em Java.
> 

---

### Uso de if e else:

```jsx
package com.mycompany.aula1209;
import javax.swing.JOptionPane
public class CalculoNota {

	public static void main(String[] args) {

		double nota = Double.parseDouble(JOptionPane.showInputDialog("Digite a nota.");
		
		if (nota > 70) {
			JOptionPane.showMessageDialog(null, "Aprovado.");
		}

		if (nota <64) { //else
			JOptionPane.showMessageDialog(null, "Reprovado.");
		}

		if (nota >= 65 && nota < 70) {
			JOptionPane.showMessageDialog(null, "Recuperação.");
		}
	}
}
```

---

### Uso de switch:

```jsx
import javax.swing.JOptionPane;
public class SwitchCase {

	public static void main(String[] args) {

		String nome = JOptionPane.showInputDialog("Digite seu nome.");

		int nome = Integer.parseInt (JOptionPane.showInputDialog("Digite a nota.");
		switch (nota) {
			case 70:
				JOptionPane.showMessageDialog(null, nome + ", a sua nota é " + nota + ". Você foi aprovado(a).");
				break;
		
			case 65:
				JOptionPane.showMessageDialog(null, nome + ", a sua nota é " + nota + ". Você está de recuperação.");
				break;

			default:
				JOptionPane.showMessageDialog(null, nome + ", a sua nota é " + nota + ". Você foi reprovado(a).");
				break;
		}
	}
}
```

---

---

[← Estrutura de Seleção e Repetição](09-estrutura-de-selecao-e-repeticao.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Programação Orientada a Objetos II →](11-programacao-orientada-a-objetos-ii.md)
