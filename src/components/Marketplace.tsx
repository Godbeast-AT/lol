import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  Star, 
  Download, 
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  X,
  Heart,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { PDF } from '../types';
import { Button } from './common';
import { SearchBar, FilterPanel, PDFGrid, PaginationNav } from './marketplace';
import usePDFStore from '../store/pdfStore';
import { useEffect } from 'react';

interface MarketplaceProps {
  onSelectPDF: (pdf: PDF) => void;
  onNavigateToUpload: () => void;
}

export default function Marketplace({ onSelectPDF, onNavigateToUpload }: MarketplaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100);
  const [sortBy, setSortBy] = useState<'rating' | 'downloads' | 'price'>('rating');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const { pdfs, fetchPDFs, isLoading } = usePDFStore();

  useEffect(() => {
    fetchPDFs({
      category: selectedCategory,
      minRating,
      maxPrice,
      search: searchQuery
    });
  }, [selectedCategory, minRating, maxPrice, searchQuery]);

  const itemsPerPage = 8;

  const categories = useMemo(() => {
    return [
      'Research Papers',
      'Study Notes',
      'Case Studies',
      'Project Reports',
      'Thesis & Dissertations',
      'Course Materials',
      'Academic Guides'
    ];
  }, []);

  const filteredPDFs = useMemo(() => {
    return [...pdfs].sort((a, b) => {
      if (sortBy === 'rating') return (Number(b.rating) || 0) - (Number(a.rating) || 0);
      if (sortBy === 'downloads') return (b.download_count || 0) - (a.download_count || 0);
      if (sortBy === 'price') return a.price - b.price;
      return 0;
    });
  }, [pdfs, sortBy]);

  const totalPages = Math.ceil(filteredPDFs.length / itemsPerPage);
  const paginatedPDFs = filteredPDFs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="flex flex-col min-h-screen w-full p-6 md:p-12 text-white bg-[#020202]">
      <div className="max-w-7xl w-full mx-auto space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-bold"
          >
            <Sparkles className="w-4 h-4" />
            <span>Premium Academic Resources</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-serif italic tracking-tight text-white"
          >
            Ghosty Marketplace
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-xl font-light italic max-w-2xl mx-auto"
          >
            Discover high-quality research papers, study notes, and academic projects from top creators worldwide.
          </motion.p>
        </div>

        {/* Search & Actions */}
        <div className="space-y-8">
          <SearchBar onSearch={setSearchQuery} />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4">
            <FilterPanel 
              categories={categories} 
              selectedCategory={selectedCategory} 
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }} 
            />
            
            <div className="flex items-center gap-4">
              <Button 
                variant="secondary"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:border-white/30 bg-white/5"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span>Advanced Filters</span>
              </Button>
              <Button 
                onClick={onNavigateToUpload}
                className="flex items-center gap-2 px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-bold transition-all shadow-xl shadow-orange-500/20 group whitespace-nowrap"
              >
                <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Sell Your PDF</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Advanced Filters Drawer */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                    <Star className="w-4 h-4 text-orange-400" />
                    Minimum Rating
                  </h3>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setMinRating(rating === minRating ? 0 : rating)}
                        className={`flex-1 py-2 rounded-xl border transition-all text-sm font-bold ${minRating >= rating ? 'bg-orange-500/20 border-orange-500/50 text-orange-400' : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'}`}
                      >
                        {rating}+
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                    <ArrowUpDown className="w-4 h-4 text-purple-400" />
                    Max Price: ${maxPrice}
                  </h3>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    step="5"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full accent-orange-500 h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/30 font-bold">
                    <span>$0</span>
                    <span>$100+</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                    <Filter className="w-4 h-4 text-blue-400" />
                    Sort By
                  </h3>
                  <div className="flex gap-2">
                    {[
                      { id: 'rating', label: 'Best Rated' },
                      { id: 'downloads', label: 'Popular' },
                      { id: 'price', label: 'Price' }
                    ].map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setSortBy(option.id as any)}
                        className={`flex-1 px-4 py-2 rounded-xl border transition-all text-xs font-bold ${sortBy === option.id ? 'bg-white/10 border-white/20 text-white' : 'bg-transparent border-white/5 text-white/40 hover:text-white/60'}`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PDF Grid */}
        <div className="space-y-12">
          {paginatedPDFs.length > 0 ? (
            <PDFGrid pdfs={paginatedPDFs} onSelectPDF={onSelectPDF} />
          ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center space-y-6">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-white/10 border border-white/5">
                <Search className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">No resources found</h3>
                <p className="text-white/40 max-w-md mx-auto">We couldn't find any PDFs matching your current filters. Try broadening your search.</p>
              </div>
              <Button 
                variant="secondary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setMinRating(0);
                  setMaxPrice(100);
                }}
                className="rounded-full px-8"
              >
                Clear all filters
              </Button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <PaginationNav 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage} 
            />
          )}
        </div>
      </div>
    </div>
  );
}
