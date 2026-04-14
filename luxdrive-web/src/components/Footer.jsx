import { useState, useEffect } from 'react';
import { Instagram, Facebook, Youtube, ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';
import './Footer.css'; 

function Footer() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    };

    const footer = document.querySelector('.avant-footer');
    if (footer) {
      footer.addEventListener('mousemove', handleMouseMove);
      return () => footer.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: '#', followers: '245K' },
    { name: 'Facebook', icon: Facebook, href: '#', followers: '128K' },
    { name: 'YouTube', icon: Youtube, href: '#', followers: '89K' }
  ];

  const quickLinks = [
    { label: 'Coleções', href: '#collections' },
    { label: 'Sobre Nós', href: '#about' },
    { label: 'Showroom', href: '#showroom' },
    { label: 'Contato', href: '#contact' }
  ];

  return (
    <footer className="avant-footer">
      {/* Efeito de spotlight */}
      <div 
        className="spotlight"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.06), transparent 40%)`
        }}
      />

      <div className="footer-container">
        {/* Seção Principal */}
        <div className="footer-main">
          {/* Brand Column */}
          <div className="footer-brand-section">
            <div className="brand-wrapper">
              <h2 className="brand-title">
                <span className="brand-legacy">LEGACY</span>
                <span className="brand-drive">DRIVE</span>
              </h2>
              <div className="brand-tagline">Excelência Automotiva Desde 1986</div>
            </div>
            
            <p className="brand-description">
              Curadoria exclusiva dos veículos mais emblemáticos da história automotiva. 
              Cada carro conta uma história de legado, performance e arte.
            </p>

            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={16} />
                <span> Praça Getúlio Vargas, 168  — Minas Gerais, MG</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>legacydrive@gmail.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+55 31 3888-9000</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links-section">
            <h3 className="section-title">Navegação</h3>
            <nav className="quick-links">
              {quickLinks.map((link, index) => (
                <a 
                  key={index} 
                  href={link.href}
                  className="quick-link"
                  onMouseEnter={() => setHoveredLink(index)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <span className="link-number">0{index + 1}</span>
                  <span className="link-text">{link.label}</span>
                  <ArrowUpRight 
                    size={16} 
                    className={`link-arrow ${hoveredLink === index ? 'visible' : ''}`}
                  />
                </a>
              ))}
            </nav>
          </div>

          {/* Social Section */}
          <div className="footer-social-section">
            <h3 className="section-title">Conecte-se</h3>
            <div className="social-grid">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  className="social-card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="social-icon-wrapper">
                    <social.icon size={24} strokeWidth={1.5} />
                  </div>
                  <div className="social-info">
                    <span className="social-name">{social.name}</span>
                    <span className="social-followers">{social.followers} seguidores</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider">
          <div className="divider-line" />
          <div className="divider-icon">◆</div>
          <div className="divider-line" />
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="legal-links">
            <a href="#privacy">Política de Privacidade</a>
            <span className="separator">•</span>
            <a href="#terms">Termos de Uso</a>
            <span className="separator">•</span>
            <a href="#cookies">Cookies</a>
          </div>

          <p className="copyright">
            <span className="copyright-year">© 2026</span>
            <span className="copyright-brand">Legacy Drive</span>
            <span className="copyright-rights">Todos os direitos reservados</span>
          </p>

          <div className="back-to-top">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span>Voltar ao Topo</span>
              <div className="arrow-circle">
                <ArrowUpRight size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="bg-grid" />
      <div className="bg-gradient" />
    </footer>
  );
}

export default Footer;