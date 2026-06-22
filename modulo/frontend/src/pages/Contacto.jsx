import { useState } from 'react';
import Button from '../components/Button';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'loading', 'success', 'error'

  const validate = () => {
    let newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El formato del email es inválido';
    }
    if (!formData.mensaje.trim()) newErrors.mensaje = 'El mensaje no puede estar vacío';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validate()) {
      setStatus('loading');
      
      try {
        const response = await fetch('http://localhost/react/REACT/modulo/backend/api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (data.status === 'success') {
          setStatus('success');
          setFormData({ nombre: '', email: '', mensaje: '' });
        } else {
          throw new Error(data.message);
        }
      } catch (error) {
        setStatus('error');
        console.error(error);
      }
    }
  };

  return (
    <div style={{maxWidth: '600px', margin: '0 auto', background: 'white', padding: '2rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)'}}>
      <h1 style={{fontSize: '2rem', marginBottom: '1.5rem'}}>Contáctanos</h1>
      
      {status === 'success' && (
        <div style={{background: '#d1fae5', color: '#065f46', padding: '1rem', borderRadius: '0.375rem', marginBottom: '1.5rem'}}>
          ¡Mensaje enviado con éxito! Te contactaremos pronto.
        </div>
      )}

      {status === 'error' && (
        <div style={{background: '#fee2e2', color: '#991b1b', padding: '1rem', borderRadius: '0.375rem', marginBottom: '1.5rem'}}>
          Hubo un error al enviar tu mensaje. Por favor intenta de nuevo.
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Nombre</label>
          <input 
            type="text" 
            name="nombre" 
            className="form-input" 
            value={formData.nombre} 
            onChange={handleChange} 
            placeholder="Tu nombre completo"
          />
          {errors.nombre && <p className="error-text">{errors.nombre}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Correo Electrónico</label>
          <input 
            type="email" 
            name="email" 
            className="form-input" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="tu@email.com"
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Mensaje</label>
          <textarea 
            name="mensaje" 
            className="form-input" 
            rows="5" 
            value={formData.mensaje} 
            onChange={handleChange}
            placeholder="¿En qué podemos ayudarte?"
          ></textarea>
          {errors.mensaje && <p className="error-text">{errors.mensaje}</p>}
        </div>

        <Button type="submit" variant="primary" className="w-full">
          {status === 'loading' ? 'Enviando...' : 'Enviar Mensaje'}
        </Button>
      </form>
    </div>
  );
}
