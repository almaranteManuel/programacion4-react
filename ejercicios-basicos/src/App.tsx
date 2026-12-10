import './App.css'
import Ej1 from './Ej1'
import Ej2 from './Ej2'
import Ej3 from './Ej3'
import Ej4 from './Ej4'
import Ej5 from './Ej5'
import Ej6 from './Ej6'
import Ej7 from './Ej7'

const ejercicios = [
  { titulo: 'Ejercicio 1: Componente Producto con Props', Componente: Ej1 },
  { titulo: 'Ejercicio 2: Contador con Límites', Componente: Ej2 },
  { titulo: 'Ejercicio 3: Mostrar / Ocultar Contenido', Componente: Ej3 },
  { titulo: 'Ejercicio 4: Conversor Celsius a Fahrenheit', Componente: Ej4 },
  { titulo: 'Ejercicio 5: Lista de Compras Dinámica', Componente: Ej5 },
  { titulo: 'Ejercicio 6: Buscador y Filtro en Tiempo Real', Componente: Ej6 },
  { titulo: 'Ejercicio 7: Producto con Renderizado Condicional', Componente: Ej7 },
]

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Ejercicios Básicos de React</h1>
        <p>Programación IV - Guía &quot;React desde cero&quot;</p>
      </header>

      <main className="app-main">
        {ejercicios.map(({ titulo, Componente }) => (
          <section className="ejercicio" key={titulo}>
            <h2>{titulo}</h2>
            <Componente />
          </section>
        ))}
      </main>
    </div>
  )
}
