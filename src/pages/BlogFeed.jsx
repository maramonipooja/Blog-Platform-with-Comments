import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, SlidersHorizontal, BookOpen, RotateCcw, Flame } from 'lucide-react';
import { BlogCard } from '../components/Card';

export default function BlogFeed({ posts = [], users = [], bookmarks = [], onBookmarkToggle, onLike, onSelectPage, filterParams = {} }) {
  const [searchTerm, setSearchTerm] = useState(filterParams.search || '');
  const [activeCategory, setActiveCategory] = useState(filterParams.category || 'all');
  const [sortBy, setSortBy] = useState('date'); // date, claps, views
  const [visibleCount, setVisibleCount] = useState(4); // infinite scroll mock
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    if (filterParams.search) setSearchTerm(filterParams.search);
    if (filterParams.category) setActiveCategory(filterParams.category);
  }, [filterParams]);

  // Reset infinite scroll view when search or category changes
  useEffect(() => {
    setVisibleCount(4);
  }, [searchTerm, activeCategory, sortBy]);

  // Categories list
  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'tech', name: 'Technology' },
    { id: 'design', name: 'Design & UX' },
    { id: 'ai', name: 'Artificial Intelligence' },
    { id: 'programming', name: 'Programming' },
    { id: 'career', name: 'Career & SaaS' }
  ];

  // Filter posts
  const filteredPosts = posts
    .filter(p => p.status === 'published')
    .filter(p => {
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchCategory && matchSearch;
    });

  // Sort posts
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'claps') return b.likes - a.likes;
    if (sortBy === 'views') return b.views - a.views;
    return new Date(b.publishedAt) - new Date(a.publishedAt);
  });

  const displayPosts = sortedPosts.slice(0, visibleCount);
  const hasMore = sortedPosts.length > visibleCount;

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => prev + 4);
      setLoadingMore(false);
    }, 1200);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setActiveCategory('all');
    setSortBy('date');
  };

  // Skeleton screen mockup
  const SkeletonCard = () => (
    <div className="glass rounded-3xl border border-slate-200/50 dark:border-slate-800/40 p-6 flex flex-col gap-4 animate-pulse h-[400px]">
      <div className="aspect-video w-full rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-2/3 mt-2" />
      <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-full" />
      <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded w-full mt-2" />
      <div className="h-px bg-slate-200 dark:bg-slate-800 mt-4" />
      <div className="flex justify-between items-center mt-2">
        <div className="flex gap-2 items-center">
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="w-16 h-3 bg-slate-200 dark:bg-slate-800 rounded" />
        </div>
        <div className="w-10 h-3 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-16 text-left">
      
      {/* Title */}
      <div className="mb-10 text-center md:text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-purple bg-brand-purple/10 px-3 py-1 rounded-full border border-brand-purple/20">The Grid Spectrum</span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mt-3">Explore Articles</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
          Dive into peer-reviewed engineering deep-dives, beautiful UI breakdowns, and dynamic CSS layouts.
        </p>
      </div>

      {/* Control panel (Search & Sort) */}
      <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <input
            type="text"
            placeholder="Search article titles, keywords, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl pl-11 pr-4 py-3 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white font-semibold"
          />
          <Search className="w-4.5 h-4.5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Sort and Actions */}
        <div className="flex gap-3 w-full md:w-auto shrink-0 justify-end">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 px-3 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <SlidersHorizontal className="w-4 h-4 text-brand-purple" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none text-slate-700 dark:text-slate-350 focus:outline-none font-bold"
            >
              <option value="date">Latest Stories</option>
              <option value="claps">Most Popular</option>
              <option value="views">Most Viewed</option>
            </select>
          </div>
          
          {(searchTerm || activeCategory !== 'all') && (
            <button
              onClick={handleResetFilters}
              className="p-2.5 rounded-2xl hover:bg-slate-200/40 dark:hover:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              title="Reset all filters"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Category Chips Bar */}
      <div className="flex gap-2.5 overflow-x-auto pb-4 mb-8 -mx-4 px-4 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all shrink-0 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-brand-purple to-brand-blue border-brand-purple/20 text-white shadow-md shadow-purple-500/10 scale-103'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 text-slate-650 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-750'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid of articles */}
      {displayPosts.length === 0 ? (
        <div className="text-center py-20 glass border border-dashed border-slate-200 dark:border-slate-850 rounded-[2.5rem] shadow-sm max-w-2xl mx-auto">
          <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-4 opacity-50" />
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">No stories match your criteria</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-2 leading-relaxed">
            We couldn't find any articles matching "<strong>{searchTerm || activeCategory}</strong>". Try resetting the search or category filter.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-3 bg-brand-purple text-white rounded-xl text-xs font-bold mt-6 shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {displayPosts.map(post => {
              const author = users.find(u => u.id === post.authorId);
              return (
                <BlogCard
                  key={post.id}
                  post={post}
                  author={author}
                  isBookmarked={bookmarks.includes(post.id)}
                  onBookmarkToggle={onBookmarkToggle}
                  onLike={onLike}
                  onSelectPage={onSelectPage}
                />
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Infinite Scroll Mock Loader */}
      {hasMore && (
        <div className="text-center mt-12">
          {loadingMore ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-left">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : (
            <button
              onClick={handleLoadMore}
              className="px-6 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-xs shadow-sm hover:scale-103 active:scale-97 text-slate-800 dark:text-white transition-all inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Flame className="w-4 h-4 text-brand-pink" /> Load More Stories
            </button>
          )}
        </div>
      )}

    </div>
  );
}
