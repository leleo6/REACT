import { useState } from 'react';
import Button from '../components/Button';

export default function Home() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <h1 style={{fontSize: '2rem', marginBottom: '1rem'}}>Bienvenido a Introducción a React</h1>
      <p style={{marginBottom: '2rem', fontSize: '1.1rem'}}>
        Esta aplicación demuestra el uso de componentes funcionales, props, estado (useState), efectos (useEffect), contexto (Context API), y enrutamiento (React Router DOM).
      </p>

      <div style={{background: 'white', padding: '2rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)'}}>
        <h2>Ejercicio 1: Contador con useState</h2>
        <p style={{marginBottom: '1rem', color: '#4b5563'}}>
          Un contador simple que ilustra cómo React re-renderiza un componente cuando cambia su estado.
        </p>
        
        <div style={{display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '1.5rem'}}>
          <Button variant="danger" onClick={() => setContador(contador - 1)}>-</Button>
          <span style={{fontSize: '2rem', fontWeight: 'bold'}}>{contador}</span>
          <Button variant="primary" onClick={() => setContador(contador + 1)}>+</Button>
        </div>
      </div>
    </div>
  );
}
