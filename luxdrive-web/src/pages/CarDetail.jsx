import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Heart, Share2, Phone, MessageCircle, 
  Check, Shield, Gauge, Fuel, Settings, Calendar,
  MapPin, User, Mail, X, ChevronLeft, ChevronRight,
  Info, AlertCircle, Zap, ArrowUpRight, Clock
} from 'lucide-react';
import { carros } from "../../../../Backend/src/data/cars";
import './CarDetail.css';

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [carro, setCarro] = useState(null);
  const [imagemAtual, setImagemAtual] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [mostrarContato, setMostrarContato] = useState(false);
  const [mostrarGaleria, setMostrarGaleria] = useState(false);
  const [formContato, setFormContato] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  });
  const [enviado, setEnviado] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [hoveredCard, setHoveredCard] = useState(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const foundCar = carros.find(c => c.id === parseInt(id));
    if (foundCar) {
      const carroComGaleria = {
        ...foundCar,
        imagens: foundCar.imagens || [
          foundCar.imagem,
          foundCar.imagem.replace('1', '2'),
          foundCar.imagem.replace('1', '3'),
          foundCar.imagem.replace('1', '4'),
          foundCar.imagem.replace('1', '5'),
          foundCar.imagem.replace('1', '6')
        ].filter(img => img !== foundCar.imagem)
      };
      setCarro(carroComGaleria);
    } else {
      navigate('/cars');
    }
  }, [id, navigate]);

  const handleSubmitContato = (e) => {
    e.preventDefault();

    if (!formContato.email.endsWith("@gmail.com")) {
      alert("Use um e-mail Gmail válido!");
      return;
    }

    if (formContato.telefone.length < 14) {
      alert("Telefone incompleto!");
      return;
    }

    setTimeout(() => {
      setEnviado(true);
      setTimeout(() => {
        setMostrarContato(false);
        setEnviado(false);
        setFormContato({ nome: '', email: '', telefone: '', mensagem: '' });
      }, 2500);
    }, 1200);
  };

  const handleInputChange = (e) => {
    let { name, value } = e.target;

    if (name === "telefone") {
      value = value.replace(/\D/g, "");
      if (value.length > 11) return;
      value = value
        .replace(/^(\d{2})(\d)/g, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
    }

    setFormContato(prev => ({ ...prev, [name]: value }));
  };

  const nextImage = () => {
    setImagemAtual((prev) => (prev + 1) % carro.imagens.length);
  };

  const prevImage = () => {
    setImagemAtual((prev) => (prev - 1 + carro.imagens.length) % carro.imagens.length);
  };

  // Dados dos carros sugeridos (baseados nas imagens fornecidas)
  const suggestedCars = [
    {
      id: 1,
      title: "CHEVROLET TIGRA 1.6 MPFI 16...",
      price: 59980,
      year: "1998",
      transmission: "Mecânico",
      fuel: "Gasolina",
      km: "53.000 km",
      location: "São Paulo, SP",
      image: "https://images.unsplash.com/photo-1533473359331-58c2a3c2aa81?w=400",
      badge: "Destaque"
    },
    {
      id: 2,
      title: "CHEVROLET MONZA 2.0 EFI S...",
      price: 19980,
      year: "1989",
      transmission: "Mecânico",
      fuel: "Gasolina",
      km: "93.000 km",
      location: "São Paulo, SP",
      image: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=400",
      badge: "Oportunidade"
    },
    {
      id: 3,
      title: "BMW 220i 2.0 M SPORT GRAN ...",
      price: 294990,
      year: "2026",
      transmission: "Automático",
      fuel: "Gasolina",
      km: "1.000 km",
      location: "São Paulo, SP",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400",
      badge: "Novo"
    },
    {
      id: 4,
      title: "MERCEDES-BENZ GLC 300 2.0 ...",
      price: 519800,
      year: "2025",
      transmission: "Automático",
      fuel: "Híbrido",
      km: "5.000 km",
      location: "São Paulo, SP",
      image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400",
      badge: "Premium"
    },
    {
      id: 5,
      title: "MERCEDES-BENZ C 230 2.5 AV...",
      price: 55500,
      year: "2006",
      transmission: "Automático",
      fuel: "Gasolina",
      km: "108.700 km",
      location: "São Paulo, SP",
      image: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=400",
      badge: "Revisado"
    },
    {
      id: 6,
      title: "Audi Q5 2.0 S LINE BLACK",
      price: 269900,
      year: "2022",
      transmission: "Automático",
      fuel: "Gasolina",
      km: "70.466 km",
      location: "Brasília, DF",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400",
      badge: "Premium"
    },
    {
      id: 7,
      title: "Audi Q5 2.0 PRESTIGE",
      price: 149900,
      year: "2021",
      transmission: "Automático",
      fuel: "Gasolina",
      km: "81.000 km",
      location: "Brasília, DF",
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400",
      badge: "Econômico"
    },
    {
      id: 8,
      title: "Audi Q5 3.0 V6 AMBITION",
      price: 89900,
      year: "2014",
      transmission: "Automático",
      fuel: "Gasolina",
      km: "90.159 km",
      location: "Brasília, DF",
      image: "https://images.unsplash.com/photo-1616422285623-13ff016219c3?w=400",
      badge: "Potente"
    },
    {
      id: 9,
      title: "Audi Q5 2.0 PRESTIGE S LINE",
      price: 159990,
      year: "2019",
      transmission: "Automático",
      fuel: "Gasolina",
      km: "55.727 km",
      location: "Brasília, DF",
      image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400",
      badge: "Baixa KM"
    },
    {
      id: 10,
      title: "Audi Q5 2.0 AMBIENTE",
      price: 139990,
      year: "2018",
      transmission: "Automático",
      fuel: "Gasolina",
      km: "98.805 km",
      location: "Brasília, DF",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400",
      badge: "Acessível"
    }
  ];

  // Filtrar para não mostrar o carro atual
  const filteredCars = suggestedCars.filter(car => car.id !== carro?.id);

  const scrollCarousel = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (!carro) return (
    <div className="loading-container">
      <div className="spinner" />
      <p>Carregando experiência...</p>
    </div>
  );

  const formatarPreco = (preco) => new Intl.NumberFormat('pt-BR', {
    style: 'currency', currency: 'BRL', minimumFractionDigits: 0
  }).format(preco);

  const specs = [
    { icon: Calendar, label: 'Ano', value: carro.ano },
    { icon: Gauge, label: 'Quilometragem', value: carro.km },
    { icon: Fuel, label: 'Combustível', value: carro.combustivel || 'Gasolina' },
    { icon: Settings, label: 'Câmbio', value: carro.cambio || 'Automático' },
    { icon: Zap, label: 'Potência', value: carro.potencia || '640 cv' },
    { icon: Clock, label: '0-100 km/h', value: carro.aceleracao || '3.1s' },
  ];

  return (
    <div className="car-detail-avantgarde">
      
      {/* ESPAÇO PARA A NAVBAR GLOBAL - GARANTIDO */}
      <div style={{ height: '80px', backgroundColor: 'transparent' }} />
      
      {/* CONTEÚDO PRINCIPAL */}
      <main className="main-content">
        
        {/* NAVEGAÇÃO SUPERIOR - VERSÃO GARANTIDA COM INLINE STYLES */}
        <div style={{
          width: '100%',
          marginBottom: '2rem',
          paddingBottom: '1.5rem',
          borderBottom: '2px solid #F0EDE5',
          position: 'relative',
          zIndex: 10
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            maxWidth: '100%'
          }}>
            <Link 
              to="/cars" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: '#4A4A4A',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.05em',
                transition: 'all 0.3s ease',
                background: 'transparent',
                padding: '0.5rem 0',
                border: 'none',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#D4AF37';
                e.currentTarget.style.transform = 'translateX(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#4A4A4A';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              onClick={() => window.scrollTo(0, 0)}
            >
              <ArrowLeft size={18} strokeWidth={1.5} />
              <span>Voltar ao catálogo</span>
            </Link>
            
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button 
                style={{
                  width: '44px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#FFFFFF',
                  border: '1px solid rgba(212, 175, 55, 0.25)',
                  borderRadius: '0',
                  color: isFavorite ? '#D4AF37' : '#4A4A4A',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#D4AF37';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(212, 175, 55, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.25)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onClick={() => setIsFavorite(!isFavorite)}
                aria-label={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              >
                <Heart size={18} strokeWidth={1.5} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
              <button 
                style={{
                  width: '44px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#FFFFFF',
                  border: '1px solid rgba(212, 175, 55, 0.25)',
                  borderRadius: '0',
                  color: '#4A4A4A',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#D4AF37';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.color = '#D4AF37';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(212, 175, 55, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.25)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.color = '#4A4A4A';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `${carro?.marca} ${carro?.modelo}`,
                      text: `Confira este ${carro?.marca} ${carro?.modelo}`,
                      url: window.location.href,
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copiado!');
                  }
                }}
                aria-label="Compartilhar veículo"
              >
                <Share2 size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* LAYOUT EM GRID */}
        <div className="content-grid">
          
          {/* COLUNA ESQUERDA */}
          <div className="content-left">
            
            {/* GALERIA PREMIUM */}
            <section className="gallery-avantgarde">
              <div className="main-image-wrapper">
                <motion.img
                  key={imagemAtual}
                  src={carro.imagens[imagemAtual]}
                  alt={`${carro.marca} ${carro.modelo}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => setMostrarGaleria(true)}
                />
                
                <button className="nav-arrow prev" onClick={prevImage}>
                  <ChevronLeft size={28} strokeWidth={1} />
                </button>
                <button className="nav-arrow next" onClick={nextImage}>
                  <ChevronRight size={28} strokeWidth={1} />
                </button>
                
                <div className="image-index">
                  <span>{String(imagemAtual + 1).padStart(2, '0')}</span>
                  <span className="separator">/</span>
                  <span>{String(carro.imagens.length).padStart(2, '0')}</span>
                </div>
              </div>

              {/* THUMBNAILS MINIMALISTAS */}
              <div className="thumbnails-avantgarde">
                {carro.imagens.map((img, idx) => (
                  <button
                    key={idx}
                    className={`thumb-square ${idx === imagemAtual ? 'active' : ''}`}
                    onClick={() => setImagemAtual(idx)}
                  >
                    <img src={img} alt={`${idx + 1}`} loading="lazy" />
                    {idx === imagemAtual && <div className="thumb-indicator" />}
                  </button>
                ))}
              </div>
            </section>

            {/* INFORMAÇÕES DO VEÍCULO */}
            <section className="vehicle-details">
              <div className="vehicle-title">
                <h1>{carro.marca}</h1>
                <h2>{carro.modelo}</h2>
                <p className="version">{carro.versao || '4.0 V8 E-Hybrid Turbo S PDK'}</p>
              </div>

              {/* TABS ELEGANTES */}
              <div className="tabs-avantgarde">
                <button 
                  className={activeTab === 'overview' ? 'active' : ''}
                  onClick={() => setActiveTab('overview')}
                >
                  Visão Geral
                </button>
                <button 
                  className={activeTab === 'specs' ? 'active' : ''}
                  onClick={() => setActiveTab('specs')}
                >
                  Especificações Técnicas
                </button>
                <button 
                  className={activeTab === 'features' ? 'active' : ''}
                  onClick={() => setActiveTab('features')}
                >
                  Itens de Série
                </button>
              </div>

              <div className="tab-panel">
                {activeTab === 'overview' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="specs-grid-avantgarde"
                  >
                    {specs.map((spec, i) => (
                      <div key={i} className="spec-box">
                        <spec.icon size={20} strokeWidth={1.5} />
                        <div className="spec-content">
                          <span className="spec-label">{spec.label}</span>
                          <span className="spec-value">{spec.value}</span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
                
                {activeTab === 'specs' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="detailed-specs-avantgarde"
                  >
                    {[
                      { label: 'Motor', value: carro.motor || '4.0 V8 Biturbo + Elétrico' },
                      { label: 'Potência combinada', value: '700 cv' },
                      { label: 'Torque', value: '87.7 kgfm' },
                      { label: 'Tração', value: 'Integral (AWD)' },
                      { label: 'Câmbio', value: 'PDK de 8 marchas' },
                      { label: 'Portas', value: '4' },
                      { label: 'Lugares', value: '4' },
                      { label: 'Peso', value: '2.295 kg' }
                    ].map((item, i) => (
                      <div key={i} className="spec-row-avantgarde">
                        <span>{item.label}</span>
                        <div className="spec-line" />
                        <strong>{item.value}</strong>
                      </div>
                    ))}
                  </motion.div>
                )}
                
                {activeTab === 'features' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="features-grid"
                  >
                    {[
                      'Teto solar panorâmico', 'Bancos em couro Nappa', 'Sistema de som Burmester',
                      'Head-up Display', 'ParkAssist com câmera 360°', 'Assistente de condução',
                      'Suspensão pneumática', 'Freios carbono-cerâmicos', 'Modo Sport Chrono',
                      'Iluminação ambiente', 'Carregador sem fio', 'Apple CarPlay/Android Auto'
                    ].map((feature, i) => (
                      <div key={i} className="feature-item">
                        <div className="feature-dot" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* SELOS */}
              <div className="badges-avantgarde">
                <div className="badge-item">
                  <Shield size={16} strokeWidth={1.5} />
                  <span>Verificado</span>
                </div>
                <div className="badge-item gold">
                  <Check size={16} strokeWidth={1.5} />
                  <span>Garantia Premium</span>
                </div>
                <div className="badge-item">
                  <MapPin size={16} strokeWidth={1.5} />
                  <span>Belo Horizonte, MG </span>
                </div>
              </div>
            </section>
          </div>

          {/* COLUNA DIREITA - SIDEBAR */}
          <aside className="content-right">
            <div className="sidebar-avantgarde">
              
              <div className="price-section">
                <span className="price-label">Valor</span>
                <h3 className="price-value">{formatarPreco(carro.preco)}</h3>
                <p className="price-subtitle">Impostos inclusos • IPVA 2025 pago</p>
              </div>

              <div className="divider" />

              <div className="seller-section">
                <div className="seller-header">
                  <div className="seller-avatar">
                    <span>L</span>
                  </div>
                  <div className="seller-info">
                    <strong>LegacyDrive</strong>
                    <span>Concessionária Premium</span>
                  </div>
                </div>
                
                <div className="seller-contact">
                  <div className="contact-row">
                    <Phone size={14} strokeWidth={1.5} />
                    <span>(31) 99919-9290</span>
                  </div>
                  <div className="contact-row">
                    <MapPin size={14} strokeWidth={1.5} />
                    <span> Av. Raja Gabáglia, 4343 - Santa Lúcia, Belo Horizonte - MG, 30350-577</span>
                  </div>
                </div>
              </div>

              <div className="divider" />

              <div className="actions-avantgarde">
                <button 
                  className="btn-gold"
                  onClick={() => setMostrarContato(true)}
                >
                  <span>Solicitar Proposta</span>
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </button>
                
                <button className="btn-outline">
                  <Phone size={18} strokeWidth={1.5} />
                  <span>Ligar Agora</span>
                </button>
                
                <button className="btn-outline">
                  <MessageCircle size={18} strokeWidth={1.5} />
                  <span>WhatsApp</span>
                </button>
              </div>

              <div className="security-note">
                <Info size={14} strokeWidth={1.5} />
                <p>Transação segura verificada pela Legacy. Nunca envie dinheiro antecipadamente.</p>
              </div>

            </div>
          </aside>
        </div>

        {/* CARROSSEL DE SUGESTÕES - ABAIXO DO ANÚNCIO */}
        <div className="car-suggestions-container">
          <div className="suggestions-header">
            <div className="header-content">
              <div className="header-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div className="header-text">
                <h3>Você também pode gostar</h3>
                <p>Veículos selecionados especialmente para você</p>
              </div>
            </div>
            <div className="scroll-buttons">
              <button onClick={() => scrollCarousel('left')} className="scroll-btn">
                <ChevronLeft size={20} />
              </button>
              <button onClick={() => scrollCarousel('right')} className="scroll-btn">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="suggestions-carousel" ref={scrollContainerRef}>
            {filteredCars.map((car, index) => (
              <div 
                key={car.id}
                className={`suggestion-card ${hoveredCard === car.id ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredCard(car.id)}
                onMouseLeave={() => setHoveredCard(null)}
                onClick={() => {
                  navigate(`/car/${car.id}`);
                  window.scrollTo(0, 0);
                }}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="card-image-container">
                  <img src={car.image} alt={car.title} loading="lazy" />
                  {car.badge && <span className="card-badge">{car.badge}</span>}
                  <div className="card-actions">
                    <button className="card-action-btn" onClick={(e) => e.stopPropagation()}>
                      <Heart size={16} />
                    </button>
                    <button className="card-action-btn" onClick={(e) => e.stopPropagation()}>
                      <Share2 size={16} />
                    </button>
                  </div>
                </div>
                
                <div className="card-content">
                  <h4 className="card-title">{car.title}</h4>
                  <div className="card-price">{formatPrice(car.price)}</div>
                  
                  <div className="card-specs">
                    <div className="spec-item">
                      <span className="spec-label">{car.year}</span>
                      <span className="spec-separator">•</span>
                      <span className="spec-label">{car.transmission}</span>
                      <span className="spec-separator">•</span>
                      <span className="spec-label">{car.fuel}</span>
                    </div>
                    <div className="spec-item km">{car.km}</div>
                  </div>
                  
                  <div className="card-location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span>{car.location}</span>
                  </div>
                </div>
                
                <div className="card-footer">
                  <button className="details-btn" onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/car/${car.id}`);
                    window.scrollTo(0, 0);
                  }}>
                    Ver detalhes
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* MODAL DE CONTATO - QUADRADO E GRANDE */}
      <AnimatePresence>
        {mostrarContato && (
          <motion.div 
            className="modal-avantgarde"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMostrarContato(false)}
          >
            <motion.div 
              className="modal-content-square"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              onClick={e => e.stopPropagation()}
            >
              {!enviado ? (
                <>
                  <div className="modal-header-square">
                    <div className="modal-title">
                      <h3>Solicitar Proposta</h3>
                      <p>Preencha seus dados e receba uma proposta exclusiva para este veículo</p>
                    </div>
                    <button 
                      className="close-btn-square"
                      onClick={() => setMostrarContato(false)}
                    >
                      <X size={24} strokeWidth={1} />
                    </button>
                  </div>

                  <div className="modal-body">
                    <div className="vehicle-summary-modal">
                      <img src={carro.imagens[0]} alt={carro.modelo} />
                      <div className="vehicle-summary-info">
                        <h4>{carro.marca} {carro.modelo}</h4>
                        <p>{carro.versao || '4.0 V8 E-Hybrid'}</p>
                        <span className="summary-price">{formatarPreco(carro.preco)}</span>
                      </div>
                    </div>

                    <form onSubmit={handleSubmitContato} className="form-avantgarde">
                      <div className="form-row">
                        <div className="form-group-avantgarde">
                          <label htmlFor="nome">Nome completo</label>
                          <input
                            type="text"
                            id="nome"
                            name="nome"
                            value={formContato.nome}
                            onChange={handleInputChange}
                            placeholder="Seu nome"
                            required
                          />
                        </div>

                        <div className="form-group-avantgarde">
                          <label htmlFor="email">E-mail</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formContato.email}
                            onChange={handleInputChange}
                            placeholder="seu@gmail.com"
                            pattern="^[a-zA-Z0-9._%+-]+@gmail\.com$"
                            title="Digite um e-mail válido do Gmail (ex: seu@gmail.com)"
                            required
                          />
                        </div>
                      </div>

                      <div className="form-row">
                        <div className="form-group-avantgarde">
                          <label htmlFor="telefone">Telefone / WhatsApp</label>
                          <input
                            type="tel"
                            id="telefone"
                            name="telefone"
                            value={formContato.telefone}
                            onChange={handleInputChange}
                            placeholder="(31) 99999-9999"
                            required
                          />
                        </div>

                        <div className="form-group-avantgarde">
                          <label htmlFor="cidade">Cidade</label>
                          <input
                            type="text"
                            id="cidade"
                            name="cidade"
                            placeholder="Minas Gerais, MG"
                          />
                        </div>
                      </div>

                      <div className="form-group-avantgarde full">
                        <label htmlFor="mensagem">Mensagem (opcional)</label>
                        <textarea
                          id="mensagem"
                          name="mensagem"
                          value={formContato.mensagem}
                          onChange={handleInputChange}
                          placeholder="Gostaria de agendar uma visita para ver o veículo..."
                          rows={4}
                        />
                      </div>

                      <div className="form-footer">
                        <label className="checkbox-avantgarde">
                          <input type="checkbox" required />
                          <span>Concordo em receber comunicações da LegacyDrive</span>
                        </label>

                        <button type="submit" className="submit-btn-gold">
                          <span>Enviar Solicitação</span>
                          <ArrowUpRight size={18} strokeWidth={1.5} />
                        </button>
                      </div>
                    </form>
                  </div>
                </>
              ) : (
                <motion.div 
                  className="success-content"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="success-icon-gold">
                    <Check size={40} strokeWidth={1.5} />
                  </div>
                  <h3>Proposta Solicitada</h3>
                  <p>Nossos especialistas entrarão em contato em até 24 horas.</p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GALERIA FULLSCREEN */}
      <AnimatePresence>
        {mostrarGaleria && (
          <motion.div 
            className="gallery-modal-avantgarde"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMostrarGaleria(false)}
          >
            <button className="gallery-close" onClick={() => setMostrarGaleria(false)}>
              <X size={32} strokeWidth={1} />
            </button>
            
            <motion.img
              src={carro.imagens[imagemAtual]}
              alt={`${carro.marca} ${carro.modelo}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={e => e.stopPropagation()}
            />
            
            <div className="gallery-nav">
              <button onClick={prevImage}><ChevronLeft size={32} strokeWidth={1} /></button>
              <span>{String(imagemAtual + 1).padStart(2, '0')} / {String(carro.imagens.length).padStart(2, '0')}</span>
              <button onClick={nextImage}><ChevronRight size={32} strokeWidth={1} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default CarDetail;