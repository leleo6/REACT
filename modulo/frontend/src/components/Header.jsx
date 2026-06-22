import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function Header() {
  const { getCartCount } = useContext(CartContext);
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header className="header">
      <h2>Mi Tienda React</h2>
      <nav className="header-nav">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/productos" className={`nav-link ${isActive('/productos')}`}>Productos</Link>
        <Link to="/contacto" className={`nav-link ${isActive('/contacto')}`}>Contacto</Link>
        <Link to="/carrito" className={`nav-link ${isActive('/carrito')}`}>
          Carrito ({getCartCount()})
        </Link>
      </nav>
    </header>
  );
}
