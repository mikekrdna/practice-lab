import { useState, useEffect } from 'react';
import ListaTareas from './ListaTareas.jsx';
import Tema from './Tema.jsx';
import './index.css'; // <--- IMPORTANTE: Importamos el CSS aquí

function App() {
  const [texto, setTexto] = useState("");
  const [tareas, setTareas] = useState(() => {
    // Cargamos las tareas desde localStorage al iniciar la app
    const tareasGuardadas = localStorage.getItem("mis-tareas");
    if (tareasGuardadas) {
    return JSON.parse(tareasGuardadas);
    } else {
    return [];
    }
  });
  useEffect(() => {
    // Guardamos las tareas en localStorage cada vez que cambian
    localStorage.setItem("mis-tareas", JSON.stringify(tareas));
  }, [tareas]);


  const [esOscuro, setEsOscuro] = useState(false);
  function cambiarTema() {
    return setEsOscuro(!esOscuro);
  }

  const agregarTarea = () => {
    const textoLimpio = texto.trim();
    if (textoLimpio === "") {
      return;
    }
    if (tareas.some((t) => t.texto === textoLimpio)) {
      alert("La tarea ya existe en la lista.");
      setTexto("");
      return;
    }
    const tareaNueva = {
      id: Date.now(),
      texto: textoLimpio,
      completada: false
    };
    setTareas([...tareas, tareaNueva]);
    setTexto("");
  };
  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };
  const alternarTarea = (id) => {
    const tareasActualizadas = tareas.map((t) => {
      if (t.id === id) {
        return { ...t, completada: !t.completada };
      }
      return t;
    });
    setTareas(tareasActualizadas);
  };

  return (
    // Aquí aplicamos las clases dinámicas
    <div className={`contenedor ${esOscuro ? 'modo-oscuro' : 'modo-claro'}`}>
      
      <h1>Mi Lista de Tareas</h1>

      <div className="formulario">
        <input className="input-tarea" type="text" value={texto} 
          onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) =>{ 
          if (e.key === "Enter") agregarTarea() }} placeholder="Escribe una tarea..." />
        <button className="boton" onClick={agregarTarea}>Agregar</button>
      </div>

      <ListaTareas elementos={tareas} alBorrar={eliminarTarea} alAlternar={alternarTarea} />
      <Tema esOscuro={esOscuro} alCambiar={cambiarTema} />
      
    </div>
  );
}

export default App;