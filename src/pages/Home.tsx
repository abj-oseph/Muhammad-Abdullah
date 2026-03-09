import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Search, 
  FileText, 
  BarChart3, 
  ShieldCheck, 
  Globe,
  Twitter,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Users,
  MessageSquare,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: FileText,
    title: "AI Article Writer",
    description: "Generate high-quality, SEO-optimized articles in seconds with advanced AI models."
  },
  {
    icon: BarChart3,
    title: "Domain Analysis",
    description: "Check DA, DR, spam score, and backlink profiles for any domain instantly."
  },
  {
    icon: Search,
    title: "Keyword Research",
    description: "Discover high-volume, low-competition keywords to boost your search rankings."
  },
  {
    icon: ShieldCheck,
    title: "Plagiarism Checker",
    description: "Ensure your content is 100% original with our deep-scanning plagiarism tool."
  }
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for beginners and small projects.",
    features: ["5 AI Articles / mo", "Basic Keyword Research", "Domain Analysis (3/day)", "Community Support"],
    cta: "Start Free",
    popular: false
  },
  {
    name: "Pro",
    price: "$49",
    description: "For serious content creators and SEOs.",
    features: ["Unlimited Articles", "Advanced Keyword Data", "Unlimited Domain Checks", "Priority Support", "API Access"],
    cta: "Go Pro",
    popular: true
  },
  {
    name: "Enterprise",
    price: "$199",
    description: "Custom solutions for large agencies.",
    features: ["Custom AI Training", "Dedicated Account Manager", "White-label Reports", "Bulk Processing", "SLA Guarantee"],
    cta: "Contact Sales",
    popular: false
  }
];

const teamMembers = [
  {
    name: "Alex Rivera",
    role: "Founder & CEO",
    image: "https://picsum.photos/seed/ai-ceo/400/400"
  },
  {
    name: "Sarah Chen",
    role: "Head of AI",
    image: "https://picsum.photos/seed/ai-engineer/400/400"
  },
  {
    name: "Marcus Thorne",
    role: "SEO Specialist",
    image: "https://picsum.photos/seed/ai-specialist/400/400"
  }
];

export default function Home() {
  return (
    <div className="bg-white text-zinc-900 scroll-smooth">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">S</div>
            <span>SEO AI Tools</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#team" className="hover:text-indigo-600 transition-colors">Team</a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-zinc-600 hover:text-indigo-600">Login</Link>
            <Link to="/signup" className="px-4 py-2 bg-indigo-600 text-white rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors">Get Started</Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6 inline-block">
              The Ultimate SEO Powerhouse
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-[1.1]">
              Rank Higher with <span className="text-indigo-600">AI-Powered</span> SEO Tools
            </h1>
            <p className="text-xl text-zinc-600 mb-10 max-w-2xl mx-auto">
              Generate articles, analyze domains, and research keywords with the most advanced AI-driven SEO platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group">
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-zinc-100 text-zinc-900 rounded-full font-semibold hover:bg-zinc-200 transition-all">
                Explore Tools
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            className="mt-20 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="absolute inset-0 bg-indigo-600/20 blur-[120px] rounded-full -z-10"></div>
            <img 
              src="https://picsum.photos/seed/digital-analytics-dashboard/1200/800" 
              alt="Advanced SEO Analytics Dashboard" 
              className="rounded-2xl shadow-2xl border border-zinc-200 mx-auto"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to dominate SERPs</h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">Our tools are built on top of the latest AI models and real-time search data to give you the edge.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-zinc-100 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-6">
              <Info className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Redefining SEO with Artificial Intelligence</h2>
            <p className="text-zinc-600 mb-6 leading-relaxed">
              SEO AI Tools was founded with a simple mission: to make high-level SEO accessible to everyone. We believe that small businesses and individual creators should have the same power as large agencies.
            </p>
            <p className="text-zinc-600 mb-8 leading-relaxed">
              Our platform combines cutting-edge LLMs with real-time search engine data to provide insights that were previously impossible to get without a team of experts.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                <span className="font-medium">Real-time Data</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                <span className="font-medium">AI-First Design</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                <span className="font-medium">Global Reach</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                <span className="font-medium">24/7 Support</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/seo-optimization-tech/800/600" 
              alt="AI-Driven Search Engine Optimization Technology" 
              className="rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-zinc-100 hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl">99%</div>
                <div>
                  <p className="font-bold">Accuracy Rate</p>
                  <p className="text-xs text-zinc-500">In content generation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">Choose the plan that fits your needs. No hidden fees, cancel anytime.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, idx) => (
              <div key={idx} className={`bg-white p-8 rounded-3xl border ${plan.popular ? 'border-indigo-600 ring-4 ring-indigo-50' : 'border-zinc-200'} relative`}>
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold">MOST POPULAR</span>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-zinc-500">/mo</span>
                </div>
                <p className="text-zinc-600 text-sm mb-8">{plan.description}</p>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/signup" 
                  className={`block w-full py-3 text-center rounded-xl font-bold transition-all ${
                    plan.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Users className="w-8 h-8 text-indigo-600" />
              Meet the Team
            </h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">The humans behind the AI, dedicated to your success.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="text-center group">
                <div className="relative mb-6 inline-block">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-xl group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 rounded-full border-2 border-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity scale-110"></div>
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-indigo-600 font-medium text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Get in Touch</h2>
            <p className="text-zinc-400 mb-10 leading-relaxed">
              Have questions about our tools or need a custom solution? Our team is here to help you 24/7.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-indigo-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Email us at</p>
                  <p className="font-bold">support@seoaitools.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-indigo-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Call us at</p>
                  <p className="font-bold">+1 (555) 000-0000</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-indigo-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Visit us at</p>
                  <p className="font-bold">Pakistan 3800 Faisalabad</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-3xl text-zinc-900">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 h-32 resize-none" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                Send Message
                <MessageSquare className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold mb-2">10M+</div>
            <div className="text-indigo-100 text-sm">Keywords Tracked</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">500K+</div>
            <div className="text-indigo-100 text-sm">Articles Generated</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">50K+</div>
            <div className="text-indigo-100 text-sm">Happy Users</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">99.9%</div>
            <div className="text-indigo-100 text-sm">Uptime</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 font-bold text-xl tracking-tight mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">S</div>
                <span>SEO AI Tools</span>
              </div>
              <p className="text-zinc-500 max-w-sm mb-6 leading-relaxed">
                The world's most advanced AI-powered SEO platform. Helping you rank higher and grow faster with data-driven insights.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-600 hover:bg-indigo-600 hover:text-white transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-600 hover:bg-indigo-600 hover:text-white transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-zinc-100 rounded-full flex items-center justify-center text-zinc-600 hover:bg-indigo-600 hover:text-white transition-all">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#about" className="hover:text-indigo-600 transition-colors">About Us</a></li>
                <li><a href="#team" className="hover:text-indigo-600 transition-colors">Our Team</a></li>
                <li><a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
                <li><a href="https://google.com" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">Google Search</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><Link to="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
                <li><Link to="/disclaimer" className="hover:text-indigo-600 transition-colors">Disclaimer</Link></li>
                <li><a href="#contact" className="hover:text-indigo-600 transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-400">
            <p>© 2026 SEO AI Tools. All rights reserved.</p>
            <p>Built with AI for the future of Search.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

