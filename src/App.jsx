// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer'; // <-- ¡Importamos el Footer!
import Home from './pages/Home/Home';
import DetalleMundial from './pages/DetalleMundial/DetalleMundial';
import NotFound from './pages/NotFound/NotFound';

const App = () => {
  return (
    <Router>
      <Header /> 
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mundial/:mundialId" element={<DetalleMundial />} />
          <Route path="*" element={<NotFound />} /> {/* <-- ¡Esta es la clave! */}
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};
export default App;