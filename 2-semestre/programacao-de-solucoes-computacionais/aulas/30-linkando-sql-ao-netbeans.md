# Linkando SQL ao NetBeans

> 💻 **Programação de Soluções Computacionais** · Aula 30 de 32  
> 📅 31/10/2023 · 👤 Danilo de Souza

## Universidade

#### ConnectionFactory.java

```java
package com.mycompany.universidade;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SOLException;

public class ConnectionFactory (
	public String usuario = "root";
	public String URL = "'jdbo:mysql://localhost:3306/Universidade?useTimezone=true&serverTimezone-UTC";
	public String senha = "usjt";

	public Connection obtemConexao () {
		try {
			Connection con = DriverManager.getConnection(URL, usuario, senha);
			System.out.println(con)
			return con;

		} catch (SQLException ex) {
				ex.printStackTrace();
				return null;
		}
	}
}
```

---

#### pom.xml

```java
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="https://maven:apache.org/POM/4.0.0" xmlns:xsi="https:www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="https://maven.apache.org/POM.4.0"
	<modelVersion>4.0.0</modelVersion>
	<groupId>com.mycompany</groupId>
	<artifactId>Universidade</artifactId>
	<version>1.0-SNAPSHOT</version>
	<packaging>ar</packaging>
	<properties>
		<project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
		<maven.compiler.source>20</maven.compiler.source>
		<maven.compiler.target>20</maven.compiler.target>
		<exec.mainClass>com.mycompany.universidade.Principal</exec.mainClass>
	</properties>
	<dependencies>
		<dependency>
			<groupId>mysql</groupId>
			<artifactId>mysql-connector-java</artifactId>
			<version>8.0.19</version>
		</dependency>
	</dependencies>
</project>
```

---

#### Aluno.java

```java
package com.mycompany.universidade;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class Aluno {
	private int id_aluno;
	private String nome_aluno;
	private int ra_aluno;
	private int telefone_aluno;

	public void inserir() throws SQLException{
		// comando sql a ser executado

		String sql = "INSERT INTO aluno(ra_aluno, telefone_aluno, nome_aluno) values (?, ?, ?)";
		// Abrir uma conexão
		ConnectionFactory factory = new ConnectionFactory();
		try(Connection con = factory.obtemConexao()) {

			// Preparar = comando SQL
			PreparedStatement ps = con.prepareStatement(sql);

			ps.setInt(1, getRa_aluno());
			ps.setInt(2, getTelefone_aluno());
			ps.setInt(3, getNome_aluno());
			ps.execute();

		} catch (SQLException ex) {
			ex.printStackTrace();
		}
}
```

Botão direito no `Aluno.java` + `Refactor` + `Encapsulate Fields`.

---

#### **Principal.java**

```java
package.mycompany.universidade;

import javax.sql.SQLException;
import javax.swing.J0ptionPane;

public class Principal {

	public static void main(String[] args) throws SQLException {
		String menu = "1-Cadastro \n 2-Atualizar \n 3-Apagar \n 4-Listar \n 0-Sair";
		int opcao;
		do {
			opcao = Integer.parseInt(JOptionPane.showInputDialog(menu));
			switch (opcao) {
				case 1:
					int ra_aluno = Integer.parseInt(JOptionPane.showInputDialog("Digite seu RA"));
					int telefone_aluno = Integer.parseInt(JOptionPane.showInputDialog("Digite seu telefone));
					String nome_aluno = JOptionPane.showInputDialog("Digite seu nome");
					Aluno aluno = new Aluno();
					aluno.setRa_aluno(ra_aluno);
					aluno.setTelefone_aluno(telefone_aluno);
					aluno.setNome_aluno(nome_aluno);
					aluno.inserir();
					break;
				case 2:
					break;
				case 3:
					break;
				case 4:
					break;
				case 5:
					break;
				case 0:
					break;
				default:
					JOptionPane.showMessageDialog(null, "Opção Inválida");
			}
		}while(opcao !=0);
	}
}
```

---

---

[← Vetores](29-vetores.md) | [📚 Programação de Soluções Computacionais](../README.md) | [Acesso a Base de Dados →](31-acesso-a-base-de-dados.md)
