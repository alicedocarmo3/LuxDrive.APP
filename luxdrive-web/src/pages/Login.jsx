import React, { useState } from "react";

export function Login() {
  const [form, setForm] = useState({
    email: "",
    senha: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Email ou senha inválidos");
      }

      const data = await response.json();

      // salvar token (se tiver)
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      alert("Login realizado com sucesso!");

      console.log("Usuário logado:", data);
    } catch (error) {
      console.error(error);
      alert("Erro ao fazer login");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Entrar</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="senha"
            placeholder="Senha"
            value={form.senha}
            onChange={handleChange}
            required
          />

          <button type="submit">Entrar</button>
        </form>

        <p>
          Não tem uma conta? <span>Cadastrar</span>
        </p>
      </div>
    </div>
  );
}

export default Login;