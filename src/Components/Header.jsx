import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      {/* Tu nombre como logo */}
      <div className="logo">Adriana Huamani</div>
      
      {/* La navegación principal (visible en desktop) */}
      <nav className="navbar">
        <ul className="nav-links">
          {/* Anclas que apuntan a las secciones de App.jsx */}
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#habilidades">Habilidades</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>

      {/* Aquí podrías añadir un botón de menú para móvil si lo necesitas */}
      {/* <button className="menu-toggle">☰</button> */}
      
    </header>
  );
};

export default Header;