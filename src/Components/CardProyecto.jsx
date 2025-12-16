import React from 'react';
import './CardProyecto.css';

// Componente funcional que recibe los datos del proyecto
const CardProyecto = ({ proyecto }) => {
  // Desestructuramos las propiedades del objeto 'proyecto'
  const { title, category, description, technologies, link_live, link_github } = proyecto;

  return (
    <div className="card-proyecto">
      {/* Aquí iría la imagen del proyecto si la tuvieras */}
      {/* <img src={proyecto.imageUrl} alt={`Captura de ${title}`} className="card-image" /> */}
      
      <div className="card-content">
        <h3>{title}</h3>
        <p className="category">{category}</p>
        
        {/* Usamos el texto de tu CV */}
        <p className="description-text">{description}</p> 
        
        <div className="card-tags">
          {/* Mapeamos las tecnologías usadas (Ej: HTML, CSS) */}
          {technologies.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
        
        <div className="card-actions">
          <a href={link_live} target="_blank" rel="noopener noreferrer" className="btn btn-live">
            Ver Demo
          </a>
          <a href={link_github} target="_blank" rel="noopener noreferrer" className="btn btn-github">
            Código Fuente
          </a>
        </div>
      </div>
    </div>
  );
};

export default CardProyecto;