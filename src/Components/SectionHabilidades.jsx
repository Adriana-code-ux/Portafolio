import React from 'react';
import './SectionHabilidades.css'; 

// --- Datos extraídos de tu CV ---
const skills = {
  lenguajes: [
    "HTML (Intermedio)", 
    "CSS (Intermedio)", 
    "JavaScript (Intermedio)"
  ],
  frameworks: [
    "React (Básico)", 
    "Tailwind", 
    "Bootstrap", 
    "Firebase"
  ],
  herramientas: [
    "VS Code", 
    "GitHub", 
    "Canva", 
    "Google Workspace"
  ],
  marketing: [
    "Gestión de contenido",
    "Fundamentos de redes sociales",
    "Análisis básico de métricas"
  ]
};
// ----------------------------------

const SectionHabilidades = () => {
  return (
    <section id="habilidades" className="skills-section">
      <h2>Habilidades y Formación</h2>
      
      <div className="skills-container">
        
        <div className="skills-group">
          <h3>Lenguajes y Frameworks</h3>
          <ul>
            {skills.lenguajes.map((skill, index) => (<li key={index}>{skill}</li>))}
            {skills.frameworks.map((skill, index) => (<li key={index}>{skill}</li>))}
          </ul>
        </div>
        
        <div className="skills-group">
          <h3>Herramientas y Marketing</h3>
          <ul>
            {skills.herramientas.map((tool, index) => (<li key={index}>{tool}</li>))}
            {skills.marketing.map((mkt, index) => (<li key={index}>{mkt}</li>))}
          </ul>
        </div>
        
      </div>

      <div className="education-info">
        <h3>Educación y Certificaciones</h3>
        <p><strong>Curso de Programación Web:</strong> Crack the Code + UNICEF + ChicasTec (2025–Actualidad)</p>
        <p><strong>Certificación:</strong> Constancia de conocimientos en Desarrollo Web, 2025</p>
      </div>
      
    </section>
  );
};

export default SectionHabilidades;