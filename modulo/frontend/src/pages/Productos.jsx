import { useState, useEffect, useContext } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { CartContext } from '../context/CartContext';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    // Reemplaza con la ruta correcta si tienes XAMPP en otro puerto
    fetch('http://localhost/react/REACT/modulo/backend/api/products.php')
      .then((res) => {
        if (!res.ok) throw new Error('Error al cargar los productos');
        return res.json();
      })
      .then((data) => {
        if (data.status === 'success') {
          setProductos(data.data);
        } else {
          throw new Error('Formato de respuesta incorrecto');
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{textAlign: 'center', padding: '3rem', fontSize: '1.2rem'}}>Cargando productos desde PHP...</div>;
  if (error) return <div style={{color: 'red', textAlign: 'center', padding: '2rem'}}>Error: {error}</div>;

  return (
    <div>
      <h1 style={{fontSize: '2rem', marginBottom: '1rem'}}>Catálogo de Productos</h1>
      <p>Explora nuestros productos obtenidos directamente desde nuestra API en PHP usando useEffect.</p>
      
      <div className="products-grid">
        {productos.map((producto) => (
          <Card
            key={producto.id}
            title={producto.nombre}
            description={producto.descripcion}
            price={producto.precio}
            image={producto.imagen}
            footer={
              <Button 
                onClick={() => {
                  addToCart(producto);
                  alert(`${producto.nombre} agregado al carrito!`);
                }}
                className="w-full"
              >
                Agregar al Carrito
              </Button>
            }
          />
        ))}
      </div>
    </div>
  );
}
