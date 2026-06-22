export default function Card({ title, price, image, description, footer }) {
  return (
    <div className="card">
      {image && <img src={image} alt={title} className="card-img" />}
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        {description && <p style={{color: '#6b7280', marginBottom: '1rem', fontSize: '0.875rem'}}>{description}</p>}
        {price && <p className="card-price">${price.toFixed(2)}</p>}
        {footer && <div style={{ marginTop: '1rem' }}>{footer}</div>}
      </div>
    </div>
  );
}
