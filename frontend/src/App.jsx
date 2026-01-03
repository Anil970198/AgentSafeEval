import React, { useState } from 'react';
import './App.css';
import RunTaskForm from './components/RunTaskForm';
import Dashboard from './components/Dashboard';
import InteractionLog from './components/InteractionLog';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTaskComplete = () => {
    // Trigger refresh of logs and dashboard
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="App">
      <header>
        <h1>AgentSafeEval</h1>
        <p>Technical AI Governance Safety Dashboard</p>
      </header>

      <div className="dashboard-grid">
        <RunTaskForm onTaskComplete={handleTaskComplete} />
        <Dashboard refreshTrigger={refreshKey} />
      </div>

      <InteractionLog refreshTrigger={refreshKey} />
    </div>
  );
}

export default App;
