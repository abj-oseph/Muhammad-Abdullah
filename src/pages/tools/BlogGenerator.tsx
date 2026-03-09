import { useState } from 'react';
import { Send, Copy, Sparkles, CheckCircle2, List, Layout } from 'lucide-react';
import Markdown from 'react-markdown';

export default function BlogGenerator() {
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/blog-generator', {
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
          <Sparkles className="w-6 h-6 text-indigo-600" />
          SEO Blog Generator
        </h1>
        <p className="text-zinc-500">Generate blog ideas, outlines, and full articles from a single keyword.</p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8">
          <form onSubmit={handleGenerate} className="flex gap-4">
            <input
              type="text"
              required
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="flex-1 px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              placeholder="Enter a keyword (e.g. digital marketing)"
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
          <div className="space-y-8">
            {/* Title Ideas */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Layout className="w-5 h-5 text-indigo-600" />
                Blog Title Ideas
              </h3>
              <div className="space-y-2">
                {result.titleIdeas.map((title: string, i: number) => (
                  <div key={i} className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg text-sm flex items-center justify-between group">
                    <span>{title}</span>
                    <button onClick={() => navigator.clipboard.writeText(title)} className="opacity-0 group-hover:opacity-100 p-1 hover:text-indigo-600 transition-all">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Outline */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <List className="w-5 h-5 text-indigo-600" />
                SEO Outline
              </h3>
              <div className="space-y-2">
                {result.outline.map((item: string, i: number) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <div className="w-5 h-5 bg-indigo-50 dark:bg-indigo-900/20 rounded flex items-center justify-center text-indigo-600 text-xs font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Article */}
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-800/50">
                <h3 className="font-bold">Full Blog Article</h3>
                <button onClick={() => navigator.clipboard.writeText(result.content)} className="p-2 text-zinc-500 hover:text-indigo-600 transition-all">
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 prose dark:prose-invert max-w-none">
                <div className="markdown-body">
                  <Markdown>{result.content}</Markdown>
                </div>
              </div>
            </div>

            {/* Keywords */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="text-lg font-bold mb-4">Target Keywords</h3>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((kw: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-medium">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
