// src/pages/NotFound/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-container container">
      <h1 className="not-found-title">404</h1>
      <h2 className="not-found-subtitle">¡Ups! Página No Encontrada</h2>
      <p className="not-found-message">
        Parece que la URL a la que intentas acceder no existe.
        Quizás estás buscando algún mundial que se ha perdido en el tiempo.
      </p>
      <Link to="/" className="not-found-link">
        Volver a la Página Principal ⚽
      </Link>
    </div>
  );
};

export default NotFound;