# Demo React Card - Props con Valores, Funciones y Children

Este proyecto demuestra cómo crear y usar un componente React que recibe diferentes tipos de props:

## 🎯 Tipos de Props Demostrados

### 1. **Props con Valores**
- `title`: Título de la tarjeta
- `subtitle`: Subtítulo/descripción
- `imageUrl`: URL de la imagen
- `className`: Clase CSS personalizada
- `showActions`: Booleano para mostrar/ocultar botones

### 2. **Props con Funciones**
- `onClick`: Función que se ejecuta al hacer clic en la tarjeta
- `onDelete`: Función para eliminar la tarjeta

### 3. **Props Children**
- Contenido personalizable que se renderiza dentro de la tarjeta

## 🚀 Instalación y Ejecución

### Opción 1: Usando npm (recomendado)
```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start
```

### Opción 2: Instalación manual
Si tienes problemas con npm, puedes instalar las dependencias manualmente:

```bash
# Instalar React y React-DOM
npm install react react-dom

# Instalar React Scripts para desarrollo
npm install react-scripts
```

## 📁 Estructura del Proyecto

```
clase 04/
├── index.html          # Archivo HTML principal
├── index.js            # Punto de entrada de React
├── App.jsx             # Componente principal de la aplicación
├── Card.jsx            # Componente Card reutilizable
├── package.json        # Configuración del proyecto y dependencias
└── README.md           # Este archivo
```

## 🔧 Componente Card

El componente `Card.jsx` es reutilizable y acepta las siguientes props:

```jsx
<Card
  title="Título de la Tarjeta"
  subtitle="Descripción de la tarjeta"
  imageUrl="https://ejemplo.com/imagen.jpg"
  onClick={(title) => console.log('Click en:', title)}
  onDelete={(title) => console.log('Eliminar:', title)}
  className="mi-clase-personalizada"
  showActions={true}
>
  {/* Contenido personalizable */}
  <div>Mi contenido personalizado</div>
</Card>
```

## ✨ Características del Componente

- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Interactivo**: Efectos hover y animaciones
- **Flexible**: Puede usarse con o sin ciertas props
- **Reutilizable**: Fácil de personalizar para diferentes casos de uso

## 🎨 Funcionalidades Demostradas

1. **Tarjetas estáticas** con diferentes configuraciones
2. **Tarjetas dinámicas** que se pueden agregar/eliminar
3. **Manejo de eventos** con funciones personalizadas
4. **Contenido personalizable** usando children
5. **Estados de React** para manejar datos dinámicos

## 🔍 Ejemplos de Uso

### Tarjeta básica
```jsx
<Card title="Mi Tarjeta" subtitle="Descripción" />
```

### Tarjeta con imagen y acciones
```jsx
<Card
  title="Tarjeta con Imagen"
  subtitle="Descripción"
  imageUrl="https://ejemplo.com/imagen.jpg"
  onClick={handleClick}
  onDelete={handleDelete}
/>
```

### Tarjeta con contenido personalizado
```jsx
<Card title="Tarjeta Personalizada">
  <div style={{ backgroundColor: 'red', color: 'white' }}>
    Contenido personalizado
  </div>
</Card>
```

## 🛠️ Tecnologías Utilizadas

- **React 18**: Biblioteca principal para la interfaz de usuario
- **React Hooks**: useState para manejo de estado
- **CSS-in-JS**: Estilos inline para demostración
- **ES6+**: Sintaxis moderna de JavaScript

## 📱 Compatibilidad

- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- React 18+
- Node.js 14+

## 🎓 Conceptos Aprendidos

- Creación de componentes React reutilizables
- Uso de props con diferentes tipos de datos
- Manejo de eventos y funciones como props
- Implementación de children para contenido personalizable
- Gestión de estado con React Hooks
- Estilos y animaciones en React

## 🚨 Solución de Problemas

### Error de permisos en npm
Si encuentras errores de permisos, intenta:
```bash
# En Windows (PowerShell como administrador)
Set-ExecutionPolicy RemoteSigned

# En macOS/Linux
sudo npm install
```

### Puerto ocupado
Si el puerto 3000 está ocupado, React automáticamente sugerirá otro puerto.

## 📞 Soporte

Para cualquier pregunta o problema, revisa:
1. La consola del navegador para errores
2. La terminal para mensajes de npm
3. La documentación oficial de React

---

¡Disfruta explorando el componente Card y experimentando con diferentes tipos de props! 🎉
