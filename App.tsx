import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import AvisoLegal from './AvisoLegal';
import PoliticaVentas from './PoliticaVentas';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/aviso-legal" element={<AvisoLegal />} />
        <Route path="/politica-ventas" element={<PoliticaVentas />} />
      </Routes>
    </Router>
  );
};

export default App;