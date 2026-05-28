import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Eye, Heart, Bookmark, Share2, Link, Sparkles } from 'lucide-react';
import { TwitterIcon as Twitter } from '../components/BrandIcons';
import { InteractiveCommentSection } from '../components/InteractiveCommentSection';

export default function SingleBlog({
  postId,
  posts = [],
  users = [],
  bookmarks = [],
  activeUser,
  onBookmarkToggle,
  onLike,
  onUpdateComments,
  onSelectPage,
  addToast
}) {
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Find targeted post & author
  const post = posts.find(p => p.id === postId);
  const author = post ? users.find(u => u.id === post.authorId) : null;
  const isBookmarked = post ? bookmarks.includes(post.id) : false;

  // Track page scroll to set reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!post || !author) {
    return (
      <div className="max-w-2xl mx-auto py-32 px-4 text-center">
        <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white">Article not found</h3>
        <p className="text-xs text-slate-500 mt-2">The requested article could not be loaded. It may have been moderated or removed.</p>
        <button onClick={() => onSelectPage('feed')} className="px-5 py-2.5 bg-brand-purple text-white rounded-xl text-xs font-bold mt-6">
          Back to feed
        </button>
      </div>
    );
  }

  // Get AI recommendations or similar articles matching tag/category
  const relatedPosts = posts
    .filter(p => p.id !== post.id && p.status === 'published')
    .filter(p => p.category === post.category || p.tags.some(t => post.tags.includes(t)))
    .slice(0, 2);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    addToast({ type: 'success', title: 'URL copied', message: 'The article link was added to your clipboard.' });
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="relative pt-24 pb-16">
      
      {/* Fixed top reading progress bar */}
      <div className="progress-bar" style={{ transform: `scaleX(${scrollProgress})` }} />

      {/* Hero Banner Area */}
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Back navigation */}
        <button
          onClick={() => onSelectPage('feed')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-purple mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to explore
        </button>

        {/* Categories / Meta */}
        <div className="flex gap-3 items-center text-xs font-semibold uppercase text-brand-purple mb-4">
          <span className="px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20">
            {post.category}
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {post.readTime}
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" /> {post.views} Views
          </span>
        </div>

        {/* Title */}
        <h1 className="font-display font-black text-3xl sm:text-5xl text-slate-900 dark:text-white leading-tight text-left mb-6">
          {post.title}
        </h1>

        {/* Author box */}
        <div className="flex items-center justify-between p-4 glass rounded-3xl border border-slate-200/50 dark:border-slate-800/40 mb-8 text-left shadow-sm">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectPage('profile', author.id)}>
            <img src={author.avatar} alt={author.name} className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 object-cover" />
            <div>
              <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white leading-none">{author.name}</h4>
              <p className="text-[10px] text-slate-400 mt-1">@{author.username} • Senior UX Creator</p>
            </div>
          </div>
          <button className="px-4 py-2 border border-brand-purple/30 hover:border-brand-purple text-brand-purple hover:bg-brand-purple/5 text-[10px] font-bold rounded-xl transition-all cursor-pointer">
            Follow Author
          </button>
        </div>

        {/* Cover Image */}
        <div className="w-full aspect-[21/9] rounded-3xl overflow-hidden mb-10 border border-slate-200/40 dark:border-slate-800/30 shadow-md">
          <img src={post.coverImage} className="w-full h-full object-cover" />
        </div>

        {/* Content & Floating Tools Layout */}
        <div className="relative flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Floating Share Tray (Desktop) */}
          <div className="hidden lg:flex flex-col gap-3 sticky top-32 w-12 shrink-0">
            <button
              onClick={() => onLike(post.id)}
              className="w-10 h-10 rounded-full border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400 hover:scale-110 active:scale-95 transition-all shadow-sm cursor-pointer"
              title="Approve article (like)"
            >
              <Heart className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => onBookmarkToggle(post.id)}
              className="w-10 h-10 rounded-full border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:text-brand-purple dark:text-slate-400 dark:hover:text-brand-purple hover:scale-110 active:scale-95 transition-all shadow-sm cursor-pointer"
              title="Bookmark article"
            >
              <Bookmark className={`w-4.5 h-4.5 ${isBookmarked ? 'fill-brand-purple text-brand-purple' : ''}`} />
            </button>
            <div className="h-px bg-slate-200 dark:bg-slate-800 my-1" />
            <button
              onClick={handleCopyLink}
              className="w-10 h-10 rounded-full border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:text-brand-purple dark:text-slate-400 dark:hover:text-white hover:scale-110 active:scale-95 transition-all shadow-sm cursor-pointer"
              title="Copy URL"
            >
              <Link className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Core Body Content */}
          <div className="flex-1 text-left">
            <div
              className="prose dark:prose-invert text-slate-800 dark:text-slate-350 leading-relaxed font-sans max-w-none text-base sm:text-lg"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n\n/g, '<p></p>').replace(/\n/g, '<br/>') }}
            />

            {/* Tags Tray */}
            <div className="flex flex-wrap gap-2 mt-8">
              {post.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-500 dark:text-slate-400">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Reusable Comment Thread */}
            <InteractiveCommentSection
              comments={post.comments || []}
              onUpdateComments={(updatedComments) => onUpdateComments(post.id, updatedComments)}
              activeUser={activeUser}
            />

            {/* Similar posts section */}
            {relatedPosts.length > 0 && (
              <div className="mt-12 border-t border-slate-200/50 dark:border-slate-800/40 pt-10">
                <h4 className="font-display font-black text-lg text-slate-900 dark:text-white flex items-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5 text-brand-purple animate-pulse" /> Similar Recommendations
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedPosts.map(rel => (
                    <div
                      key={rel.id}
                      onClick={() => {
                        onSelectPage('blog-detail', rel.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="glass p-4 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex items-start gap-4 cursor-pointer hover:shadow-md transition-shadow text-left"
                    >
                      <img src={rel.coverImage} className="w-16 h-16 object-cover rounded-xl shrink-0" />
                      <div>
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-brand-purple">{rel.category}</span>
                        <h5 className="text-xs font-extrabold text-slate-900 dark:text-white line-clamp-2 mt-1 leading-snug">{rel.title}</h5>
                        <p className="text-[10px] text-slate-400 mt-1">{rel.readTime}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
