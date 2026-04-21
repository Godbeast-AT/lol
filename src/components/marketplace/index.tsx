import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, SlidersHorizontal, ChevronLeft, ChevronRight, Grid, List, Sparkles } from 'lucide-react';
import { Button, Input } from '../common';
import { PDFCard } from '../pdf';
import { PDF } from '../../types';

export const SearchBar = ({ onSearch }: { onSearch: (query: string) => void }) => (
  <div className="relative group w-full max-w-2xl mx-auto">
    <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-purple-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative flex items-center gap-2">
      <div className="relative flex-1">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors" />
        <input
          type="text"
          placeholder="Search for research papers, notes, or projects..."
          onChange={(e) => onSearch(e.target.value)}
          className="w-full glass-input py-6 pl-16 pr-8 text-lg placeholder:text-white/20 focus:outline-none transition-all border-white/10 focus:border-white/30 rounded-[32px] shadow-2xl"
        />
      </div>
      <Button variant="secondary" className="px-8 py-6 rounded-[32px] shadow-xl">
        <Sparkles className="w-5 h-5" />
        <span>Ghosty Search</span>
      </Button>
    </div>
  </div>
);

export const FilterPanel = ({ 
  categories, 
  selectedCategory, 
  onSelectCategory 
}: { 
  categories: string[], 
  selectedCategory: string, 
  onSelectCategory: (cat: string) => void 
}) => (
  <div className="flex items-center gap-3 overflow-x-auto pb-4 custom-scrollbar no-scrollbar">
    <button
      onClick={() => onSelectCategory('All')}
      className={`px-6 py-2.5 rounded-full transition-all whitespace-nowrap border ${
        selectedCategory === 'All' 
        ? 'bg-white/20 text-white border-white/30 shadow-lg' 
        : 'text-white/40 hover:text-white/80 border-white/5 hover:bg-white/5'
      }`}
    >
      All Resources
    </button>
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => onSelectCategory(cat)}
        className={`px-6 py-2.5 rounded-full transition-all whitespace-nowrap border ${
          selectedCategory === cat 
          ? 'bg-white/20 text-white border-white/30 shadow-lg' 
          : 'text-white/40 hover:text-white/80 border-white/5 hover:bg-white/5'
        }`}
      >
        {cat}
      </button>
    ))}
  </div>
);

export const PDFGrid = ({ pdfs, onSelectPDF }: { pdfs: PDF[], onSelectPDF: (pdf: PDF) => void }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
    {pdfs.map((pdf) => (
      <PDFCard key={pdf.id} pdf={pdf} onSelect={onSelectPDF} />
    ))}
  </div>
);

export const PaginationNav = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}: { 
  currentPage: number, 
  totalPages: number, 
  onPageChange: (page: number) => void 
}) => (
  <div className="flex items-center justify-center gap-4 py-12">
    <Button 
      variant="ghost" 
      onClick={() => onPageChange(currentPage - 1)} 
      disabled={currentPage === 1}
      className="w-12 h-12 p-0 rounded-full"
    >
      <ChevronLeft className="w-6 h-6" />
    </Button>
    
    <div className="flex items-center gap-2">
      {Array.from({ length: totalPages }).map((_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          className={`w-10 h-10 rounded-full transition-all text-sm font-medium ${
            currentPage === i + 1 
            ? 'bg-white/20 text-white border border-white/30 shadow-lg' 
            : 'text-white/40 hover:text-white/80 hover:bg-white/5'
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>

    <Button 
      variant="ghost" 
      onClick={() => onPageChange(currentPage + 1)} 
      disabled={currentPage === totalPages}
      className="w-12 h-12 p-0 rounded-full"
    >
      <ChevronRight className="w-6 h-6" />
    </Button>
  </div>
);
