import { useState } from 'react';
import { Languages, Send, CheckCircle2, AlertCircle, Copy, RotateCcw } from 'lucide-react';

export default function GrammarChecker() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/grammar-checker', {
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

  const applyCorrection = () => {
    if (result) setText(result.correctedText);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Languages className="w-6 h-6 text-indigo-600" />
          Grammar & Spelling Checker
        </h1>
        <p className="text-zinc-500">Fix grammar errors, spelling mistakes, and improve sentence structure.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-96 p-4 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none text-sm"
              placeholder="Paste your text here to check for errors..."
            />
            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  onClick={() => setText('')}
                  className="p-2 text-zinc-400 hover:text-red-600 transition-colors"
                  title="Clear text"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(text)}
                  className="p-2 text-zinc-400 hover:text-indigo-600 transition-colors"
                  title="Copy text"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={handleCheck}
                disabled={loading || !text.trim()}
                className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Checking...' : 'Check Grammar'}
                {!loading && <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          {result ? (
            <>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold">Errors Found</h3>
                  <span className="px-2 py-1 bg-red-50 text-red-600 rounded text-xs font-bold">{result.errors.length}</span>
                </div>
                
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                  {result.errors.length > 0 ? result.errors.map((err: any, i: number) => (
                    <div key={i} className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl border-l-4 border-red-500">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-bold text-red-600 line-through">{err.original}</span>
                        <ArrowRight className="w-3 h-3 text-zinc-400" />
                        <span className="text-sm font-bold text-emerald-600">{err.suggestion}</span>
                      </div>
                      <p className="text-xs text-zinc-500">{err.explanation}</p>
                    </div>
                  )) : (
                    <div className="text-center py-8">
                      <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                      <p className="font-bold">Perfect Grammar!</p>
                      <p className="text-xs text-zinc-500 mt-1">No errors were detected in your text.</p>
                    </div>
                  )}
                </div>

                {result.errors.length > 0 && (
                  <button
                    onClick={applyCorrection}
                    className="w-full mt-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                  >
                    Apply All Corrections
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
              <div className="w-10 h-10 bg-white dark:bg-zinc-900 rounded-xl flex items-center justify-center text-indigo-600 mb-4">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h4 className="font-bold mb-2">AI Proofreading</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Our AI doesn't just check spelling; it understands context to provide better suggestions for sentence structure and tone.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ArrowRight(props: any) {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
