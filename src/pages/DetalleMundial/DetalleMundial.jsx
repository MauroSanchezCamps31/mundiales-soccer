// src/pages/DetalleMundial/DetalleMundial.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mundialesData } from '../../data/mundiales'; // Usamos la importación correcta
import './DetalleMundial.css';

const DetalleMundial = () => {
  // 1. Obtener el parámetro 'mundialId' de la URL
  const { mundialId } = useParams();
  const navigate = useNavigate();

  // 2. Buscar los datos del mundial
  // Convertimos mundialId a número porque los IDs en data.js son números
  const idNumerico = parseInt(mundialId, 10);

  const mundial = mundialesData.find(m => m.id === idNumerico);

  // 3. Manejo de error (Mundial no encontrado)
  if (!mundial) {
    // Si no se encuentra, redirigimos a la página 404
    // Usamos el replace: true para que no se guarde en el historial del navegador
    navigate('/404', { replace: true });
    return null; // Opcional: para asegurar que no se renderiza nada
  }

  // 4. Renderizado del detalle
  return (
    <div className="detalle-container container">
      <button 
        className="back-button" 
        onClick={() => navigate('/')} // Navega a la ruta principal
      >
        ← Volver al Listado
      </button>

      <div className="mundial-detalle">
        <h1 className="detalle-title">Copa Mundial de la FIFA {mundial.ano}</h1>
        <h2 className="detalle-subtitle">Sede: {mundial.sede}</h2>
        
        <div className="detalle-info-grid">
          <p><strong>🏆 Campeón:</strong> {mundial.campeon}</p>
          <p><strong>🥈 Subcampeón:</strong> {mundial.subcampeon}</p>
          <p><strong>⚽ Goles Anotados:</strong> {mundial.goles}</p>
          <p><strong>👥 Partidos Jugados:</strong> {mundial.partidos}</p>
          <p><strong>🏅 Máximo Goleador:</strong> {mundial.goleador}</p>
          <p><strong>🗓️ Duración:</strong> {mundial.duracion}</p>
        </div>

        <div className="detalle-resumen">
          <h3>Resumen del Torneo</h3>
          <p>{mundial.resumen}</p>
        </div>
      </div>
    </div>
  );
};

export default DetalleMundial;