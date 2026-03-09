import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 font-medium mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-zinc max-w-none">
          <p className="text-zinc-600 mb-6">Last updated: March 09, 2026</p>
          <h2 className="text-2xl font-bold mt-8 mb-4">1. Introduction</h2>
          <p className="mb-4 text-zinc-600">Welcome to SEO AI Tools. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">2. Information We Collect</h2>
          <p className="mb-4 text-zinc-600">We collect personal information that you provide to us such as name, address, contact information, passwords and security data, and payment information.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">3. How We Use Your Information</h2>
          <p className="mb-4 text-zinc-600">We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">4. Sharing Your Information</h2>
          <p className="mb-4 text-zinc-600">We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">5. Cookies and Other Tracking Technologies</h2>
          <p className="mb-4 text-zinc-600">We may use cookies and similar tracking technologies to access or store information.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">6. Security of Your Information</h2>
          <p className="mb-4 text-zinc-600">We use administrative, technical, and physical security measures to help protect your personal information.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">7. Contact Us</h2>
          <p className="mb-4 text-zinc-600">If you have questions or comments about this policy, you may email us at privacy@seoaitools.com.</p>
        </div>
      </div>
    </div>
  );
}
