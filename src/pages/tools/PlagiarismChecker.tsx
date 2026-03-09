import { useState } from 'react';
import { ShieldCheck, Send, AlertCircle, CheckCircle2, Globe, ExternalLink } from 'lucide-react';

export default function PlagiarismChecker() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (text.length < 50) return alert('Please enter at least 50 characters.');
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/plagiarism-checker', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text }),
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
          <ShieldCheck className="w-6 h-6 text-indigo-600" />
          Plagiarism Checker
        </h1>
        <p className="text-zinc-500">Check your content for originality and find duplicate sources.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-96 p-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none text-sm"
              placeholder="Paste your article here (min 50 characters)..."
            />
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-zinc-500">{text.length} characters</span>
              <button
                onClick={handleCheck}
                disabled={loading || text.length < 50}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Checking...' : 'Check Plagiarism'}
                {!loading && <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {result && (
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="font-bold mb-4">Analysis Result</h3>
              <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl leading-relaxed text-sm">
                {result.highlightedText.map((part: any, i: number) => (
                  <span 
                    key={i} 
                    className={part.isDuplicate ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-0.5 rounded' : ''}
                  >
                    {part.text}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1 space-y-6">
          {result ? (
            <>
              {/* Score Card */}
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm text-center">
                <div className="relative inline-flex items-center justify-center mb-6">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="58"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-zinc-100 dark:text-zinc-800"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="58"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={364.4}
                      strokeDashoffset={364.4 - (364.4 * result.originalityPercentage) / 100}
                      className={result.originalityPercentage > 80 ? 'text-emerald-500' : result.originalityPercentage > 50 ? 'text-amber-500' : 'text-red-500'}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-bold">{result.originalityPercentage}%</span>
                    <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Original</span>
                  </div>
                </div>
                <h4 className="font-bold text-lg">
                  {result.originalityPercentage > 80 ? 'Excellent Originality!' : result.originalityPercentage > 50 ? 'Fair Content' : 'High Plagiarism Detected'}
                </h4>
              </div>

              {/* Sources */}
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-indigo-600" />
                  Similar Sources
                </h3>
                <div className="space-y-3">
                  {result.duplicateSources.map((source: any, i: number) => (
                    <div key={i} className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-100 dark:border-zinc-700">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-red-600">{source.percentage}% Match</span>
                        <a href={source.url} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-indigo-600 transition-colors">
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">{source.url}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
              <div className="w-10 h-10 bg-white dark:bg-zinc-900 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h4 className="font-bold mb-2">How it works</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Paste your content and our AI will scan billions of web pages to find matching text and similar sources.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
