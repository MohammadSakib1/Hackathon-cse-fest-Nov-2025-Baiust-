import { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import MentalHealthCheckIn from './pages/MentalHealthCheckIn';
import HealthMap from './pages/HealthMap';
import HelpRequest from './pages/HelpRequest';
import HealthTips from './pages/HealthTips';
import HealthTracker from './pages/HealthTracker';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="mental-health" element={<MentalHealthCheckIn />} />
            <Route path="health-map" element={<HealthMap />} />
            <Route path="help-request" element={<HelpRequest />} />
            <Route path="health-tips" element={<HealthTips />} />
            <Route path="health-tracker" element={<HealthTracker />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;