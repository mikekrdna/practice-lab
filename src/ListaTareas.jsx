function ListaTareas({ elementos, alBorrar, alAlternar }) {
  return (
    <ul className="lista-sin-puntos">
      {elementos.map((tarea) => (
        <li key={tarea.id} className="item-tarea">
        <span onClick={() => alAlternar(tarea.id)} 
        style={{textDecoration: tarea.completada ? 'line-through' : 'none', cursor: 'pointer'}}>
            {tarea.texto}</span>
          <button className="boton-eliminar"onClick={() => alBorrar(tarea.id)}> X </button>
        </li>
      ))}
    </ul>
  );
}

export default ListaTareas;