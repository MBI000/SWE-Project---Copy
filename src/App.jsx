import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Roadmap from './pages/Roadmap';
import RoadmapDetail from './pages/RoadmapDetail';
import Resources from './pages/Resources';
import Dashboard from './pages/Dashboard';
import Freelance from './pages/Freelance';
import Community from './pages/Community';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="roadmap" element={<Roadmap />} />
        <Route path="roadmap/:id" element={<RoadmapDetail />} />
        <Route path="resources" element={<Resources />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="freelance" element={<Freelance />} />
        <Route path="community" element={<Community />} />
      </Route>
    </Routes>
  );
}

export default App;
