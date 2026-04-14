import { useState, useEffect } from "react";
import "./Perfil.css";

function Perfil() {
  const [user, setUser] = useState(null);
  const [editando, setEditando] = useState(false);

  const userId = localStorage.getItem("userId");

  // 🔥 BUSCAR DO BACKEND
  useEffect(() => {
    if (!userId) {
      console.log("Usuário não logado");
      return;
    }

    fetch(`http://localhost:3000/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(() => console.log("Erro ao buscar usuário"));
  }, [userId]);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  // 💾 SALVAR NO BACKEND
  const salvar = async () => {
    try {
      await fetch(`http://localhost:3000/users/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
      });

      setEditando(false);
      alert("Perfil atualizado 🚀");
    } catch (error) {
      console.log(error);
    }
  };

  if (!user) {
    return <p style={{ color: "#fff" }}>Carregando...</p>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">

        <h2>Meu Perfil</h2>

        <div className="profile-avatar">
          <img src="https://i.pravatar.cc/150" alt="avatar" />
        </div>

        <div className="profile-form">

          <input
            name="nome"
            value={user.nome || ""}
            onChange={handleChange}
            disabled={!editando}
          />

          <input
            name="email"
            value={user.email || ""}
            onChange={handleChange}
            disabled={!editando}
          />

          <input
            name="telefone"
            value={user.telefone || ""}
            onChange={handleChange}
            disabled={!editando}
          />

          <input
            name="cidade"
            value={user.cidade || ""}
            onChange={handleChange}
            disabled={!editando}
          />

        </div>

        {!editando ? (
          <button onClick={() => setEditando(true)}>
            Editar Perfil
          </button>
        ) : (
          <button onClick={salvar}>
            Salvar Alterações
          </button>
        )}

      </div>
    </div>
  );
}

export default Perfil;