import React from 'react';
import './Card.css';

// Componente Card que demuestra diferentes tipos de props:
// - Props con valores (title, subtitle, imageUrl)
// - Props con funciones (onClick, onDelete)
// - Props children (contenido personalizable)
const Card = ({ 
  title, 
  subtitle, 
  imageUrl, 
  onClick, 
  onDelete, 
  children,
  className = "",
  showActions = true 
}) => {
  // Función interna que maneja el click en la tarjeta
  const handleCardClick = () => {
    if (onClick) {
      onClick(title); // Pasamos el título como parámetro
    }
  };

  // Función interna que maneja el botón de eliminar
  const handleDelete = (e) => {
    e.stopPropagation(); // Evita que se ejecute el onClick de la tarjeta
    if (onDelete) {
      onDelete(title); // Pasamos el título como parámetro
    }
  };

  return (
    <div 
      className={`card ${onClick ? 'clickable' : ''} ${className}`}
      onClick={handleCardClick}
    >
      {/* Imagen de la tarjeta */}
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={title}
          className="card-image"
        />
      )}

      {/* Contenido principal */}
      <div className="card-content">
        <h3 className="card-title">
          {title}
        </h3>
        {subtitle && (
          <p className="card-subtitle">
            {subtitle}
          </p>
        )}
        
        {/* Children - contenido personalizable */}
        {children && (
          <div className="card-children">
            {children}
          </div>
        )}
      </div>

      {/* Botones de acción */}
      {showActions && (
        <div className="card-actions">
          {onClick && (
            <button 
              onClick={handleCardClick}
              className="card-button card-button-primary"
            >
              Ver Detalles
            </button>
          )}
          
          {onDelete && (
            <button 
              onClick={handleDelete}
              className="card-button card-button-danger"
            >
              Eliminar
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Card;
