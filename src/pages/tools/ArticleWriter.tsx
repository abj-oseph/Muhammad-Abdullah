import { useState } from 'react';
import { Send, Copy, Download, Sparkles, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import Markdown from 'react-markdown';

export default function ArticleWriter() {
  const [topic, setTopic] = useState('');
  const [keyword, setKeyword] = useState('');
  const [wordCount, setWordCount] = useState('1000');
  const [tone, setTone] = useState('Professional');
  const [loading, setLoading] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [featuredImage, setFeaturedImage] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [animating, setAnimating] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeaturedImage(null);
    setVideoUrl(null);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/article-writer', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ topic, keyword, wordCount, tone }),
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

  const animateImage = async () => {
    if (!featuredImage) return;
    setAnimating(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/generate-video', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          imageBase64: featuredImage,
          prompt: `Cinematic animation of this image for an article about ${topic}`
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setVideoUrl(data.videoUrl);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAnimating(false);
    }
  };

  const generateImage = async () => {
    if (!result) return;
    setGeneratingImage(true);
    const token = localStorage.getItem('token');
    try {
      const res = await fetch('/api/tools/generate-image', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ prompt: `A high-quality, professional featured image for an article titled: "${result.title}". Style: Modern, clean, business-oriented.` }),
      });
      const data = await res.json();
      if (res.ok) {
        setFeaturedImage(data.imageUrl);
      } else {
        alert(data.error);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingImage(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    const text = `${result.title}\n\n${result.introduction}\n\n${result.body}\n\n${result.conclusion}`;
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-600" />
          AI Article Writer
        </h1>
        <p className="text-zinc-500">Generate high-quality, SEO-optimized articles in seconds.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm sticky top-24">
            <form onSubmit={handleGenerate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Article Topic</label>
                <textarea
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none h-24"
                  placeholder="e.g. The Future of Remote Work in 2024"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Primary Keyword</label>
                <input
                  type="text"
                  required
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="e.g. remote work trends"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Word Count</label>
                  <select
                    value={wordCount}
                    onChange={(e) => setWordCount(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  >
                    <option value="500">500 words</option>
                    <option value="1000">1000 words</option>
                    <option value="2000">2000 words</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Tone</label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  >
                    <option value="Professional">Professional</option>
                    <option value="Casual">Casual</option>
                    <option value="SEO">SEO Optimized</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Generating...' : 'Generate Article'}
                {!loading && <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>

        {/* Result Area */}
        <div className="lg:col-span-2">
          {result ? (
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-800/50">
                <div className="flex items-center gap-2 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-5 h-5" />
                  Article Generated Successfully
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={copyToClipboard}
                    className="p-2 text-zinc-500 hover:text-indigo-600 hover:bg-white dark:hover:bg-zinc-800 rounded-lg transition-all"
                    title="Copy to clipboard"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                  <button 
                    className="p-2 text-zinc-500 hover:text-indigo-600 hover:bg-white dark:hover:bg-zinc-800 rounded-lg transition-all"
                    title="Download as PDF"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-8 prose dark:prose-invert max-w-none">
                <h1 className="text-3xl font-bold mb-6">{result.title}</h1>
                
                {videoUrl ? (
                  <video 
                    src={videoUrl} 
                    controls 
                    autoPlay 
                    loop 
                    className="w-full aspect-video object-cover rounded-xl mb-8 shadow-lg"
                  />
                ) : featuredImage ? (
                  <div className="relative group mb-8">
                    <img 
                      src={featuredImage} 
                      alt="Featured" 
                      className="w-full aspect-video object-cover rounded-xl shadow-lg"
                      referrerPolicy="no-referrer"
                    />
                    <button
                      onClick={animateImage}
                      disabled={animating}
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-2 rounded-xl"
                    >
                      <Sparkles className="w-8 h-8" />
                      <span className="font-bold">{animating ? 'Animating...' : 'Animate with Veo'}</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={generateImage}
                    disabled={generatingImage}
                    className="w-full aspect-video border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl mb-8 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-indigo-600 hover:border-indigo-600 transition-all group"
                  >
                    <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 transition-colors">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium">{generatingImage ? 'Generating Image...' : 'Generate Featured Image'}</span>
                  </button>
                )}

                <div className="text-zinc-600 dark:text-zinc-400 mb-8 italic">
                  {result.introduction}
                </div>
                <div className="markdown-body">
                  <Markdown>{result.body}</Markdown>
                </div>
                <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800">
                  <h3 className="text-xl font-bold mb-4">Conclusion</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">{result.conclusion}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] bg-zinc-100/50 dark:bg-zinc-800/20 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl flex flex-col items-center justify-center text-zinc-400 p-12 text-center">
              <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">Ready to write?</h3>
              <p className="max-w-xs">Fill in the details on the left and click generate to create your SEO optimized article.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
