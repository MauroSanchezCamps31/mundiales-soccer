// src/index.jsx (Archivo de Punto de Entrada - Anteriormente main.jsx)

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // Asegúrate de que este archivo de estilos exista

// Renderiza el componente App en el elemento con id='root' del index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);