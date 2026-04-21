import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  Download, 
  ArrowLeft, 
  User, 
  FileText, 
  ShieldCheck, 
  MessageSquare,
  ChevronRight,
  Share2,
  Heart,
  ShoppingCart,
  Sparkles
} from 'lucide-react';
import { PDF } from '../types';
import { Button } from './common';

interface PDFDetailProps {
  pdf: PDF;
  onBack: () => void;
  onBuy: () => void;
}

export default function PDFDetail({ pdf, onBack, onBuy }: PDFDetailProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'reviews'>('preview');

  return (
    <div className="flex flex-col h-full w-full p-12 text-white overflow-y-auto custom-scrollbar">
      <div className="max-w-6xl w-full mx-auto space-y-12">
        {/* Back Button */}
        <Button 
          variant="ghost"
          onClick={onBack}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors group p-0 h-auto"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Marketplace</span>
        </Button>

        <div className="grid lg:grid-cols-[1fr,400px] gap-12">
          {/* Left Column: Preview & Info */}
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-64 aspect-[3/4] glass rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img src={pdf.thumbnail_url} alt={pdf.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-orange-400 font-bold">
                    <Sparkles className="w-3 h-3" />
                    <span>Verified Resource</span>
                  </div>
                  <h1 className="text-4xl font-serif italic tracking-tight">{pdf.title}</h1>
                </div>
                
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="flex text-orange-400">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className={`w-4 h-4 ${i <= Math.floor(pdf.rating) ? 'fill-current' : ''}`} />
                      ))}
                    </div>
                    <span className="text-sm font-bold">{pdf.rating}</span>
                    <span className="text-sm text-white/40">({pdf.reviews?.length || 0} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <Download className="w-4 h-4" />
                    <span>{pdf.download_count} downloads</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <FileText className="w-4 h-4" />
                    <span>{pdf.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 glass rounded-2xl border border-white/5">
                  <img src={pdf.seller_avatar} alt={pdf.seller_name} className="w-12 h-12 rounded-full border border-white/10" referrerPolicy="no-referrer" />
                  <div>
                    <div className="text-sm text-white/40">Seller</div>
                    <div className="text-white font-bold flex items-center gap-2">
                      {pdf.seller_name}
                      <ShieldCheck className="w-4 h-4 text-blue-400" />
                    </div>
                  </div>
                  <Button variant="secondary" className="ml-auto px-4 py-2 rounded-xl text-xs font-bold transition-all h-auto">
                    Follow
                  </Button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="space-y-8">
              <div className="flex gap-8 border-b border-white/5">
                {['preview', 'reviews'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${activeTab === tab ? 'text-white' : 'text-white/40 hover:text-white/60'}`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-400" />
                    )}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'preview' ? (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold">Description</h3>
                      <p className="text-white/60 leading-relaxed italic font-light">
                        {pdf.description}
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold">Preview (First 3 Pages)</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="aspect-[3/4] glass rounded-xl border border-white/10 flex items-center justify-center relative group overflow-hidden">
                            <img src={pdf.thumbnail_url} alt="Preview" className="w-full h-full object-cover opacity-40 blur-[2px] group-hover:blur-0 transition-all duration-500" referrerPolicy="no-referrer" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-4xl font-serif italic text-white/20">Page {i}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    {pdf.reviews && pdf.reviews.length > 0 ? (
                      <div className="space-y-6">
                        {pdf.reviews.map(review => (
                          <div key={review.id} className="glass p-6 rounded-2xl border border-white/5 space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <img src={review.user_avatar} alt={review.user_name} className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
                                <div>
                                  <div className="text-white font-bold">{review.user_name}</div>
                                  <div className="text-[10px] text-white/30">{new Date(review.created_at).toLocaleDateString()}</div>
                                </div>
                              </div>
                              <div className="flex text-orange-400">
                                {[1,2,3,4,5].map(i => (
                                  <Star key={i} className={`w-3 h-3 ${i <= review.rating ? 'fill-current' : ''}`} />
                                ))}
                              </div>
                            </div>
                            <p className="text-white/60 text-sm leading-relaxed italic">"{review.comment}"</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 space-y-4">
                        <MessageSquare className="w-12 h-12 text-white/10 mx-auto" />
                        <p className="text-white/40">No reviews yet. Be the first to review!</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Purchase Card */}
          <aside className="space-y-6 sticky top-0 h-fit">
            <div className="glass-card p-8 rounded-[32px] border border-white/10 space-y-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-[60px] -z-10" />
              
              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Price</div>
                <div className="text-5xl font-serif italic text-white tracking-tighter">${pdf.price.toFixed(2)}</div>
              </div>

              <div className="space-y-3">
                <Button 
                  onClick={onBuy}
                  className="w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 group h-auto"
                >
                  <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Buy Now
                </Button>
                <Button 
                  variant="secondary"
                  className="w-full py-4 text-white border border-white/10 rounded-2xl font-bold text-lg transition-all backdrop-blur-sm flex items-center justify-center gap-2 h-auto"
                >
                  <Heart className="w-5 h-5" />
                  Add to Wishlist
                </Button>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <Download className="w-5 h-5 text-blue-400" />
                  <span>Instant Download</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <Share2 className="w-5 h-5 text-purple-400" />
                  <span>Share with Friends</span>
                </div>
              </div>
            </div>

            {/* Related PDFs */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest px-2">Related Resources</h3>
              <div className="space-y-4">
                {[1, 2].map(i => (
                  <div key={i} className="glass p-4 rounded-2xl border border-white/5 flex gap-4 hover:bg-white/5 transition-all cursor-pointer group">
                    <div className="w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                      <img src={`https://picsum.photos/seed/rel${i}/100/150`} alt="Related" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <h4 className="text-sm font-bold text-white truncate group-hover:text-orange-400 transition-colors">Creative Strategy Vol {i}</h4>
                      <div className="flex items-center gap-2 text-[10px] text-white/40">
                        <Star className="w-3 h-3 text-orange-400 fill-current" />
                        <span>4.5</span>
                        <span>•</span>
                        <span>$15.00</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
