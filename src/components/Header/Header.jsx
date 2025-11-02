// src/components/Header/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="main-header">
      <div className="header-content">
        {/* Usamos Link para navegar al inicio (ruta "/") */}
        <Link to="/" className="header-logo">
          ⚽ World Cup Hub
        </Link>
        <nav className="header-nav">
          <ul>
            <li>
              <Link to="/" className="nav-link">Inicio</Link>
            </li>
            {/* Si tuvieras más páginas, irían aquí */}
            {/* <li><Link to="/acerca" className="nav-link">Acerca de</Link></li> */}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;