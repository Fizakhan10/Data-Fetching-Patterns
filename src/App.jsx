import useStore from './store/useStore';
import FileUpload from './components/FileUpload';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const { activeView, setActiveView } = useStore();

  return (
    <div className="app">
      <nav className="app-nav">
        <div className="nav-container">
          <div className="nav-brand">
            <h1>Neuron5Solutions</h1>
            <p>Week 3 Part 1 - Data Fetching Patterns</p>
          </div>
          <div className="nav-links">
            <button
              className={`nav-link ${activeView === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveView('dashboard')}
              aria-label="Navigate to Dashboard"
              aria-current={activeView === 'dashboard' ? 'page' : undefined}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
              </svg>
              Dashboard
            </button>
            <button
              className={`nav-link ${activeView === 'upload' ? 'active' : ''}`}
              onClick={() => setActiveView('upload')}
              aria-label="Navigate to File Upload"
              aria-current={activeView === 'upload' ? 'page' : undefined}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
              </svg>
              File Upload
            </button>
          </div>
        </div>
      </nav>
      
      <main className="app-main">
        {activeView === 'dashboard' ? <Dashboard /> : <FileUpload />}
      </main>

      <footer className="app-footer">
        <p>Built with React + Vite + Zustand | Fiza Khan - Neuron5Solutions Internship</p>
      </footer>
    </div>
  );
}

export default App;
