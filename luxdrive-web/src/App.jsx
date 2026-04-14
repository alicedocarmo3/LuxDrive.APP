import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import CarDetail from "./pages/CarDetail";
import About from "./pages/About";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Eventos from "./pages/Eventos";
import Compra from "./pages/Compra";
import Legacy from "./pages/Legacy";
import Perfil from "./pages/Perfil";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/car/:id" element={<CarDetail />} /> {/* Detalhes do carro */}

        <Route path="/legacy" element={<Legacy />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Eventos />} />

        <Route path="/login" element={<Login />} />
        <Route path="/Cadastro" element={<Cadastro />} />
        <Route path="/Perfil" element={<Perfil />} />

        <Route path="/compra" element={<Compra />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;