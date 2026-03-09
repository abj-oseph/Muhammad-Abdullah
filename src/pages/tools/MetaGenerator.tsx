import { useState } from 'react';
import { Hash, Send, Copy, CheckCircle2, Globe, Search } from 'lucide-react';

export default function MetaGenerator() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/meta-generator', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ topic }),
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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Hash className="w-6 h-6 text-indigo-600" />
          Meta Tag Generator
        </h1>
        <p className="text-zinc-500">Generate SEO-friendly titles, descriptions, and keywords for your pages.</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8">
          <form onSubmit={handleGenerate} className="flex gap-4">
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="flex-1 px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="Enter page topic or keyword..."
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Generate'}
              {!loading && <Send className="w-4 h-4" />}
            </button>
          </form>
        </div>

        {result && (
          <div className="space-y-6">
            {/* Google Preview */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider mb-4">Google Search Preview</h3>
              <div className="max-w-xl">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-4 h-4 bg-zinc-100 rounded-full flex items-center justify-center">
                    <Globe className="w-2.5 h-2.5 text-zinc-400" />
                  </div>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400">https://example.com › {result.slug}</span>
                </div>
                <h4 className="text-xl text-blue-700 dark:text-blue-400 hover:underline cursor-pointer mb-1">{result.title}</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">{result.description}</p>
              </div>
            </div>

            {/* Tags List */}
            <div className="grid grid-cols-1 gap-4">
              <TagCard label="SEO Title" value={result.title} onCopy={() => copyToClipboard(result.title)} />
              <TagCard label="Meta Description" value={result.description} onCopy={() => copyToClipboard(result.description)} />
              <TagCard label="URL Slug" value={result.slug} onCopy={() => copyToClipboard(result.slug)} />
              
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-zinc-500">Keywords</span>
                  <button onClick={() => copyToClipboard(result.keywords.join(', '))} className="text-indigo-600 hover:text-indigo-700 transition-colors">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.keywords.map((kw: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-xs font-medium">
                      {kw}
                    </span>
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

function TagCard({ label, value, onCopy }: any) {
  return (
    <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold text-zinc-500">{label}</span>
        <button onClick={onCopy} className="text-indigo-600 hover:text-indigo-700 transition-colors">
          <Copy className="w-4 h-4" />
        </button>
      </div>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}
