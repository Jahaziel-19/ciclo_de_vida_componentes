# Ciclo de Vida de Componentes - Explorador Espacial 🚀

Taller práctico de React para entender el ciclo de vida de componentes funcionales usando hooks (`useState`, `useEffect`, `useMemo`, `useRef`).

## 📋 Descripción

Este proyecto implementa un panel de control para una nave espacial que demuestra:

- **Montaje**: Inicialización del panel y simulación de vuelo
- **Actualización**: Reacciones a cambios de estado (combustible)
- **Desmontaje**: Limpieza de intervalos y recursos

Además incluye el **Reto Final: Bitácora de Exploración** con persistencia en `localStorage`.

## 🛠️ Tecnologías

- React 19 + Vite
- Hooks: `useState`, `useEffect`, `useMemo`, `useRef`
- CSS personalizado (tema espacial)
- localStorage para persistencia

## 🚀 Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
```

## 📁 Estructura del Proyecto

```
src/
├── App.jsx           # Componente principal - Panel de control
├── Planeta.jsx       # Componente planeta - Ciclo de vida individual
├── main.jsx          # Punto de entrada
├── index.css         # Estilos globales
└── App.css           # Estilos de componentes
```

## 🎯 Conceptos Demostrados

### useState
```jsx
const [distancia, setDistancia] = useState(0);
const [combustible, setCombustible] = useState(100);
const [estadoNave, setEstadoNave] = useState('En órbita');
const [planetasVisitados, setPlanetasVisitados] = useState([]);
```

### useEffect - Montaje
```jsx
useEffect(() => {
  console.log("¡El panel de control está listo!");
  
  const intervalo = setInterval(() => {
    setCombustible(prev => Math.max(0, prev - 1));
    setDistancia(prev => prev + 10);
  }, 1000);

  return () => {
    clearInterval(intervalo);
    console.log("El panel de control se ha apagado.");
  };
}, []);
```

### useEffect - Actualización
```jsx
useEffect(() => {
  console.log("¡Combustible actualizado!");
}, [combustible]);
```

### useMemo - Optimización
```jsx
const mensajeEstado = useMemo(() => {
  return `Estado: ${estadoNave}`;
}, [estadoNave]);

const eficiencia = useMemo(() => {
  return distancia === 0 ? 0 : ((100 - combustible) / distancia) * 1000;
}, [distancia, combustible]);
```

### Planeta.jsx - Ciclo de Vida Propio
```jsx
function Planeta({ nombre }) {
  useEffect(() => {
    console.log(`¡El planeta ${nombre} ha aparecido!`);
    return () => {
      console.log(`¡El planeta ${nombre} ha desaparecido!`);
    };
  }, [nombre]);
  
  return <div className="planeta-card">{nombre}</div>;
}
```

## 🌟 Características Principales

### Panel de Control
- 📊 **Métricas en tiempo real**: Distancia, combustible, eficiencia
- 🚀 **Simulación de vuelo**: Consumo automático de combustible
- 🛬 **Aterrizaje**: Agrega planetas visitados aleatorios
- 🔄 **Despegue**: Reinicia la misión

### Bitácora de Exploración (Reto Final)
- 📝 Formulario: nombre, descripción, imagen
- 💾 Persistencia en localStorage
- ✏️ Edición de registros existentes
- 🗑️ Eliminación de planetas
- 🖼️ Vista previa de imágenes

## 🔍 Cómo Probar el Ciclo de Vida

1. Abre la **consola del navegador (F12)**
2. Observa los mensajes al:
   - Cargar la página → Montaje del panel
   - Consumir combustible → Actualizaciones
   - Clic en "Aterrizar" → Montaje de componentes Planeta
   - Recargar página → Desmontaje y montaje completo
   - Cerrar pestaña → Desmontaje final

## 📸 Capturas de Consola Esperadas

```
¡El panel de control está listo!
¡Combustible actualizado!
¡Combustible actualizado!
¡El planeta Kepler-186f ha aparecido!
¡Combustible actualizado!
El panel de control se ha apagado.
```

## 📄 Licencia

MIT - Proyecto educativo para taller de React.