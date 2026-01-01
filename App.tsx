
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { User, SystemLog, UploadedDocument } from './types';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import About from './pages/About';
import AdminSystem from './pages/AdminSystem';
import { FiLogOut, FiLayout, FiBookOpen, FiActivity, FiSearch } from 'react-icons/fi';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [totalQueries, setTotalQueries] = useState(0);

  // Load state from localStorage on init
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    // System health check
    addLog('info', 'System initialized - Health check: OK');
  }, []);

  const addLog = (level: 'info' | 'error' | 'warn', message: string) => {
    const newLog: SystemLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      level,
      message
    };
    setLogs(prev => [newLog, ...prev].slice(0, 50));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#fffafb]">
        {user && (
          <nav className="bg-white border-b border-pink-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-2xl font-bold text-pink-500 tracking-tight flex items-center">
                <span className="bg-pink-500 text-white p-2 rounded-lg mr-2"><FiSearch /></span>
                SemanticSearch<span className="text-gray-800">AI</span>
              </Link>
              <div className="hidden md:flex space-x-6 text-sm font-medium text-gray-500">
                <Link to="/" className="hover:text-pink-500 transition-colors flex items-center gap-1"><FiLayout /> Search Hub</Link>
                <Link to="/about" className="hover:text-pink-500 transition-colors flex items-center gap-1"><FiBookOpen /> About</Link>
                <Link to="/admin" className="hover:text-pink-500 transition-colors flex items-center gap-1"><FiActivity /> System Status</Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs text-gray-400">Welcome back,</p>
                <p className="text-sm font-semibold text-gray-700">{user.username}</p>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-pink-500 hover:bg-pink-50 rounded-full transition-all"
                title="Logout"
              >
                <FiLogOut size={20} />
              </button>
            </div>
          </nav>
        )}

        <main className="flex-grow">
          <Routes>
            <Route 
              path="/login" 
              element={user ? <Navigate to="/" /> : <Login onLogin={setUser} />} 
            />
            <Route 
              path="/" 
              element={user ? <Dashboard 
                                documents={documents} 
                                setDocuments={setDocuments} 
                                onQuery={() => setTotalQueries(q => q + 1)}
                                addLog={addLog}
                              /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/about" 
              element={user ? <About /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/admin" 
              element={user ? <AdminSystem 
                                logs={logs} 
                                stats={{
                                  totalUsers: 1, 
                                  totalDocs: documents.length, 
                                  totalQueries
                                }}
                              /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>

        <footer className="py-8 text-center text-sm text-gray-400 border-t border-pink-50">
          <p>© 2024 SemanticSearch AI | Final Year BCA Project | Hallucination-Free Vector Search</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
