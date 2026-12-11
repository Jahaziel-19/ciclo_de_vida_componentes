import React, { useEffect } from 'react';

function Planeta({ nombre }) {
  useEffect(() => {
    console.log(`¡El planeta ${nombre} ha aparecido!`);

    return () => {
      console.log(`¡El planeta ${nombre} ha desaparecido!`);
    };
  }, [nombre]);

  return (
    <div className="planeta-card">
      <h3>{nombre}</h3>
      <span className="planeta-badge">Visitado</span>
    </div>
  );
}

export default Planeta;