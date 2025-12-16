import React from 'react';
import './App.css'; 

// === 1. Importación de Componentes ===
// Asegúrate de que las rutas son exactas a tu carpeta 'Components'
import Header from './Components/Header.jsx'; 
import SectionProyectos from './Components/SectionProyectos.jsx';
import SectionHabilidades from './Components/SectionHabilidades.jsx'; // ¡Debes crear este archivo!
import SectionContacto from './Components/SectionContacto.jsx'; // ¡Debes crear este archivo!
import Footer from './Components/Footer.jsx';
import SectionHero from './Components/SectionHero.jsx'; // Asumo que el inicio es un 'Hero'

function App() {
  return (
    <div className="app-container">
      {/* El Header se queda fijo */}
      <Header /> 
      
      <main>
        {/* Cada sección necesita un ID que coincida con el href del Header */}
        
        {/* === 1. Sección INICIO (#inicio) === */}
        <section id="inicio"> 
          <SectionHero /> 
        </section>

        {/* === 2. Sección PROYECTOS (#proyectos) === */}
        <section id="proyectos"> 
          <SectionProyectos />
        </section>
        
        {/* === 3. Sección HABILIDADES (#habilidades) === */}
        <section id="habilidades">
          <SectionHabilidades />
        </section>
        
        {/* === 4. Sección CONTACTO (#contacto) === */}
        <section id="contacto">
          <SectionContacto />
        </section>
        
      </main>
      
      <Footer />
    </div>
  );
}

export default App;