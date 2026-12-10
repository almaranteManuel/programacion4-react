// Ejercicio 3: Mostrar / ocultar contenido con estado.
import { useState } from "react";

export default function Ej3() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="mostrar-ocultar">
      <p><strong>¿Qué es JSX?</strong></p>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar respuesta" : "Mostrar respuesta"}
      </button>
      {visible && <p>Una sintaxis que permite escribir estructura parecida a HTML dentro de JavaScript. Se transforma en llamadas a funciones de React.</p>}
    </div>
  );
}
