import './ServiceCard.css';
import { FiCheckCircle } from 'react-icons/fi';

export function ServiceCard({ icon: Icon, title, description, url, category }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className="card">
      <div className="card-header">
        {Icon && <Icon className="card-icon" />}
        <span className="card-category">{category}</span>
      </div>
      
      <div className="card-content">
        <h2 className="card-title">{title}</h2>
        <p className="card-description">{description}</p>
      </div>

      <div className="card-status">
        <FiCheckCircle color="#2ecc71" /> <span>RUNNING</span>
      </div>
    </a>
  );
}