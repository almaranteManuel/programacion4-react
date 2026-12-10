// Ejercicio 7: Producto con renderizado condicional de la etiqueta "¡Oferta!".
interface ProductoProps {
  nombre: string;
  precio: number;
  stock: number;
  oferta?: boolean;
}

function Producto({ nombre, precio, stock, oferta }: ProductoProps) {
  return (
    <div className="producto">
      <p><strong>{nombre}</strong></p>
      {oferta && <p className="oferta"><strong>¡Oferta!</strong></p>}
      <p>$ {precio.toFixed(2)}</p>
      <p>Stock: {stock === 0 ? "Sin stock" : stock}</p>
    </div>
  );
}

export default function Ej7() {
  return (
    <div className="productos">
      <Producto nombre="Producto 1" precio={10.00} stock={5} oferta={true} />
      <Producto nombre="Producto 2" precio={15.50} stock={0} />
      <Producto nombre="Producto 3" precio={7.99} stock={3} oferta={true} />
    </div>
  );
}
