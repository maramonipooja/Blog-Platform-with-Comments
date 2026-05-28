import React from 'react';
import { Bookmark, Heart, MessageSquare, Clock, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const BlogCard = ({ post, author, isBookmarked, onBookmarkToggle, onLike, onSelectPage }) => {
  if (!post || !author) return null;

  const categoryGradients = {
    tech: 'from-blue-500/10 to-cyan-500/10 text-blue-600 dark:text-cyan-400 border-blue-500/20',
    design: 'from-purple-500/10 to-pink-500/10 text-purple-600 dark:text-pink-400 border-purple-500/20',
    ai: 'from-violet-500/10 to-indigo-500/10 text-violet-600 dark:text-indigo-400 border-violet-500/20',
    programming: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-teal-400 border-emerald-500/20',
    career: 'from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-orange-400 border-amber-500/20'
  };

  const currentGrad = categoryGradients[post.category] || 'from-slate-500/10 to-slate-600/10 text-slate-600 border-slate-500/20';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="glass rounded-3xl overflow-hidden border border-slate-200/50 dark:border-slate-800/40 shadow-sm hover:shadow-xl dark:shadow-purple-950/5 hover:dark:shadow-purple-950/20 flex flex-col h-full group"
    >
      {/* Card Header Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900/5 dark:bg-white/5">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Glow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        {/* Absolute Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border backdrop-blur-md bg-white/70 dark:bg-slate-950/70 ${currentGrad}`}>
            {post.category}
          </span>
          {post.isAIRecommended && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-gradient-to-r from-violet-600 to-indigo-600 text-white flex items-center gap-1 shadow-md cyber-glow-purple">
              <Sparkles className="w-3 h-3 animate-pulse" /> AI Match
            </span>
          )}
          {post.status === 'draft' && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500 text-white border border-amber-400">
              Draft
            </span>
          )}
        </div>

        {/* Absolute Bookmarks */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBookmarkToggle(post.id);
          }}
          className="absolute top-4 right-4 p-2 rounded-full backdrop-blur-md bg-white/50 hover:bg-white dark:bg-slate-950/50 dark:hover:bg-slate-900 border border-white/20 dark:border-slate-800/30 text-slate-700 dark:text-slate-200 transition-all hover:scale-110 active:scale-95 shadow-sm"
        >
          <motion.div whileTap={{ scale: 0.8 }}>
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-brand-purple text-brand-purple' : ''}`} />
          </motion.div>
        </button>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Meta Line */}
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3 font-medium">
          <Clock className="w-3.5 h-3.5" />
          <span>{post.readTime}</span>
          <span>•</span>
          <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg md:text-xl text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-brand-purple dark:group-hover:text-brand-purple transition-colors flex items-start gap-1 cursor-pointer"
            onClick={() => onSelectPage('blog-detail', post.id)}>
          <span className="line-clamp-2">{post.title}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-brand-purple" />
        </h3>

        {/* Summary */}
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-6 flex-1 leading-relaxed">
          {post.summary}
        </p>

        {/* Divider */}
        <div className="h-px bg-slate-200/60 dark:bg-slate-800/30 my-4" />

        {/* Footer info */}
        <div className="flex items-center justify-between mt-auto">
          {/* Author */}
          <div className="flex items-center gap-3 cursor-pointer group/auth"
               onClick={() => onSelectPage('profile', author.id)}>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 shrink-0">
              <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover/auth:text-brand-purple transition-colors leading-none">{author.name}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">@{author.username}</p>
            </div>
          </div>

          {/* Social Stats */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onLike(post.id)}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400 transition-colors font-medium cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              <span>{post.likes}</span>
            </button>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <MessageSquare className="w-4 h-4" />
              <span>{post.commentsCount || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
