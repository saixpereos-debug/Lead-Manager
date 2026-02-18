import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Workbench from './pages/Workbench';
import Pipeline from './pages/Pipeline';
import DataMine from './pages/DataMine';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="pipeline" element={<Pipeline />} />
          <Route path="workbench" element={<Workbench />} />
          <Route path="datamine" element={<DataMine />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
