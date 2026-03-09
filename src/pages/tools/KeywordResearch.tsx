import { useState } from 'react';
import { Search, TrendingUp, DollarSign, BarChart2, CheckCircle2 } from 'lucide-react';

export default function KeywordResearch() {
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/keyword-research', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ keyword }),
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
          <Search className="w-6 h-6 text-indigo-600" />
          Keyword Research Tool
        </h1>
        <p className="text-zinc-500">Discover high-potential keywords with search volume and difficulty metrics.</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="text"
              required
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="flex-1 px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="Enter keyword (e.g. best coffee beans)"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Search'}
              {!loading && <Search className="w-4 h-4" />}
            </button>
          </form>
        </div>

        {result && (
          <div className="space-y-8">
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-zinc-500">Search Volume</span>
                </div>
                <p className="text-3xl font-bold">{result.volume.toLocaleString()}</p>
                <p className="text-xs text-zinc-400 mt-2">Average monthly searches</p>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/20 rounded-xl flex items-center justify-center text-amber-600">
                    <BarChart2 className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-zinc-500">SEO Difficulty</span>
                </div>
                <div className="flex items-end gap-2">
                  <p className="text-3xl font-bold">{result.difficulty}</p>
                  <span className="text-sm font-medium text-zinc-400 mb-1">/ 100</span>
                </div>
                <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full mt-4 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      result.difficulty < 30 ? 'bg-emerald-500' : 
                      result.difficulty < 70 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${result.difficulty}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center text-emerald-600">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-zinc-500">CPC</span>
                </div>
                <p className="text-3xl font-bold">${result.cpc}</p>
                <p className="text-xs text-zinc-400 mt-2">Cost per click estimate</p>
              </div>
            </div>

            {/* Related Keywords Table */}
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="font-bold">Related Keywords</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-xs font-bold uppercase tracking-wider text-zinc-500">
                    <tr>
                      <th className="px-6 py-4">Keyword</th>
                      <th className="px-6 py-4">Volume</th>
                      <th className="px-6 py-4">Difficulty</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {result.relatedKeywords.map((kw: any, i: number) => (
                      <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium">{kw.keyword}</td>
                        <td className="px-6 py-4 text-sm">{kw.volume.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            kw.difficulty < 30 ? 'bg-emerald-50 text-emerald-600' : 
                            kw.difficulty < 70 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                          }`}>
                            {kw.difficulty}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-indigo-600 hover:underline text-xs font-bold">Analyze</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Long-tail Keywords */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="font-bold mb-4">Long-tail Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {result.longTailKeywords.map((kw: string, i: number) => (
                  <div key={i} className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer">
                    {kw}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
