import { useState } from "react";

// Ejercicio 2: Contador con límites (0 a 10) y reinicio.
export default function Ej2() {
  const [contador, setContador] = useState(0);

  const sumar = () => {
    setContador(v => (v < 10 ? v + 1 : v));
  };

  const restar = () => {
    setContador(v => (v > 0 ? v - 1 : v));
  };

  const reiniciar = () => {
    setContador(0);
  };

  return (
    <div className="contador">
      <div className="contador-info">
        <p><strong>{contador}</strong></p>
        {contador === 10 && <p className="contador-mensaje">¡Has alcanzado el máximo!</p>}
        {contador === 0 && <p className="contador-mensaje">¡Has alcanzado el mínimo!</p>}
      </div>

      <div className="contador-botones">
        <button onClick={sumar} disabled={contador >= 10}>
          +
        </button>
        <button onClick={restar} disabled={contador <= 0}>
          -
        </button>
        <button onClick={reiniciar}>Reiniciar</button>
      </div>
    </div>
  );
}
