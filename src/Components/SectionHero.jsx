import React from 'react';
import './SectionHero.css';

const SectionHero = () => {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-content">
        {/* Tu información principal */}
        <p className="greeting">¡Hola, soy</p>
        <h1>Adriana Araceli Huamani Perez</h1>
        <h2>Programadora Web en Formación 🇵🇪 </h2>
        
        <p className="bio-summary">
          Soy estudiante con interés en el área de tecnología y desarrollo web. Actualmente, estoy adquiriendo bases sólidas en herramientas digitales a través de un programa especializado . Busco una oportunidad para desarrollar mis habilidades y aportar valor desde una perspectiva joven, creativa y comprometida.
        </p>
        
        <div className="cta-buttons">
          {/* Botones de acción clave */}
          <a href="#proyectos" className="btn btn-primary">Ver Proyectos</a>
          <a href="https://linkedin.com/in/adrianahuamaniperez" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            LinkedIn
          </a>
        </div>
      </div>
      {/* Opcionalmente, aquí puedes poner una imagen tuya */}
      {/* <div className="hero-image"> <img src="ruta/a/tu/foto.jpg" alt="Adriana Huamani Perez" /> </div> */}
    </section>
  );
};

export default SectionHero;