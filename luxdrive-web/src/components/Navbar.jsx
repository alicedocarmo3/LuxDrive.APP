import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CircleUserRound, X } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  // 🔥 PEGAR USUÁRIO DO LOCALSTORAGE
  useEffect(() => {
    const userData = localStorage.getItem("user");

    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error("Erro ao ler user:", error);
        localStorage.removeItem("user");
      }
    }
  }, []);

  // 🔥 CLICK NO PERFIL
  const handleProfileClick = () => {
    if (!user) {
      navigate("/login");
    } else {
      setShowModal(true);
    }
  };

  // 🔥 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setShowModal(false);
    navigate("/");
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">

          {/* ESQUERDA */}
          <div className="nav-left">
            <span className="search">⌕</span>

            <Link to="/sobre">Sobre</Link>
            <Link to="/">Home</Link>
            <Link to="/experiencia">Events</Link>
            <Link to="/cars">Veículos</Link>
          </div>

          {/* CENTRO */}
          <div className="nav-center">
            <div className="logo">
              LEGACY<span className="g-letter">D</span>RIVE
            </div>

            <div className="tagline">
              CONDUZINDO A EXCELÊNCIA
            </div>
          </div>

          {/* DIREITA */}
          <div className="nav-right">
            <Link to="/eventos">Eventos</Link>
            <Link to="/universe">Universe AG</Link>
            <Link to="/cadastro">Contato</Link>

            {/* 🔥 BOTÃO PERFIL BONITO */}
            <button className="profile-btn" onClick={handleProfileClick}>
              <CircleUserRound size={28} strokeWidth={1.5} />
            </button>
          </div>

        </div>
      </nav>

      {/* 🔥 MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowModal(false)}
            >
              <X />
            </button>

            <h2>Meu Perfil</h2>

            {user && (
              <div className="profile-info">
                <p><strong>Nome:</strong> {user.nome}</p>
                <p><strong>Email:</strong> {user.email}</p>

                {/* 🔥 ID FUNCIONANDO */}
                <p>
                  <strong>ID:</strong>{" "}
                  {user?.id || user?._id || "Não disponível"}
                </p>

                <button onClick={handleLogout} className="logout-btn">
                  Sair
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;