import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {currentYear} Adriana Huamani Perez. Desarrolladora Web en Formación.</p>
        <div className="social-links">
          {/* Enlaces sociales usando tus datos */}
          <a href="https://linkedin.com/in/adrianahuamaniperez" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {/* Si tienes un GitHub, agrégalo aquí: */}
          {/* <a href="URL_DE_TU_GITHUB" target="_blank" rel="noopener noreferrer">GitHub</a> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;