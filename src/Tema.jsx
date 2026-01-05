import { useState } from "react";
function Tema({esOscuro, alCambiar }) {
    
    // Aquí decidimos qué clase usar según si esOscuro es true o false
    const claseActual = esOscuro ? "modo-oscuro" : "modo-claro";

    return (
        // Usamos className en lugar de style.
        // Combinamos la clase base "caja-tema" con la clase de color "claseActual"
        <div className={`caja-tema ${claseActual}`}>
            
            <h2>Modo: {esOscuro ? "🌙" : "☀️"}</h2>       
            <button onClick={alCambiar}>
                Cambiar a {esOscuro ? "☀️" : "🌙"}
            </button>
        </div>
    );
}

export default Tema;