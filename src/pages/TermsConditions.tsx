import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 font-medium mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
        <div className="prose prose-zinc max-w-none">
          <p className="text-zinc-600 mb-6">Last updated: March 09, 2026</p>
          <h2 className="text-2xl font-bold mt-8 mb-4">1. Agreement to Terms</h2>
          <p className="mb-4 text-zinc-600">These Terms of Use constitute a legally binding agreement made between you, whether personally or on behalf of an entity and SEO AI Tools, concerning your access to and use of the website.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">2. Intellectual Property Rights</h2>
          <p className="mb-4 text-zinc-600">Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site and the trademarks, service marks, and logos contained therein are owned or controlled by us or licensed to us.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">3. User Representations</h2>
          <p className="mb-4 text-zinc-600">By using the Site, you represent and warrant that all registration information you submit will be true, accurate, current, and complete.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">4. Prohibited Activities</h2>
          <p className="mb-4 text-zinc-600">You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">5. Modifications and Interruptions</h2>
          <p className="mb-4 text-zinc-600">We reserve the right to change, modify, or remove the contents of the Site at any time or for any reason at our sole discretion without notice.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">6. Governing Law</h2>
          <p className="mb-4 text-zinc-600">These Terms shall be governed by and defined following the laws of the United States.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">7. Contact Us</h2>
          <p className="mb-4 text-zinc-600">In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at terms@seoaitools.com.</p>
        </div>
      </div>
    </div>
  );
}
