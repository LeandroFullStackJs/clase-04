import React from 'react';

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
      className={`card ${className}`}
      onClick={handleCardClick}
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        margin: '16px',
        maxWidth: '300px',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.target.style.transform = 'translateY(-4px)';
          e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        }
      }}
    >
      {/* Imagen de la tarjeta */}
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={title}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '4px',
            marginBottom: '12px'
          }}
        />
      )}

      {/* Contenido principal */}
      <div className="card-content">
        <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>
          {title}
        </h3>
        {subtitle && (
          <p style={{ margin: '0 0 12px 0', color: '#666', fontSize: '14px' }}>
            {subtitle}
          </p>
        )}
        
        {/* Children - contenido personalizable */}
        {children && (
          <div className="card-children" style={{ marginBottom: '12px' }}>
            {children}
          </div>
        )}
      </div>

      {/* Botones de acción */}
      {showActions && (
        <div className="card-actions" style={{ display: 'flex', gap: '8px' }}>
          {onClick && (
            <button 
              onClick={handleCardClick}
              style={{
                padding: '8px 16px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                flex: 1
              }}
            >
              Ver Detalles
            </button>
          )}
          
          {onDelete && (
            <button 
              onClick={handleDelete}
              style={{
                padding: '8px 16px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                flex: 1
              }}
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
