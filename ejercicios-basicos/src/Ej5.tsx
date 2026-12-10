import { useState } from "react"

interface Item {
  id: number;
  name: string;
}

// Ejercicio 5: Lista de compras con alta y baja dinámica de ítems.
export default function Ej5() {
  const [items, setItems] = useState<Item[]>([]);
  const [newItem, setNewItem] = useState('');

  const agregarItem = () => {
    if (newItem.trim() !== '') {
      const item: Item = { id: Date.now(), name: newItem.trim() };
      setItems([...items, item]);
      setNewItem('');
    }
  };

  const eliminarItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="lista-compras">
      <div className="lista-compras-controles">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Agregar ítem"
        />
        <button onClick={agregarItem}>Agregar</button>
      </div>

      {items.length === 0 ? (
        <p className="lista-vacia">No hay nada para comprar</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <span>{item.name}</span>
              <button onClick={() => eliminarItem(item.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

}
