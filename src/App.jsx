import React, { useState } from 'react';
import Card from './Card';
import './App.css';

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
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">
          Demo de Componente React Card
        </h1>
        <p className="app-description">
          Demostración de props con valores, funciones y children
        </p>
        
        {/* Botón para agregar nueva tarjeta */}
        <button 
          onClick={handleAddCard}
          className="add-card-button"
        >
          ➕ Agregar Nueva Tarjeta
        </button>
      </header>

      <main>
        <div className="cards-grid">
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
            <div className="card-custom-content blue">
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
            <div className="card-custom-content purple">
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
            <div className="card-custom-content orange">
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
              <div className="card-custom-content green">
                <strong>Tarjeta dinámica:</strong> Esta tarjeta fue agregada 
                dinámicamente usando el estado de React.
              </div>
            </Card>
          ))}
        </div>
      </main>

      <footer className="app-footer">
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
