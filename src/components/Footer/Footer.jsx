// src/components/Footer/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  // Obtenemos el año actual para actualizar el copyright automáticamente
  const currentYear = new Date().getFullYear(); 

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <p>&copy; {currentYear} World Cup Hub. Todos los derechos reservados.</p>
        <p className="footer-autor">
          Desarrollado con React y CSS Puro
        </p>
      </div>
    </footer>
  );
};

export default Footer;