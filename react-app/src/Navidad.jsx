import React, { useState, useEffect } from 'react';
import './navidad.css';

const Navidad = () => {
  const [mostrar, setMostrar] = useState(false);
  const [animacionSalida, setAnimacionSalida] = useState(false);

  useEffect(() => {
    // 1. Mostrar el modal 500ms después de cargar la página
    const timerMostrar = setTimeout(() => setMostrar(true), 500);

    // 2. Auto-cerrar a los 5.5 segundos (500ms + 5000ms de visualización)
    const timerCerrar = setTimeout(() => {
      cerrarModal();
    }, 5500);

    return () => {
      clearTimeout(timerMostrar);
      clearTimeout(timerCerrar);
    };
  }, []);

  const cerrarModal = () => {
    setAnimacionSalida(true); // Activa la animación de salida
    setTimeout(() => {
      setMostrar(false); // Lo quita del DOM después de la animación
    }, 600); // 600ms es lo que dura la transición en CSS
  };

  if (!mostrar) return null; // Si no se debe mostrar, no renderiza nada

  return (
    // Si animacionSalida es true, agrega la clase 'ocultar'
    <div 
      className={`navidad-overlay ${animacionSalida ? 'ocultar' : 'mostrar'}`}
      onClick={cerrarModal} // Cierra si hace clic en el fondo oscuro
    >
      {/* stopPropagation evita que al hacer clic dentro de la tarjeta se cierre */}
      <div className="navidad-card" onClick={(e) => e.stopPropagation()}>
        
        {/* Decoración superior animada */}
        <div className="icono-navidad">🎄</div>
        
        <h2>¡La Masería te desea una Feliz Navidad!</h2>
        <p>Pasa a probar nuestros deliciosos bocaditos navideños.</p>
        
        <button className="btn-navidad" onClick={cerrarModal}>
          Ver Bocaditos
        </button>
      </div>
    </div>
  );
};

export default Navidad;