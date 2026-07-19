import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ChevronRight,
  Copy,
  Check,
  Clock,
  BookOpen,
  AlertTriangle,
  CheckCircle,
  Info,
  ChevronDown,
  ChevronUp,
  FileText,
  List,
  Compass,
  ArrowLeft,
  ArrowRight,
  ShieldAlert,
  Play
} from 'lucide-react';
import { WIKI_CATEGORIES, WIKI_ARTICLES, WikiArticle } from '../data/wikiData';

interface WikiProps {
  onScrollTo: (id: string) => void;
  onGoToTeams: () => void;
}

export default function Wiki({ onScrollTo, onGoToTeams }: WikiProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState('memulai-bermain');
  const [activeArticleId, setActiveArticleId] = useState('cara-join-java');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const articleContainerRef = useRef<HTMLDivElement>(null);

  // Filter articles based on active category
  const categoryArticles = WIKI_ARTICLES.filter(art => art.categoryId === activeCategoryId);

  // Find the currently active article
  const activeArticle = WIKI_ARTICLES.find(art => art.id === activeArticleId) || WIKI_ARTICLES[0];

  // Auto scroll to top of article container when active article changes with a brief skeleton loading animation
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (articleContainerRef.current) {
        articleContainerRef.current.scrollTop = 0;
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [activeArticleId]);

  // Handle article scroll to update the Scroll Progress Bar
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const totalHeight = target.scrollHeight - target.clientHeight;
    if (totalHeight > 0) {
      const progress = (target.scrollTop / totalHeight) * 100;
      setScrollProgress(progress);
    } else {
      setScrollProgress(0);
    }
  };

  // Search filter matching titles, descriptions and section texts
  const searchResults = searchQuery
    ? WIKI_ARTICLES.filter(art => {
        const query = searchQuery.toLowerCase();
        const matchesTitle = art.title.toLowerCase().includes(query);
        const matchesDesc = art.description.toLowerCase().includes(query);
        const matchesSection = art.sections.some(s =>
          (s.title + (s.text || '')).toLowerCase().includes(query)
        );
        return matchesTitle || matchesDesc || matchesSection;
      })
    : [];

  const handleSearchSelect = (article: WikiArticle) => {
    setActiveCategoryId(article.categoryId);
    setActiveArticleId(article.id);
    setSearchQuery('');
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleSection = (sectionIndex: number) => {
    const key = `${activeArticleId}-${sectionIndex}`;
    setCollapsedSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Previous and Next article calculation
  const allCurrentCategoryArticles = WIKI_ARTICLES.filter(art => art.categoryId === activeArticle.categoryId);
  const currentIdx = allCurrentCategoryArticles.findIndex(art => art.id === activeArticle.id);
  const prevArticle = currentIdx > 0 ? allCurrentCategoryArticles[currentIdx - 1] : null;
  const nextArticle = currentIdx < allCurrentCategoryArticles.length - 1 ? allCurrentCategoryArticles[currentIdx + 1] : null;

  return (
    <div className="relative min-h-screen bg-[#050507] text-gray-200 pt-28 pb-16 selection:bg-blue-500/30">
      {/* Background radial glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Wiki Header Section */}
        <div className="text-center md:text-left mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">Pusat Panduan Resmi</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-black text-white tracking-tight">
              Ceres<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Wiki</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-400 mt-2 font-light max-w-2xl">
              Dokumentasi, tutorial, daftar command, panduan ekonomi, dan cara bermain terlengkap untuk melancarkan petualanganmu di CeresSMP.
            </p>
          </div>

          {/* Realtime Search Bar */}
          <div className="relative w-full md:w-80 shrink-0">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-500" />
              <input
                type="text"
                placeholder="Cari artikel panduan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-white/10 hover:border-blue-500/40 focus:border-blue-500 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 outline-none transition-all"
              />
            </div>

            {/* Search Suggestions Dropdown */}
            <AnimatePresence>
              {searchQuery && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-2 max-h-80 overflow-y-auto bg-black/95 border border-white/10 rounded-xl shadow-2xl z-50 p-2 backdrop-blur-xl"
                >
                  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest px-3 py-1.5 border-b border-white/5">
                    Hasil Pencarian ({searchResults.length})
                  </div>
                  {searchResults.length > 0 ? (
                    searchResults.map(art => (
                      <button
                        key={art.id}
                        onClick={() => handleSearchSelect(art)}
                        className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors flex flex-col gap-0.5 group"
                      >
                        <span className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {art.title}
                        </span>
                        <span className="text-xs text-gray-400 line-clamp-1 font-light">
                          {art.description}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="text-xs text-gray-500 text-center py-6">
                      Tidak menemukan panduan "{searchQuery}"
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Wiki Container: Sidebar Left, Article Workspace Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 1. STICKY SIDEBAR (KATEGORI & ARTIKEL) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 max-h-[calc(100vh-140px)] overflow-y-auto pr-2 flex flex-col gap-6">
            
            {/* Categories Selector */}
            <div className="bg-black/40 border border-white/10 rounded-2xl p-4 backdrop-blur-xl">
              <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3 px-1">Kategori Panduan</h3>
              <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
                {WIKI_CATEGORIES.map(cat => {
                  const isActive = activeCategoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveCategoryId(cat.id);
                        // Automatically set active article to the first article of the new category
                        const firstArt = WIKI_ARTICLES.find(art => art.categoryId === cat.id);
                        if (firstArt) setActiveArticleId(firstArt.id);
                      }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 shrink-0 lg:shrink text-left ${
                        isActive
                          ? 'bg-blue-500/10 border border-blue-500/30 text-white shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                          : 'bg-transparent border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span className="text-lg">{cat.icon}</span>
                      <span>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Current Category Articles Sub-navigation */}
            <div className="bg-black/40 border border-white/10 rounded-2xl p-4 backdrop-blur-xl">
              <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3 px-1">Daftar Artikel</h3>
              <div className="flex flex-col gap-1">
                {categoryArticles.map(art => {
                  const isActive = activeArticleId === art.id;
                  return (
                    <button
                      key={art.id}
                      onClick={() => setActiveArticleId(art.id)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm transition-all text-left ${
                        isActive
                          ? 'bg-white/5 text-white font-semibold border-l-2 border-blue-500 pl-4'
                          : 'text-gray-400 hover:text-white hover:bg-white/5 pl-3'
                      }`}
                    >
                      <span className="line-clamp-1">{art.title}</span>
                      <ChevronRight className={`w-4 h-4 text-gray-600 transition-transform ${isActive ? 'translate-x-1 text-blue-400' : ''}`} />
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* 2. MAIN WORKSPACE / ARTICLE VIEWER */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Breadcrumb Navigation */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-gray-500 bg-black/40 border border-white/10 rounded-xl px-4 py-3 backdrop-blur-md">
              <button onClick={() => { setActiveCategoryId('memulai-bermain'); setActiveArticleId('cara-join-java'); }} className="hover:text-blue-400 transition-colors">
                WIKI
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="uppercase text-gray-400">
                {WIKI_CATEGORIES.find(c => c.id === activeArticle.categoryId)?.name || 'Kategori'}
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white font-medium">{activeArticle.title}</span>
            </div>

            {/* Article Container Block */}
            <div
              ref={articleContainerRef}
              onScroll={handleScroll}
              className="relative rounded-3xl bg-black/40 border border-white/10 overflow-hidden backdrop-blur-xl flex flex-col min-h-[500px]"
            >
              {/* Scroll Progress Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-white/5 z-20">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-75"
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>

              {/* Loading Skeleton & Fade-In Transition */}
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <div className="p-8 sm:p-12 flex flex-col gap-6 animate-pulse w-full">
                    <div className="h-4 w-28 bg-white/10 rounded" />
                    <div className="h-10 w-3/4 bg-white/10 rounded" />
                    <div className="h-6 w-full bg-white/10 rounded mt-2" />
                    <div className="h-32 w-full bg-white/10 rounded mt-6" />
                    <div className="h-48 w-full bg-white/10 rounded mt-4" />
                  </div>
                ) : (
                  <motion.div
                    key={activeArticle.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 sm:p-10 md:p-12 flex flex-col gap-8 flex-grow"
                  >
                    
                    {/* Article Header Details */}
                    <div className="border-b border-white/10 pb-6 flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        {/* Difficulty Badge */}
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                          activeArticle.difficulty === 'Mudah'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : activeArticle.difficulty === 'Sedang'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}>
                          Kesulitan: {activeArticle.difficulty}
                        </span>
                        
                        {/* Read Time Badge */}
                        <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                          <Clock className="w-3.5 h-3.5" />
                          {activeArticle.readTime} baca
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3.5xl font-display font-black text-white tracking-tight">
                        {activeArticle.title}
                      </h2>
                      <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                        {activeArticle.description}
                      </p>
                    </div>

                    {/* Automatic Table of Contents Block */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-400 mb-1">
                        <List className="w-4 h-4 text-blue-400" />
                        Daftar Isi Otomatis
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {activeArticle.sections.map((sec, idx) => (
                          <a
                            key={idx}
                            href={`#section-${idx}`}
                            className="flex items-center gap-1 text-gray-400 hover:text-blue-400 transition-colors"
                          >
                            <ChevronRight className="w-3 h-3 text-blue-500/60" />
                            <span className="line-clamp-1">{sec.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Article Body Content Sections */}
                    <div className="flex flex-col gap-8">
                      {activeArticle.sections.map((sec, idx) => {
                        const sectionKey = `${activeArticle.id}-${idx}`;
                        const isCollapsed = collapsedSections[sectionKey] || false;

                        return (
                          <div
                            key={idx}
                            id={`section-${idx}`}
                            className="scroll-mt-24 border-b border-white/5 pb-8 last:border-0 last:pb-0 flex flex-col gap-4"
                          >
                            {/* Expand / Collapse Header Trigger */}
                            <div
                              onClick={() => toggleSection(idx)}
                              className="flex items-center justify-between cursor-pointer group"
                            >
                              <h3 className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-2">
                                <span className="text-blue-500/60 font-mono text-sm">#</span>
                                {sec.title}
                              </h3>
                              <button className="text-gray-500 group-hover:text-white transition-colors">
                                {isCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
                              </button>
                            </div>

                            {/* Section content (only show if not collapsed) */}
                            {!isCollapsed && (
                              <div className="flex flex-col gap-4 text-sm sm:text-base text-gray-300 leading-relaxed font-light">
                                {sec.text && <p>{sec.text}</p>}

                                {/* Render Steps List */}
                                {sec.steps && (
                                  <ol className="list-decimal pl-5 flex flex-col gap-2.5 text-gray-300 font-light">
                                    {sec.steps.map((step, sIdx) => (
                                      <li key={sIdx} className="pl-1">
                                        {step}
                                      </li>
                                    ))}
                                  </ol>
                                )}

                                {/* Render Copyable Single Command */}
                                {sec.command && (
                                  <div className="p-4 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between gap-4 font-mono text-xs sm:text-sm text-blue-300 relative overflow-hidden group/cmd">
                                    {/* Command Syntax Highlight Look */}
                                    <div className="flex items-center gap-2 select-all">
                                      <span className="text-purple-400">$</span>
                                      <span>{sec.command}</span>
                                    </div>
                                    <button
                                      onClick={() => handleCopy(sec.command!, `cmd-${idx}`)}
                                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white shrink-0 transition-colors"
                                    >
                                      {copiedId === `cmd-${idx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                                    </button>
                                  </div>
                                )}

                                {/* Render Commands List grouped */}
                                {sec.commandsList && (
                                  <div className="flex flex-col gap-3">
                                    {sec.commandsList.map((cmdObj, cIdx) => (
                                      <div
                                        key={cIdx}
                                        className="p-4 rounded-xl bg-black/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs sm:text-sm"
                                      >
                                        <div className="flex flex-col gap-1">
                                          <div className="flex items-center gap-2 text-blue-300 select-all">
                                            <span className="text-purple-400 font-black">/</span>
                                            <span>{cmdObj.cmd}</span>
                                          </div>
                                          <span className="text-xs text-gray-500 font-sans leading-tight">
                                            {cmdObj.desc}
                                          </span>
                                        </div>
                                        <button
                                          onClick={() => handleCopy(cmdObj.cmd, `lst-${idx}-${cIdx}`)}
                                          className="self-end sm:self-center p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white shrink-0 transition-colors"
                                        >
                                          {copiedId === `lst-${idx}-${cIdx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {/* Render Custom Informational Alerts */}
                                {sec.alert && (
                                  <div className={`p-4 rounded-xl border flex items-start gap-3.5 ${
                                    sec.alert.type === 'success'
                                      ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300'
                                      : sec.alert.type === 'warning'
                                      ? 'bg-amber-500/5 border-amber-500/20 text-amber-300'
                                      : 'bg-blue-500/5 border-blue-500/20 text-blue-300'
                                  }`}>
                                    {sec.alert.type === 'success' ? (
                                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                                    ) : sec.alert.type === 'warning' ? (
                                      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                                    ) : (
                                      <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                                    )}
                                    <div className="text-xs sm:text-sm font-light">
                                      {sec.alert.text}
                                    </div>
                                  </div>
                                )}

                                {/* Render Rich Tables */}
                                {sec.table && (
                                  <div className="overflow-x-auto rounded-xl border border-white/5 mt-2">
                                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                      <thead>
                                        <tr className="bg-white/[0.03] border-b border-white/10">
                                          {sec.table.headers.map((h, hIdx) => (
                                            <th key={hIdx} className="p-3 sm:p-4 font-mono text-gray-400 uppercase tracking-wider text-[10px]">
                                              {h}
                                            </th>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {sec.table.rows.map((row, rIdx) => (
                                          <tr key={rIdx} className="border-b border-white/5 hover:bg-white/[0.01] transition-colors">
                                            {row.map((cell, cIdx) => (
                                              <td key={cIdx} className="p-3 sm:p-4 font-light text-gray-300">
                                                {cell}
                                              </td>
                                            ))}
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Next / Previous Article Pagination buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 mt-6">
                      {prevArticle ? (
                        <button
                          onClick={() => setActiveArticleId(prevArticle.id)}
                          className="w-full sm:w-auto flex items-center gap-3 p-4 rounded-2xl bg-black/40 border border-white/10 hover:border-blue-500/30 hover:bg-black/60 transition-all text-left group"
                        >
                          <ArrowLeft className="w-5 h-5 text-blue-400 group-hover:-translate-x-1 transition-transform" />
                          <div className="flex flex-col">
                            <span className="text-[10px] font-mono text-gray-500 uppercase">Sebelumnya</span>
                            <span className="text-xs sm:text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{prevArticle.title}</span>
                          </div>
                        </button>
                      ) : (
                        <div className="hidden sm:block" />
                      )}

                      {nextArticle ? (
                        <button
                          onClick={() => setActiveArticleId(nextArticle.id)}
                          className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3 p-4 rounded-2xl bg-black/40 border border-white/10 hover:border-blue-500/30 hover:bg-black/60 transition-all text-right group self-end"
                        >
                          <div className="flex flex-col text-left sm:text-right">
                            <span className="text-[10px] font-mono text-gray-500 uppercase">Selanjutnya</span>
                            <span className="text-xs sm:text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{nextArticle.title}</span>
                          </div>
                          <ArrowRight className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" />
                        </button>
                      ) : (
                        <div className="hidden sm:block" />
                      )}
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sub-CTA: Discover Teams Page */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
                <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Ingin membangun persekutuan sendiri?</h4>
                  <p className="text-xs text-gray-400 mt-1 font-light">Pelajari sistem aliansi tim BetterTeams eksklusif di CeresSMP sekarang!</p>
                </div>
              </div>
              <button
                onClick={onGoToTeams}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors shrink-0"
              >
                Lihat Panduan Team
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
