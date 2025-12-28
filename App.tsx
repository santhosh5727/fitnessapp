
import React, { useState } from 'react';
import { HashRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import {
  Home,
  Dumbbell,
  Calendar,
  BarChart3,
  Settings,
  PlusCircle,
  Zap,
  Activity
} from 'lucide-react';
import { FitnessProvider, useFitness } from './FitnessContext';
import Onboarding from './screens/Onboarding';
import Dashboard from './screens/Dashboard';
import Session from './screens/Session';
import Library from './screens/Library';
import Progress from './screens/Progress';
import SettingsScreen from './screens/Settings';

const AppContent: React.FC = () => {
  console.log("AppContent rendering");
  const { profile, activeWorkout } = useFitness();

  if (!profile) {
    return <Onboarding />;
  }

  if (activeWorkout) {
    return <Session />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950">
      <main className="flex-1 pb-20 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/library" element={<Library />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 px-6 py-3 flex justify-between items-center z-50 safe-area-bottom">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-500' : 'text-gray-400'}`}>
          <Home size={22} />
          <span className="text-[10px] font-medium">Home</span>
        </NavLink>
        <NavLink to="/library" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-500' : 'text-gray-400'}`}>
          <Dumbbell size={22} />
          <span className="text-[10px] font-medium">Library</span>
        </NavLink>
        <NavLink to="/progress" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-500' : 'text-gray-400'}`}>
          <BarChart3 size={22} />
          <span className="text-[10px] font-medium">Progress</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-500' : 'text-gray-400'}`}>
          <Settings size={22} />
          <span className="text-[10px] font-medium">Settings</span>
        </NavLink>
      </nav>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <FitnessProvider>
        <AppContent />
      </FitnessProvider>
    </HashRouter>
  );
};

export default App;
