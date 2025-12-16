import React from 'react';
import './SectionContacto.css';

const SectionContacto = () => {
  return (
    <section id="contacto" className="contact-section">
      <h2>Ponte en Contacto</h2>
      <p className="contact-intro">
        Estoy activamente buscando oportunidades en desarrollo web para crecer y aplicar mis conocimientos. ¡Conéctate conmigo!
      </p>
      
      <div className="contact-info-grid">
        
        <div className="contact-item">
          <h3>Email</h3>
          <p>adrianahuamaniperez777@gmail.com</p>
          <a href="mailto:adrianahuamaniperez777@gmail.com" className="btn btn-contact">Enviar Email</a>
        </div>
        
        <div className="contact-item">
          <h3>Teléfono</h3>
          <p>917 985 822 (Lima, Perú)</p>
          <a href="tel:+51917985822" className="btn btn-contact">Llamar Ahora</a>
        </div>
        
        <div className="contact-item">
          <h3>Red Profesional</h3>
          <p>@adrianahuamaniperez</p>
          <a 
            href="https://linkedin.com/in/adrianahuamaniperez" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-contact"
          >
            Ver LinkedIn
          </a>
        </div>
        
      </div>

    </section>
  );
};

export default SectionContacto;