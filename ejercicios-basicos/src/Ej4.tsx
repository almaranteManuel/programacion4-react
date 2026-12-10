import { useState } from "react";

function renderFahrenheit(celsius: string, fahrenheit: number) {
  if (celsius === "") {
    return <p className="fahrenheit">°F</p>;
  } else {
    return <p className="fahrenheit"><strong>{fahrenheit.toFixed(1)} °F</strong></p>;
  }
}

export default function Ej4() {
  // El valor del input es texto, se debe convertir con Number(celsius) para hacer cálculos.
  const [celsius, setCelsius] = useState("0");
  const fahrenheit = (Number(celsius) * 9/5) + 32;
  // Input donde escribimos los grados Celsius
  return (
    <div className="conversor">
      <input
        type="number"
        value={celsius}
        onChange={(e) => setCelsius(e.target.value)}
      />
      {renderFahrenheit(celsius, fahrenheit)}
      {Number(celsius) > 30 && <p className="calor">¡Hace calor!</p>}
    </div>
  );
}
