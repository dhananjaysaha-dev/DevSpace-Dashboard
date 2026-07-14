import './Card.css';

const Card = ({ title, children }) => {
  return (
    <div className="custom-card">
      {title && <h2 className="card-title">{title}</h2>}
      <div className="card-content">
        {children}
      </div>
    </div>
  );
};

export default Card;