import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './components/dashboard/Dashboard';
import NutritionCharts from './components/nutrition/NutritionCharts';
import RecipeBrowser from './components/recipes/RecipeBrowser';
import CalorieTracker from './components/tracker/CalorieTracker';
import WeeklyPlanner from './components/planner/WeeklyPlanner';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/nutrition" element={<NutritionCharts />} />
          <Route path="/recipes" element={<RecipeBrowser />} />
          <Route path="/tracker" element={<CalorieTracker />} />
          <Route path="/planner" element={<WeeklyPlanner />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
