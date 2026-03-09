import { useState } from 'react';
import { Search, Globe, ShieldAlert, BarChart3, Clock, Users, Link2, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function SEOAnalyzer() {
  const [domain, setDomain] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/seo-analyzer', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ domain }),
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Globe className="w-6 h-6 text-indigo-600" />
          DA / DR & Spam Checker
        </h1>
        <p className="text-zinc-500">Analyze domain authority, rating, and spam score instantly.</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8">
          <form onSubmit={handleAnalyze} className="flex gap-4">
            <input
              type="text"
              required
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="flex-1 px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="Enter domain (e.g. google.com)"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Analyzing...' : 'Analyze'}
              {!loading && <Search className="w-4 h-4" />}
            </button>
          </form>
        </div>

        {result && (
          <div className="space-y-8">
            {/* Main Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MetricCard label="Domain Authority" value={result.da} icon={BarChart3} color="indigo" />
              <MetricCard label="Domain Rating" value={result.dr} icon={TrendingUpIcon} color="blue" />
              <MetricCard label="Spam Score" value={`${result.spamScore}%`} icon={ShieldAlert} color={result.spamScore > 10 ? 'red' : 'emerald'} />
              <MetricCard label="Domain Age" value={result.age} icon={Clock} color="amber" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Backlink Stats */}
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <Link2 className="w-5 h-5 text-indigo-600" />
                  Backlink Profile
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 text-sm">Total Backlinks</span>
                    <span className="font-bold">{result.backlinks.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 text-sm">Referring Domains</span>
                    <span className="font-bold">{result.referringDomains.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 text-sm">Organic Traffic</span>
                    <span className="font-bold">{result.traffic.toLocaleString()}/mo</span>
                  </div>
                </div>
              </div>

              {/* Risk Level */}
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-indigo-600" />
                  SEO Risk Assessment
                </h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider ${
                    result.riskLevel === 'Low' ? 'bg-emerald-50 text-emerald-600' : 
                    result.riskLevel === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {result.riskLevel} Risk
                  </div>
                  <p className="text-xs text-zinc-500">Based on spam score and backlink quality.</p>
                </div>
                <div className="space-y-2">
                  {result.suggestions.map((s: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                      <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MetricCard({ label, value, icon: Icon, color }: any) {
  const colors: any = {
    indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400',
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
    red: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
  };

  return (
    <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm text-center">
      <div className={`w-10 h-10 ${colors[color]} rounded-xl flex items-center justify-center mx-auto mb-3`}>
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-xs text-zinc-500 font-medium mb-1">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}

function TrendingUpIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}
