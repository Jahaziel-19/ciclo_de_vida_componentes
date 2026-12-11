import React, { useState, useEffect, useMemo, useRef } from 'react';
import Planeta from './Planeta';
import './App.css';

function App() {
  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(100);
  const [estadoNave, setEstadoNave] = useState('En órbita');
  const [planetasVisitados, setPlanetasVisitados] = useState([]);
  const [vueloActivo, setVueloActivo] = useState(false);
  const intervalRef = useRef(null);

  const [bitacoraPlanetas, setBitacoraPlanetas] = useState(
    JSON.parse(localStorage.getItem('bitacoraPlanetas')) || []
  );
  const [nombrePlaneta, setNombrePlaneta] = useState('');
  const [descripcionPlaneta, setDescripcionPlaneta] = useState('');
  const [imagenPlaneta, setImagenPlaneta] = useState(null);
  const [planetaEditando, setPlanetaEditando] = useState(null);
  const inputImagenRef = useRef(null);

  useEffect(() => {
    console.log('¡El panel de control está listo!');
    setVueloActivo(true);

    intervalRef.current = setInterval(() => {
      setCombustible((prev) => {
        const nuevo = Math.max(0, prev - 1);
        return nuevo;
      });
      setDistancia((prev) => prev + 10);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      console.log('El panel de control se ha apagado.');
      setVueloActivo(false);
    };
  }, []);

  useEffect(() => {
    if (combustible === 0 && estadoNave !== 'Sin combustible') {
      setEstadoNave('Sin combustible');
      setVueloActivo(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    console.log('¡Combustible actualizado!');
  }, [combustible, estadoNave]);

  useEffect(() => {
    localStorage.setItem('bitacoraPlanetas', JSON.stringify(bitacoraPlanetas));
  }, [bitacoraPlanetas]);

  const mensajeEstado = useMemo(() => {
    return `Estado: ${estadoNave}`;
  }, [estadoNave]);

  const eficiencia = useMemo(() => {
    if (distancia === 0) return 0;
    return ((100 - combustible) / distancia) * 1000;
  }, [distancia, combustible]);

  const handleAterrizar = () => {
    const nuevosPlanetas = ['Kepler-186f', 'Proxima Centauri b', 'TRAPPIST-1e', 'LHS 475 b', 'TOI-700 d'];
    const planetaAleatorio = nuevosPlanetas[Math.floor(Math.random() * nuevosPlanetas.length)];
    
    setEstadoNave('Aterrizando');
    setPlanetasVisitados((prev) => [...prev, planetaAleatorio]);
    
    setTimeout(() => {
      setEstadoNave('En órbita');
    }, 2000);
  };

  const handleDespegar = () => {
    if (combustible > 0) {
      setEstadoNave('Despegando');
      setVueloActivo(true);
      setCombustible(100);
      setDistancia(0);
      
      intervalRef.current = setInterval(() => {
        setCombustible((prev) => {
          const nuevo = Math.max(0, prev - 1);
          return nuevo;
        });
        setDistancia((prev) => prev + 10);
      }, 1000);
      
      setTimeout(() => {
        setEstadoNave('En órbita');
      }, 2000);
    }
  };

  const handleSubmitBitacora = (e) => {
    e.preventDefault();

    if (planetaEditando !== null) {
      const nuevosPlanetas = [...bitacoraPlanetas];
      nuevosPlanetas[planetaEditando] = {
        nombre: nombrePlaneta,
        descripcion: descripcionPlaneta,
        imagen: imagenPlaneta ? URL.createObjectURL(imagenPlaneta) : null,
      };
      setBitacoraPlanetas(nuevosPlanetas);
      setPlanetaEditando(null);
    } else {
      const nuevoPlaneta = {
        nombre: nombrePlaneta,
        descripcion: descripcionPlaneta,
        imagen: imagenPlaneta ? URL.createObjectURL(imagenPlaneta) : null,
      };
      setBitacoraPlanetas([...bitacoraPlanetas, nuevoPlaneta]);
    }

    setNombrePlaneta('');
    setDescripcionPlaneta('');
    setImagenPlaneta(null);
    if (inputImagenRef.current) {
      inputImagenRef.current.value = '';
    }
  };

  const handleEditar = (index) => {
    const planeta = bitacoraPlanetas[index];
    setNombrePlaneta(planeta.nombre);
    setDescripcionPlaneta(planeta.descripcion);
    setPlanetaEditando(index);
  };

  const handleEliminar = (index) => {
    const nuevosPlanetas = [...bitacoraPlanetas];
    nuevosPlanetas.splice(index, 1);
    setBitacoraPlanetas(nuevosPlanetas);
  };

  const handleCancelarEdicion = () => {
    setNombrePlaneta('');
    setDescripcionPlaneta('');
    setImagenPlaneta(null);
    setPlanetaEditando(null);
    if (inputImagenRef.current) {
      inputImagenRef.current.value = '';
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 Panel de Control - Explorador Espacial</h1>
      </header>

      <main className="main">
        <section className="panel-control">
          <h2>📊 Estado de la Nave</h2>
          <div className="metricas">
            <div className="metrica">
              <span className="label">Distancia</span>
              <span className="valor">{distancia} km</span>
            </div>
            <div className="metrica">
              <span className="label">Combustible</span>
              <div className="combustible-bar">
                <div 
                  className="combustible-fill" 
                  style={{ width: `${combustible}%` }}
                ></div>
              </div>
              <span className="valor">{combustible}%</span>
            </div>
            <div className="metrica">
              <span className="label">Eficiencia</span>
              <span className="valor">{eficiencia.toFixed(2)}%</span>
            </div>
          </div>
          
          <div className="estado-nave">
            <span className={`estado-badge ${estadoNave.toLowerCase().replace(' ', '-')}`}>
              {mensajeEstado}
            </span>
          </div>

          <div className="controles">
            <button 
              className="btn btn-primary"
              onClick={handleAterrizar}
              disabled={estadoNave === 'Aterrizando' || estadoNave === 'Sin combustible'}
            >
              🛬 Aterrizar
            </button>
            <button 
              className="btn btn-secondary"
              onClick={handleDespegar}
              disabled={estadoNave === 'Despegando' || estadoNave === 'En órbita' || combustible === 0}
            >
              🚀 Despegar
            </button>
          </div>
        </section>

        <section className="planetas-visitados">
          <h2>🪐 Planetas Visitados</h2>
          <div className="planetas-grid">
            {planetasVisitados.map((planeta, index) => (
              <Planeta key={index} nombre={planeta} />
            ))}
            {planetasVisitados.length === 0 && (
              <p className="sin-planetas">No has visitado ningún planeta aún. ¡Presiona "Aterrizar"!</p>
            )}
          </div>
        </section>

        <section className="bitacora">
          <h2>📓 Bitácora de Exploración</h2>
          
          <form onSubmit={handleSubmitBitacora} className="bitacora-form">
            <div className="form-group">
              <label htmlFor="nombre">Nombre del Planeta *</label>
              <input
                type="text"
                id="nombre"
                placeholder="Ej: Kepler-186f"
                value={nombrePlaneta}
                onChange={(e) => setNombrePlaneta(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="descripcion">Descripción *</label>
              <textarea
                id="descripcion"
                placeholder="Describe el planeta..."
                value={descripcionPlaneta}
                onChange={(e) => setDescripcionPlaneta(e.target.value)}
                required
                rows={3}
              />
            </div>
            <div className="form-group">
              <label htmlFor="imagen">Imagen (opcional)</label>
              <input
                type="file"
                id="imagen"
                accept="image/*"
                onChange={(e) => setImagenPlaneta(e.target.files[0])}
                ref={inputImagenRef}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {planetaEditando !== null ? '✏️ Actualizar' : '💾 Guardar'}
              </button>
              {planetaEditando !== null && (
                <button type="button" className="btn btn-secondary" onClick={handleCancelarEdicion}>
                  ❌ Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="bitacora-lista">
            <h3>Planetas Registrados ({bitacoraPlanetas.length})</h3>
            {bitacoraPlanetas.length === 0 ? (
              <p className="sin-planetas">No hay planetas registrados en la bitácora.</p>
            ) : (
              <ul>
                {bitacoraPlanetas.map((planeta, index) => (
                  <li key={index} className="bitacora-item">
                    <div className="bitacora-info">
                      <h4>{planeta.nombre}</h4>
                      <p>{planeta.descripcion}</p>
                      {planeta.imagen && (
                        <img 
                          src={planeta.imagen} 
                          alt={planeta.nombre} 
                          className="bitacora-imagen"
                        />
                      )}
                    </div>
                    <div className="bitacora-acciones">
                      <button 
                        className="btn btn-small btn-editar"
                        onClick={() => handleEditar(index)}
                      >
                        ✏️ Editar
                      </button>
                      <button 
                        className="btn btn-small btn-eliminar"
                        onClick={() => handleEliminar(index)}
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>🌌 Explorador Espacial - Ciclo de Vida de Componentes React</p>
        <p className="console-hint">💡 Abre la consola del navegador (F12) para ver los mensajes del ciclo de vida</p>
      </footer>
    </div>
  );
}

export default App;