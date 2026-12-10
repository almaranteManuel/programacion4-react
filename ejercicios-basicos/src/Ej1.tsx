// Ejercicio 1: Componente Producto con props (nombre, precio, stock).

interface ProductoProps {
  nombre: string;
  precio: number;
  stock: number;
}

function Producto({ nombre, precio, stock }: ProductoProps) {
  return (
    <div className="producto">
      <p><strong>{nombre}</strong></p>
      <p>$ {precio.toFixed(2)}</p>
      <p>Stock: {stock === 0 ? "Sin stock" : stock}</p>
    </div>
  );
}

export default function Ej1() {
  return (
    <div className="productos">
      <Producto nombre="Producto 1" precio={10.00} stock={5} />
      <Producto nombre="Producto 2" precio={15.50} stock={0} />
      <Producto nombre="Producto 3" precio={7.99} stock={3} />
    </div>
  );
}
