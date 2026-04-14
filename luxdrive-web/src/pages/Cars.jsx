import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Gauge, Calendar, Heart, MapPin, Search, ArrowRight } from 'lucide-react';
import { carros, faixasPreco } from "../../../../Backend/src/data/cars";
import Filters from "../components/Filters";
import Filters2 from "../components/Filters2";
import './Cars.css';

const Cars = () => {
  const navigate = useNavigate();
  const [favoritos, setFavoritos] = useState([]);
  const [filtros, setFiltros] = useState({
    marca: "Todas",
    preco: "Todos",
    ano: "Todos",
    blindado: false
  });

  const [tipoFiltro, setTipoFiltro] = useState('horizontal');

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavoritos(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({ ...prev, [campo]: valor }));
  };

  const limparFiltros = () => {
    setFiltros({ marca: "Todas", preco: "Todos", ano: "Todos", blindado: false });
  };

  const carrosFiltrados = useMemo(() => {
    return carros.filter(carro => {
      if (filtros.marca !== "Todas" && carro.marca !== filtros.marca) return false;
      if (filtros.preco !== "Todos") {
        const faixa = faixasPreco.find(f => f.label === filtros.preco);
        if (faixa && (carro.preco < faixa.min || carro.preco > faixa.max)) return false;
      }
      if (filtros.ano !== "Todos" && carro.ano.toString() !== filtros.ano) return false;
      if (filtros.blindado && !carro.blindado) return false;
      return true;
    });
  }, [filtros]);

  const formatarPreco = (preco) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(preco);
  };

  return (
    <div className="showroom-container">
      <section className="showroom-hero">
        <div className="hero-content">
          <h1>Veículos de Luxo</h1>
          <p>Descubra nossa coleção exclusiva de veículos premium</p>
        </div>
      </section>

      <main className={`showroom-main ${tipoFiltro === 'lateral' ? 'with-sidebar' : ''}`}>
        {tipoFiltro === 'lateral' && (
          <aside className="sidebar-filters">
            <Filters2 
              filtros={filtros} 
              onFiltroChange={handleFiltroChange} 
              onLimparFiltros={limparFiltros} 
              totalCarros={carrosFiltrados.length} 
            />
          </aside>
        )}

        <div className="showroom-content">
          {tipoFiltro === 'horizontal' && (
            <Filters 
              filtros={filtros} 
              onFiltroChange={handleFiltroChange} 
              onLimparFiltros={limparFiltros} 
              totalCarros={carrosFiltrados.length} 
            />
          )}

          <div className="cars-grid">
            {carrosFiltrados.map(carro => (
              <div key={carro.id} className="car-card" onClick={() => navigate(`/car/${carro.id}`)}>
                {/* ÁREA DA IMAGEM */}
                <div className="car-image-container">
                  <img src={carro.imagem} alt={carro.modelo} className="car-img-main" />
                  
                  {/* OVERLAY DE HOVER */}
                  <div className="car-overlay">
                    <button className="view-button">
                      Ver detalhes <ArrowRight size={18} />
                    </button>
                  </div>

                  {/* FAVORITO FUNCIONAL */}
                  <button 
                    className={`favorite-btn ${favoritos.includes(carro.id) ? 'active' : ''}`}
                    onClick={(e) => toggleFavorite(e, carro.id)}
                  >
                    <Heart 
                      size={20} 
                      fill={favoritos.includes(carro.id) ? "#ff4b4b" : "transparent"} 
                    />
                  </button>

                  {/* BADGE BLINDADO */}
                  {carro.blindado && <div className="blindado-tag">BLINDADO</div>}

                  {/* INFO RODAPÉ DA IMAGEM */}
                  <div className="image-footer-info">
                    <span>1/12</span>
                    <span>360°</span>
                  </div>
                </div>

                {/* CONTEÚDO DO CARD */}
                <div className="car-details-content">
                  <div className="car-info-top">
                    <h3 className="car-full-name">{carro.marca} {carro.modelo}</h3>
                    <p className="car-engine-info">{carro.versao || "Configuração Premium"}</p>
                  </div>

                  <div className="car-info-bottom">
                    <div className="car-stats-row">
                      <div className="stat-item">
                        <Calendar size={14} /> {carro.ano}/{carro.ano}
                      </div>
                      <div className="stat-item">
                        <Gauge size={14} /> {carro.quilometragem || "0"} km
                      </div>
                    </div>

                    <div className="car-location-info">
                      <MapPin size={14} /> {carro.cidade || "Brasil"}
                    </div>

                    <div className="car-price-value">
                      {formatarPreco(carro.preco)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cars;