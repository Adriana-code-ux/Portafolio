import React from 'react';
import CardProyecto from './CardProyecto.jsx'; // Importa la tarjeta individual
import './SectionProyectos.css'; // Importa los estilos de la sección

// --- DATOS DE PROYECTOS DE ADRIANA ---
const projectsData = [
  {
    id: 1,
    title: "Sitio Web (Conectándonos)",
    category: "Proyecto Académico",
    description: "Diseño y desarrollo de una página web simple con estructura HTML y estilos en CSS. Enfocado en maquetación, uso de componentes reutilizables y aplicación de diseño responsivo básico. Aporta valor al usuario al presentar información clara, ordenada y fácil de navegar.",
    technologies: ["HTML", "CSS"],
    // ¡ENLACE EN VIVO PROPORCIONADO POR TI!
    link_live: "https://conectandonos-93pt.vercel.app/", 
    link_github: "#" // Reemplaza con el enlace a tu repositorio GitHub
  },
  {
    id: 2,
    title: "Proyecto de Desarrollo Web",
    category: "Crack the Code + UNICEF + ChicasTec",
    description: "Desarrollo de páginas web básicas, diseño de interfaces simples, y aplicación de metodologías de aprendizaje activo para crear soluciones digitales creativas. Incluye participación en retos y actividades colaborativas, fortaleciendo la lógica y la resolución de problemas.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Firebase", "Bootstrap"],
    link_live: "#", // Reemplazar si el proyecto tiene un enlace en vivo
    link_github: "#"
  }
];
// -----------------------------------------

const SectionProyectos = () => {
  return (
    <section id="proyectos" className="proyectos-section">
      <h2>Experiencia Académica y Proyectos</h2>
      <div className="proyectos-grid">
        {/* Mapeamos los datos para crear una CardProyecto por cada elemento */}
        {projectsData.map(proyecto => (
          <CardProyecto key={proyecto.id} proyecto={proyecto} />
        ))}
      </div>
    </section>
  );
};

export default SectionProyectos;