
import React from 'react';
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AIAssistant from './pages/AIAssistant';
import Trade from './pages/Trade';
import Staking from './pages/Staking';
import TokenFactory from './pages/TokenFactory';
import { COLORS } from './constants';

function App() {
  return (
    <HashRouter>
      <div className="flex h-screen w-full bg-[#0A2E5E] text-[#E0E0E0] font-sans">
        <Sidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/trade" element={<Trade />} />
              <Route path="/staking" element={<Staking />} />
              <Route path="/token-factory" element={<TokenFactory />} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;
