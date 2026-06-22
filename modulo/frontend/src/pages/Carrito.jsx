import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

export default function Carrito() {
  const { cartItems, removeFromCart, getCartTotal } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div style={{textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '0.5rem'}}>
        <h2 style={{fontSize: '1.5rem', marginBottom: '1rem'}}>Tu carrito está vacío</h2>
        <p style={{marginBottom: '1.5rem', color: '#6b7280'}}>No has agregado ningún producto aún.</p>
        <Link to="/productos" className="btn btn-primary" style={{textDecoration: 'none'}}>Ir a la tienda</Link>
      </div>
    );
  }

  return (
    <div style={{background: 'white', padding: '2rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)'}}>
      <h1 style={{fontSize: '2rem', marginBottom: '2rem'}}>Carrito de Compras</h1>
      
      <div>
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
              <img src={item.imagen} alt={item.nombre} style={{width: '60px', height: '60px', objectFit: 'cover', borderRadius: '0.25rem'}} />
              <div>
                <h3 style={{fontWeight: '600'}}>{item.nombre}</h3>
                <p style={{color: '#6b7280', fontSize: '0.875rem'}}>Precio unitario: ${item.precio.toFixed(2)}</p>
              </div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '2rem'}}>
              <div style={{fontWeight: '500'}}>Cant: {item.cantidad}</div>
              <div style={{fontWeight: 'bold', width: '100px', textAlign: 'right'}}>${(item.precio * item.cantidad).toFixed(2)}</div>
              <Button variant="danger" onClick={() => removeFromCart(item.id)}>X</Button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">
        Total: ${getCartTotal().toFixed(2)}
      </div>

      <div style={{marginTop: '2rem', textAlign: 'right'}}>
        <Button variant="primary" onClick={() => alert('¡Gracias por tu compra simulada!')}>Proceder al Pago</Button>
      </div>
    </div>
  );
}
