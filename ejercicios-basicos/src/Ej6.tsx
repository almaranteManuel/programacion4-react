import { useState } from "react"

// Ejercicio 6: Buscador y filtro en tiempo real sobre una lista.
const lenguajes = [
  'JavaScript',
  'Python',
  'Java',
  'C#',
  'C++',
  'Ruby',
  'Go',
  'Swift',
  'Kotlin',
  'PHP',
  'TypeScript',
  'Rust',
  'Scala',
  'Perl',
]

export default function Ej6() {
  const [filtro, setFiltro] = useState('')
  const lenguajesFiltrados = lenguajes.filter(l => l.toLowerCase().includes(filtro.trim().toLowerCase()));
  const numeroDeResultados = lenguajesFiltrados.length;

  return (
    <div className="buscador">
      <input
        type="text"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        placeholder="Buscar lenguaje..."
      />
      <p className="buscador-resultados">
        {numeroDeResultados} resultado{numeroDeResultados === 1 ? '' : 's'}
      </p>
      {numeroDeResultados === 0 && (
        <p className="buscador-vacio">No se encontraron resultados</p>
      )}
      <ul>
        {lenguajesFiltrados.map(l => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  )
}
