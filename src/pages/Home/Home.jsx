// src/pages/Home/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
// Asegúrate de que la ruta de importación de tu data.js sea correcta
import { mundialesData } from '../../data/mundiales.js';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container container">
      <h1>🏆 Historial de la Copa Mundial de la FIFA</h1>
      <p className="home-intro">
        Explora los datos clave de cada edición del torneo más grande del fútbol.
      </p>

      <div className="mundiales-list">
        {mundialesData.map((mundial) => (
          // Usamos Link para navegar a la ruta /mundial/:mundialId
          <Link 
            key={mundial.id} 
            to={`/mundial/${mundial.id}`} 
            className="mundial-card-link"
          >
            <div className="mundial-card">
              <h2 className="card-title">Copa Mundial {mundial.ano}</h2>
              <p className="card-host">Sede: {mundial.sede}</p>
              <div className="card-winner">
                <span role="img" aria-label="Ganador">🥇</span> 
                <span>Campeón: {mundial.campeon}</span>
              </div>
              <p className="card-subtitle">Haz clic para ver más detalles</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;