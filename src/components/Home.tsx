import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Zap, 
  Brain, 
  Activity, 
  ArrowRight,
  CheckCircle2, 
  Ghost,
  Star,
  Download,
  ShieldCheck,
  TrendingUp,
  Search,
  CreditCard,
  FileText
} from 'lucide-react';
import { Button } from './common';
import { PDFCard } from './pdf';
import usePDFStore from '../store/pdfStore';

const Home = ({ onStart, onNavigateToMarketplace, onNavigateToUpload }: { onStart: () => void, onNavigateToMarketplace: () => void, onNavigateToUpload: () => void }) => {
  const { pdfs, fetchPDFs } = usePDFStore();

  useEffect(() => {
    fetchPDFs();
  }, [fetchPDFs]);

  const featuredPDFs = pdfs.slice(0, 3);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-24 space-y-32 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center space-y-8 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-orange-400 text-[10px] font-bold uppercase tracking-[0.2em]"
        >
          <Sparkles className="w-4 h-4" />
          <span>The Ultimate PDF Marketplace</span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-6xl md:text-8xl font-serif italic tracking-tight text-white leading-[1.1]"
        >
          Buy & Sell Expert <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-500">
            Knowledge Resources
          </span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-white/40 font-light italic leading-relaxed"
        >
          Ghosty is a curated marketplace for high-quality academic resources. From research papers 
          to expert guides, find exactly what you need or start selling your own 
          expertise today.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 pt-4"
        >
          <Button 
            onClick={onNavigateToMarketplace}
            variant="secondary"
            className="px-12 py-5 rounded-[20px] text-lg shadow-2xl shadow-orange-500/20"
          >
            Explore Marketplace
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button 
            onClick={onNavigateToUpload}
            variant="primary"
            className="px-12 py-5 rounded-[20px] text-lg"
          >
            Sell Your PDFs
          </Button>
        </motion.div>

        {/* Floating background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      </section>

      {/* Featured PDFs Section */}
      <section className="space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-4xl font-serif italic text-white/90 tracking-tight">Featured Resources</h2>
            <p className="text-sm text-white/40 font-light italic">Hand-picked high-quality content from our top scholars.</p>
          </div>
          <Button 
            variant="ghost"
            onClick={onNavigateToMarketplace}
            className="text-orange-400/60 hover:text-orange-400"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPDFs.map((pdf) => (
            <PDFCard key={pdf.id} pdf={pdf} onSelect={onNavigateToMarketplace} />
          ))}
          {featuredPDFs.length === 0 && (
            <div className="col-span-full py-20 text-center glass rounded-3xl border border-white/5">
              <p className="text-white/20 italic">No featured resources available yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-16 py-24 glass rounded-[64px] border border-white/10 p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 blur-[120px] -z-10" />
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif italic text-white/90 tracking-tight">How It Works</h2>
          <p className="text-sm text-white/40 font-light italic max-w-xl mx-auto">Getting started with Ghosty is simple, whether you're a buyer or a seller.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-12 relative">
          {[
            {
              title: "Discover",
              desc: "Browse our curated marketplace for the resources you need.",
              icon: Search,
              color: "text-cyan-400"
            },
            {
              title: "Verify",
              desc: "Our AI system ensures every PDF is high-quality and unique.",
              icon: ShieldCheck,
              color: "text-emerald-400"
            },
            {
              title: "Purchase",
              desc: "Secure checkout with multiple payment options.",
              icon: CreditCard,
              color: "text-orange-400"
            },
            {
              title: "Download",
              desc: "Get instant access to your watermarked PDF resources.",
              icon: FileText,
              color: "text-purple-400"
            }
          ].map((step, i) => (
            <div key={i} className="text-center space-y-6 relative group">
              <div className={`w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mx-auto border border-white/10 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/10 ${step.color}`}>
                <step.icon className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif italic text-white/90">{step.title}</h3>
                <p className="text-xs text-white/30 font-light italic leading-relaxed">{step.desc}</p>
              </div>
              {i < 3 && (
                <div className="hidden md:block absolute top-10 left-[calc(50%+60px)] w-[calc(100%-120px)] h-px bg-gradient-to-r from-white/10 to-transparent" />
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center pt-8">
          <Button 
            onClick={onNavigateToUpload}
            variant="primary"
            className="px-10 py-4 rounded-full"
          >
            Start Selling Your PDFs
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif italic text-white/90 tracking-tight">What Our Community Says</h2>
          <p className="text-sm text-white/40 font-light italic max-w-xl mx-auto">Join thousands of satisfied scholars and creators.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "David Wright",
              role: "Software Architect",
              comment: "The quality of technical PDFs here is unmatched. The AI verification really makes a difference in filtering out fluff.",
              avatar: "https://picsum.photos/seed/david/100/100"
            },
            {
              name: "Maria Garcia",
              role: "Digital Artist",
              comment: "Selling my design guides on Ghosty has been a game-changer. The points system keeps the community engaged and honest.",
              avatar: "https://picsum.photos/seed/maria/100/100"
            },
            {
              name: "James Wilson",
              role: "Student",
              comment: "Affordable, high-quality study resources. The instant download and watermarking give me peace of mind.",
              avatar: "https://picsum.photos/seed/james/100/100"
            }
          ].map((testimonial, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="glass-card p-8 space-y-6 border-white/10 bg-white/5 rounded-[40px]"
            >
              <div className="flex gap-1 text-orange-400/60">
                {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-white/70 italic font-light leading-relaxed">"{testimonial.comment}"</p>
              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                <div>
                  <div className="text-white font-medium">{testimonial.name}</div>
                  <div className="text-[10px] text-white/30 uppercase tracking-widest">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden rounded-[64px] bg-gradient-to-br from-orange-500/10 to-purple-500/10 border border-white/10 p-12 md:p-24 text-center space-y-10">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-6xl font-serif italic text-white/90 tracking-tight">Ready to Level Up?</h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg font-light italic">
            Join thousands of scholars who are already using Ghosty to share and 
            acquire knowledge. Start your journey today.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={onNavigateToMarketplace}
            variant="secondary"
            className="px-12 py-5 rounded-[20px] text-xl shadow-2xl"
          >
            Browse Marketplace
          </Button>
          <Button 
            onClick={onNavigateToUpload}
            variant="primary"
            className="px-12 py-5 rounded-[20px] text-xl"
          >
            Become a Seller
          </Button>
        </div>
        
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
      </section>

      {/* Footer */}
      <footer className="pt-24 pb-12 border-t border-white/5 grid md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Ghost className="w-8 h-8 text-white" />
            <span className="text-2xl font-medium tracking-tight text-white">Ghosty</span>
          </div>
          <p className="text-sm text-white/30 font-light italic leading-relaxed">
            Empowering the next generation of scholars and experts with intelligent academic tools.
          </p>
        </div>
        
        <div className="space-y-6">
          <h5 className="text-white font-medium text-sm uppercase tracking-[0.2em]">Marketplace</h5>
          <ul className="space-y-3 text-sm text-white/30 italic">
            <li className="hover:text-white transition-colors cursor-pointer" onClick={onNavigateToMarketplace}>All Resources</li>
            <li className="hover:text-white transition-colors cursor-pointer" onClick={onNavigateToMarketplace}>Featured</li>
            <li className="hover:text-white transition-colors cursor-pointer" onClick={onNavigateToMarketplace}>Top Scholars</li>
            <li className="hover:text-white transition-colors cursor-pointer" onClick={onNavigateToMarketplace}>New Arrivals</li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h5 className="text-white font-medium text-sm uppercase tracking-[0.2em]">Resources</h5>
          <ul className="space-y-3 text-sm text-white/30 italic">
            <li className="hover:text-white transition-colors cursor-pointer">Help Center</li>
            <li className="hover:text-white transition-colors cursor-pointer">Selling Guide</li>
            <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white transition-colors cursor-pointer">Terms of Service</li>
          </ul>
        </div>
        
        <div className="space-y-6">
          <h5 className="text-white font-medium text-sm uppercase tracking-[0.2em]">Connect</h5>
          <ul className="space-y-3 text-sm text-white/30 italic">
            <li className="hover:text-white transition-colors cursor-pointer">Twitter</li>
            <li className="hover:text-white transition-colors cursor-pointer">Discord</li>
            <li className="hover:text-white transition-colors cursor-pointer">GitHub</li>
            <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
          </ul>
        </div>
        
        <div className="col-span-full pt-16 text-center text-[10px] uppercase tracking-[0.3em] text-white/20">
          © 2026 Ghosty AI. Mentorship beyond boundaries.
        </div>
      </footer>
    </div>
  );
};

export default Home;
