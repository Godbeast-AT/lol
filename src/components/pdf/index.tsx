import React from 'react';
import { motion } from 'motion/react';
import { FileText, Eye, Download, Star, Clock, User, ShieldCheck } from 'lucide-react';
import { Button } from '../common';
import { PDF } from '../../types';

export const PDFCard = ({ pdf, onSelect }: { pdf: PDF, onSelect: (pdf: PDF) => void }) => (
  <motion.div
    whileHover={{ y: -8, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={() => onSelect(pdf)}
    className="glass-card group cursor-pointer overflow-hidden rounded-[32px] border border-white/10 bg-white/5 hover:bg-white/10 transition-all shadow-xl"
  >
    <div className="aspect-[3/4] relative overflow-hidden bg-white/5">
      <img 
        src={pdf.thumbnail_url || `https://picsum.photos/seed/${pdf.id}/400/600`} 
        alt={pdf.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
        <div className="flex items-center gap-2 text-white/90 text-sm font-medium">
          <Eye className="w-4 h-4" />
          <span>Quick Preview</span>
        </div>
      </div>
      <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white uppercase tracking-widest">
        {pdf.category}
      </div>
    </div>
    
    <div className="p-6 space-y-4">
      <div className="space-y-1">
        <h3 className="text-lg font-serif italic text-white/90 group-hover:text-white transition-colors line-clamp-1">{pdf.title}</h3>
        <p className="text-xs text-white/40 font-light italic line-clamp-2 leading-relaxed">{pdf.description}</p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white">
            {pdf.seller_name?.[0] || 'U'}
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-white/60 font-medium block">{pdf.seller_name}</span>
            <div className="flex items-center gap-1 text-[9px] text-white/30">
              <Star className="w-2.5 h-2.5 text-orange-400/60" />
              <span>{Number(pdf.rating).toFixed(1)}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xl font-light text-white/90 tracking-tighter">₹{pdf.price}</span>
        </div>
      </div>
    </div>
  </motion.div>
);

export const WatermarkOverlay = ({ text }: { text: string }) => (
  <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden flex flex-wrap items-center justify-center opacity-[0.03]">
    {Array.from({ length: 40 }).map((_, i) => (
      <div key={i} className="text-4xl font-bold text-white -rotate-45 p-12 whitespace-nowrap select-none">
        {text}
      </div>
    ))}
  </div>
);

export const PDFPreview = ({ pdf }: { pdf: PDF }) => (
  <div className="relative glass rounded-[40px] overflow-hidden aspect-[3/4] bg-white/5 border border-white/10 shadow-2xl">
    <WatermarkOverlay text="GHOSTY PREVIEW" />
    <img 
      src={pdf.thumbnail_url || `https://picsum.photos/seed/${pdf.id}/400/600`} 
      alt={pdf.title} 
      className="w-full h-full object-cover opacity-60 blur-[2px]"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-6 bg-black/20 backdrop-blur-[1px]">
      <div className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center border border-white/20">
        <ShieldCheck className="w-10 h-10 text-white/60" />
      </div>
      <div className="space-y-2">
        <h4 className="text-2xl font-serif italic text-white/90 tracking-tight">Protected Content</h4>
        <p className="text-sm text-white/40 font-light italic leading-relaxed">
          This is a high-quality academic resource. Purchase to unlock the full document and support the author.
        </p>
      </div>
      <Button variant="secondary" className="px-12 py-4">Unlock Full PDF</Button>
    </div>
  </div>
);
