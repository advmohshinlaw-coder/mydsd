
import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';
import { XCircle } from 'lucide-react';

import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';
import CalendarPage from './pages/Calendar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Reports from './pages/Reports';
import Challenges from './pages/Challenges';
import BJS from './pages/BJS';
import BBC from './pages/BBC';
import SubjectHistory from './pages/SubjectHistory';
import AdminDashboard from './pages/AdminDashboard';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean, error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6 text-center">
          <div className="max-w-md space-y-4">
            <div className="w-16 h-16 bg-rose-500/20 text-rose-500 rounded-full flex items-center justify-center mx-auto">
              <XCircle size={32} />
            </div>
            <h1 className="text-2xl font-black uppercase tracking-widest">Something went wrong</h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              An unexpected error occurred. Please try refreshing the page.
            </p>
            <pre className="bg-slate-900 p-4 rounded-xl text-[10px] text-rose-400 overflow-auto text-left border border-slate-800">
              {this.state.error?.message}
            </pre>
            <button 
              onClick={() => window.location.reload()}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Fix: Making children optional to satisfy JSX type checking which considers the attributes object empty ({})
const AuthGuard = ({ children }: { children?: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return <Layout>{children}</Layout>;
};

const ADMIN_EMAILS = ['mhmohsin861@gmail.com', 'bilkisa164@gmail.com'];

const AdminGuard = ({ children }: { children?: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user || !user.email || !ADMIN_EMAILS.includes(user.email.toLowerCase())) {
    return <Navigate to="/" />;
  }

  return <Layout>{children}</Layout>;
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={<AuthGuard><Dashboard /></AuthGuard>} />
        <Route path="/analysis" element={<AuthGuard><Analysis /></AuthGuard>} />
        <Route path="/calendar" element={<AuthGuard><CalendarPage /></AuthGuard>} />
        <Route path="/challenges" element={<AuthGuard><Challenges /></AuthGuard>} />
        <Route path="/subject-history" element={<AuthGuard><SubjectHistory /></AuthGuard>} />
        <Route path="/bjs" element={<AuthGuard><BJS /></AuthGuard>} />
        <Route path="/bbc" element={<AuthGuard><BBC /></AuthGuard>} />
        <Route path="/reports" element={<AuthGuard><Reports /></AuthGuard>} />
        <Route path="/profile" element={<AuthGuard><Profile /></AuthGuard>} />
        <Route path="/admin" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </ErrorBoundary>
  );
};

export default App;
