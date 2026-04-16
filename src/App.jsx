import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import AlertsPage from './pages/AlertsPage';
import DashboardPage from './pages/DashboardPage';
import ResourcesPage from './pages/ResourcesPage';

// Placeholder components
const Placeholder = ({ title }) => (
  <div style={{ padding: '32px', color: '#9ca3af' }}>{title} configuration pending...</div>
);

function AppLayout() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/evacuation" element={<Placeholder title="Evacuation" />} />
          <Route path="/analytics" element={<Placeholder title="Analytics" />} />
          <Route path="/voice" element={<Placeholder title="Voice System" />} />
          <Route path="/settings" element={<Placeholder title="Settings" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
