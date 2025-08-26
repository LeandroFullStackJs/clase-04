import React, { useState } from 'react';
import Card from './Card';

const App = () => {
  // Estado para manejar las tarjetas
  const [cards, setCards] = useState([
    {
      id: 1,
      title: 'Tarjeta de Ejemplo 1',
      subtitle: 'Esta es una descripción de la primera tarjeta',
      imageUrl: 'https://picsum.photos/300/200?random=1'
    },
    {
      id: 2,
      title: 'Tarjeta de Ejemplo 2',
      subtitle: 'Esta es una descripción de la segunda tarjeta',
      imageUrl: 'https://picsum.photos/300/200?random=2'
    },
    {
      id: 3,
      title: 'Tarjeta de Ejemplo 3',
      subtitle: 'Esta es una descripción de la tercera tarjeta',
      imageUrl: 'https://picsum.photos/300/200?random=3'
    }
  ]);

  // Props con funciones - función para manejar el click en una tarjeta
  const handleCardClick = (title) => {
    alert(`¡Hiciste clic en: ${title}!`);
    console.log('Tarjeta clickeada:', title);
  };

  // Props con funciones - función para eliminar una tarjeta
  const handleDeleteCard = (title) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar "${title}"?`)) {
      setCards(prevCards => prevCards.filter(card => card.title !== title));
      console.log('Tarjeta eliminada:', title);
    }
  };

  // Props con funciones - función para agregar una nueva tarjeta
  const handleAddCard = () => {
    const newCard = {
      id: Date.now(),
      title: `Nueva Tarjeta ${cards.length + 1}`,
      subtitle: 'Esta es una tarjeta agregada dinámicamente',
      imageUrl: `https://picsum.photos/300/200?random=${Date.now()}`
    };
    setCards(prevCards => [...prevCards, newCard]);
  };

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh'
    }}>
      <header style={{ 
        textAlign: 'center', 
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#333', margin: '0 0 10px 0' }}>
          Demo de Componente React Card
        </h1>
        <p style={{ color: '#666', margin: '0 0 20px 0' }}>
          Demostración de props con valores, funciones y children
        </p>
        
        {/* Botón para agregar nueva tarjeta */}
        <button 
          onClick={handleAddCard}
          style={{
            padding: '12px 24px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          ➕ Agregar Nueva Tarjeta
        </button>
      </header>

      <main>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* Ejemplo 1: Card con todas las props */}
          <Card
            title={cards[0]?.title}
            subtitle={cards[0]?.subtitle}
            imageUrl={cards[0]?.imageUrl}
            onClick={handleCardClick}
            onDelete={handleDeleteCard}
            className="featured-card"
          >
            {/* Props children - contenido personalizable */}
            <div style={{ 
              padding: '12px', 
              backgroundColor: '#e3f2fd', 
              borderRadius: '4px',
              border: '1px solid #2196f3'
            }}>
              <strong>Contenido personalizado:</strong> Este es un ejemplo de cómo usar 
              la prop <code>children</code> para agregar contenido personalizado dentro de la tarjeta.
            </div>
          </Card>

          {/* Ejemplo 2: Card con solo algunas props */}
          <Card
            title={cards[1]?.title}
            subtitle={cards[1]?.subtitle}
            imageUrl={cards[1]?.imageUrl}
            onClick={handleCardClick}
            showActions={false}
          >
            {/* Props children - contenido diferente */}
            <div style={{ 
              padding: '12px', 
              backgroundColor: '#f3e5f5', 
              borderRadius: '4px',
              border: '1px solid #9c27b0'
            }}>
              <strong>Sin botones de acción:</strong> Esta tarjeta no muestra botones 
              porque <code>showActions={false}</code>.
            </div>
          </Card>

          {/* Ejemplo 3: Card con función personalizada */}
          <Card
            title={cards[2]?.title}
            subtitle={cards[2]?.subtitle}
            imageUrl={cards[2]?.imageUrl}
            onClick={(title) => {
              // Función inline personalizada
              alert(`¡Función personalizada ejecutada para: ${title}!`);
              console.log('Función personalizada ejecutada');
            }}
            onDelete={handleDeleteCard}
          >
            {/* Props children - contenido con estilos personalizados */}
            <div style={{ 
              padding: '12px', 
              backgroundColor: '#fff3e0', 
              borderRadius: '4px',
              border: '1px solid #ff9800'
            }}>
              <strong>Función personalizada:</strong> Esta tarjeta usa una función 
              inline en lugar de una función definida externamente.
            </div>
          </Card>

          {/* Tarjetas dinámicas agregadas por el usuario */}
          {cards.slice(3).map(card => (
            <Card
              key={card.id}
              title={card.title}
              subtitle={card.subtitle}
              imageUrl={card.imageUrl}
              onClick={handleCardClick}
              onDelete={handleDeleteCard}
            >
              <div style={{ 
                padding: '12px', 
                backgroundColor: '#e8f5e8', 
                borderRadius: '4px',
                border: '1px solid #4caf50'
              }}>
                <strong>Tarjeta dinámica:</strong> Esta tarjeta fue agregada 
                dinámicamente usando el estado de React.
              </div>
            </Card>
          ))}
        </div>
      </main>

      <footer style={{ 
        textAlign: 'center', 
        marginTop: '40px',
        padding: '20px',
        color: '#666'
      }}>
        <p>
          <strong>Tipos de props demostrados:</strong><br/>
          • <strong>Props con valores:</strong> title, subtitle, imageUrl, className, showActions<br/>
          • <strong>Props con funciones:</strong> onClick, onDelete<br/>
          • <strong>Props children:</strong> contenido personalizable dentro de cada tarjeta
        </p>
      </footer>
    </div>
  );
};

export default App;
