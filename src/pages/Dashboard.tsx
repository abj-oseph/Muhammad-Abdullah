import { useState, useEffect } from 'react';
import { 
  FileText, 
  History, 
  TrendingUp, 
  Clock, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [articles, setArticles] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const [articlesRes, historyRes] = await Promise.all([
          fetch('/api/user/articles', { headers: { Authorization: `Bearer ${token}` } }),
          fetch('/api/user/history', { headers: { Authorization: `Bearer ${token}` } })
        ]);
        if (articlesRes.ok) setArticles(await articlesRes.json());
        if (historyRes.ok) setHistory(await historyRes.json());
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Welcome back!</h1>
        <p className="text-zinc-500">Here's what's happening with your SEO projects.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-sm text-zinc-500 font-medium">Total Articles</p>
          <p className="text-2xl font-bold mt-1">{articles.length}</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
              <History className="w-5 h-5" />
            </div>
            <Clock className="w-4 h-4 text-zinc-400" />
          </div>
          <p className="text-sm text-zinc-500 font-medium">Tools Used</p>
          <p className="text-2xl font-bold mt-1">{history.length}</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <p className="text-sm text-zinc-500 font-medium">Avg. SEO Score</p>
          <p className="text-2xl font-bold mt-1">92/100</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Articles */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <h2 className="font-bold">Recent Articles</h2>
            <Link to="/tools/article-writer" className="text-sm text-indigo-600 hover:underline flex items-center gap-1">
              Create New <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {articles.length > 0 ? articles.slice(0, 5).map((article: any) => (
              <div key={article.id} className="p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm truncate max-w-[200px]">{article.title}</p>
                  <p className="text-xs text-zinc-500 mt-1">{new Date(article.created_at).toLocaleDateString()}</p>
                </div>
                <button className="p-2 text-zinc-400 hover:text-indigo-600 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            )) : (
              <div className="p-8 text-center text-zinc-500 text-sm">No articles yet. Start writing!</div>
            )}
          </div>
        </div>

        {/* Tool History */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <h2 className="font-bold">Recent Activity</h2>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {history.length > 0 ? history.slice(0, 5).map((item: any) => (
              <div key={item.id} className="p-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors flex items-center gap-4">
                <div className="w-8 h-8 bg-zinc-100 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-500">
                  <History className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium capitalize">{item.tool_name.replace(/-/g, ' ')}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{item.input}</p>
                </div>
                <div className="ml-auto text-xs text-zinc-400">
                  {new Date(item.created_at).toLocaleDateString()}
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-zinc-500 text-sm">No activity yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
