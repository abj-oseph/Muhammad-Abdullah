import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect, createContext, useContext } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import Disclaimer from './pages/Disclaimer';
import Dashboard from './pages/Dashboard';
import ArticleWriter from './pages/tools/ArticleWriter';
import BlogGenerator from './pages/tools/BlogGenerator';
import SEOAnalyzer from './pages/tools/SEOAnalyzer';
import KeywordResearch from './pages/tools/KeywordResearch';
import PlagiarismChecker from './pages/tools/PlagiarismChecker';
import GrammarChecker from './pages/tools/GrammarChecker';
import MetaGenerator from './pages/tools/MetaGenerator';
import AdminPanel from './pages/admin/AdminPanel';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

const AuthContext = createContext<any>(null);

export const useAuth = () => useContext(AuthContext);

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await fetch('/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            setUser(data.user);
          } else {
            localStorage.removeItem('token');
          }
        } catch (err) {
          console.error(err);
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = (userData: any, token: string) => {
    setUser(userData);
    localStorage.setItem('token', token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Router>
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
            <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/dashboard" />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            
            <Route element={<ProtectedRoute user={user} />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tools/article-writer" element={<ArticleWriter />} />
              <Route path="/tools/blog-generator" element={<BlogGenerator />} />
              <Route path="/tools/seo-analyzer" element={<SEOAnalyzer />} />
              <Route path="/tools/keyword-research" element={<KeywordResearch />} />
              <Route path="/tools/plagiarism-checker" element={<PlagiarismChecker />} />
              <Route path="/tools/grammar-checker" element={<GrammarChecker />} />
              <Route path="/tools/meta-generator" element={<MetaGenerator />} />
              <Route path="/admin" element={user?.role === 'admin' ? <AdminPanel /> : <Navigate to="/dashboard" />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

function ProtectedRoute({ user }: { user: any }) {
  if (!user) return <Navigate to="/login" />;
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            <Routes>
              {/* These are handled by the parent Routes but we need them here for the layout */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tools/article-writer" element={<ArticleWriter />} />
              <Route path="/tools/blog-generator" element={<BlogGenerator />} />
              <Route path="/tools/seo-analyzer" element={<SEOAnalyzer />} />
              <Route path="/tools/keyword-research" element={<KeywordResearch />} />
              <Route path="/tools/plagiarism-checker" element={<PlagiarismChecker />} />
              <Route path="/tools/grammar-checker" element={<GrammarChecker />} />
              <Route path="/tools/meta-generator" element={<MetaGenerator />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
