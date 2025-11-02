// src/components/MundialCard/MundialCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './MundialCard.css';

const MundialCard = ({ mundial }) => {
  return (
    <div className="mundial-card">
      <h3 className="card-titulo">{mundial.sede} {mundial.anio}</h3>
      <p>🏆 Campeón: **{mundial.campeon}**</p>
      <p>🥈 Subcampeón: {mundial.subcampeon}</p>
      <Link to={`/mundial/${mundial.id}`} className="card-boton">
        Ver Detalles
      </Link>
    </div>
  );
};

export default MundialCard;