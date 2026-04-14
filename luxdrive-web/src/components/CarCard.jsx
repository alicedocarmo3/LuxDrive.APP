import { useState } from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export default function CarCard({ car, formatPreco }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div 
      className="car-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="car-image-wrapper">
        {!imageLoaded && <div className="image-skeleton" />}
        
        <motion.img 
          src={car.imagem} 
          alt={`${car.marca} ${car.modelo}`}
          className={`car-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
        />
        
        <motion.div 
          className="car-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button 
            className="car-view-btn"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            Ver veículo
          </motion.button>
        </motion.div>

        {car.blindado && (
          <motion.div 
            className="car-badge"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Shield size={12} />
            Blindado
          </motion.div>
        )}
      </div>

      <div className="car-info">
        <motion.span 
          className="car-brand"
          animate={{ x: isHovered ? 5 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {car.marca}
        </motion.span>
        
        <h3 className="car-model">{car.modelo}</h3>
        
        <div className="car-meta">
          <span className="car-year">{car.ano}</span>
          <span className="car-divider">•</span>
          <span className="car-km">{car.km.toLocaleString()} km</span>
        </div>

        <motion.div 
          className="car-price-wrapper"
          animate={{ y: isHovered ? -2 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="car-price">{formatPreco(car.preco)}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}