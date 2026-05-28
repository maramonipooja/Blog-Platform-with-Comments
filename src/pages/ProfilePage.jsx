import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Sparkles, BookOpen, Users, MapPin, Calendar, Heart } from 'lucide-react';
import { TwitterIcon as Twitter, GithubIcon as Github } from '../components/BrandIcons';
import { BlogCard } from '../components/Card';

export default function ProfilePage({
  userId,
  posts = [],
  users = [],
  bookmarks = [],
  activeUser,
  onBookmarkToggle,
  onLike,
  onSelectPage
}) {
  const [activeTab, setActiveTab] = useState('blogs'); // blogs or stats

  // Find targeted user
  const user = users.find(u => u.id === userId) || activeUser;

  // Filter posts created by this user
  const userPosts = posts.filter(p => p.authorId === user.id && p.status === 'published');
  
  // Total claps (likes) computed across published blogs
  const totalClaps = userPosts.reduce((acc, curr) => acc + (curr.likes || 0), 0);

  return (
    <div className="relative pt-24 pb-16">
      
      {/* Visual Header Banner */}
      <div className="h-44 md:h-56 w-full bg-gradient-to-r from-brand-purple/40 via-brand-blue/30 to-brand-cyan/20 dark:from-brand-purple/20 dark:via-brand-blue/15 dark:to-transparent relative overflow-hidden">
        {/* Abstract absolute glowing balls inside banner */}
        <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-brand-purple/20 blur-xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/3 w-32 h-32 rounded-full bg-brand-blue/20 blur-xl pointer-events-none" />
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 -mt-20 relative z-10 text-left">
        
        {/* User Card Header */}
        <div className="glass p-6 md:p-8 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/40 relative shadow-md">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6">
            
            {/* Avatar & Identifiers */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white dark:border-[#07070c] shadow-lg shrink-0">
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              </div>
              
              <div>
                <h2 className="font-display font-black text-2xl text-slate-900 dark:text-white flex items-center gap-1.5 leading-none">
                  {user.name} <Sparkles className="w-5 h-5 text-brand-purple animate-pulse" />
                </h2>
                <p className="text-xs text-slate-400 mt-1.5 font-semibold">@{user.username}</p>
                <span className="inline-block mt-2.5 px-2.5 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/20 text-[9px] font-bold uppercase tracking-wider text-brand-purple">
                  {user.role}
                </span>
              </div>
            </div>

            {/* Action buttons (Follow or Edit) */}
            <div className="w-full sm:w-auto flex gap-2">
              {user.id === activeUser.id ? (
                <button
                  onClick={() => onSelectPage('dashboard')}
                  className="w-full sm:w-auto px-5 py-2.5 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-xl text-xs font-bold shadow-md shadow-purple-500/10 transition-transform hover:scale-103 active:scale-97 cursor-pointer"
                >
                  Manage Writer Space
                </button>
              ) : (
                <button className="w-full sm:w-auto px-5 py-2.5 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-xl text-xs font-bold shadow-md transition-transform hover:scale-103 active:scale-97 cursor-pointer">
                  Follow Writer
                </button>
              )}
            </div>

          </div>

          {/* User Bio */}
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 max-w-2xl">
            {user.bio || 'This creator hasn\'t set up their bio details yet. Check back soon!'}
          </p>

          {/* User Stats & Socials Bar */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pt-5 border-t border-slate-200/60 dark:border-slate-800/30 text-xs">
            {/* Stats */}
            <div className="flex gap-5 font-bold text-slate-700 dark:text-slate-350">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-slate-400" />
                <span>{user.followers || 0}</span>
                <span className="text-slate-400 font-semibold">followers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-slate-400" />
                <span>{user.following || 0}</span>
                <span className="text-slate-400 font-semibold">following</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-450 text-rose-500" />
                <span>{totalClaps}</span>
                <span className="text-slate-400 font-semibold">Claps</span>
              </div>
            </div>

            {/* Social Trays */}
            {user.socials && (
              <div className="flex gap-2.5">
                {user.socials.twitter && (
                  <a href={`https://twitter.com/${user.socials.twitter}`} target="_blank" rel="noreferrer" className="p-2 bg-slate-100 dark:bg-slate-900 hover:bg-brand-purple/10 border border-slate-200 dark:border-slate-800/80 hover:border-brand-purple/20 rounded-xl text-slate-500 hover:text-brand-purple dark:text-slate-400 transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                {user.socials.github && (
                  <a href={`https://github.com/${user.socials.github}`} target="_blank" rel="noreferrer" className="p-2 bg-slate-100 dark:bg-slate-900 hover:bg-brand-purple/10 border border-slate-200 dark:border-slate-800/80 hover:border-brand-purple/20 rounded-xl text-slate-500 hover:text-brand-purple dark:text-slate-400 transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {user.socials.website && (
                  <a href={`https://${user.socials.website}`} target="_blank" rel="noreferrer" className="p-2 bg-slate-100 dark:bg-slate-900 hover:bg-brand-purple/10 border border-slate-200 dark:border-slate-800/80 hover:border-brand-purple/20 rounded-xl text-slate-500 hover:text-brand-purple dark:text-slate-400 transition-colors">
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>

        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 mt-8 mb-6 font-display font-bold text-sm">
          <button
            onClick={() => setActiveTab('blogs')}
            className={`pb-3 px-4 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'blogs' ? 'border-brand-purple text-brand-purple' : 'border-transparent text-slate-450 text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            Published Articles ({userPosts.length})
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`pb-3 px-4 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'about' ? 'border-brand-purple text-brand-purple' : 'border-transparent text-slate-450 text-slate-400 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            About Creator
          </button>
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === 'blogs' ? (
            <motion.div
              key="blogs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {userPosts.length === 0 ? (
                <div className="col-span-2 text-center py-16 glass border border-dashed border-slate-200 dark:border-slate-850 rounded-3xl max-w-xl mx-auto w-full">
                  <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3 opacity-50" />
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">No articles published yet</h4>
                  <p className="text-xs text-slate-500 mt-1">This creator hasn\'t uploaded any stories yet. Explore their profile bio above!</p>
                </div>
              ) : (
                userPosts.map(post => (
                  <BlogCard
                    key={post.id}
                    post={post}
                    author={user}
                    isBookmarked={bookmarks.includes(post.id)}
                    onBookmarkToggle={onBookmarkToggle}
                    onLike={onLike}
                    onSelectPage={onSelectPage}
                  />
                ))
              )}
            </motion.div>
          ) : (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass p-6 md:p-8 rounded-[2rem] border border-slate-200/50 dark:border-slate-800/40 grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
            >
              <div>
                <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white mb-3">Writer Guidelines</h4>
                <p className="text-xs text-slate-650 text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  Sarah's articles strictly follow advanced CSS-first guidelines, including accessibility protocols, high-fidelity responsive layouts, and proper heading hierarchies.
                </p>
                <div className="flex flex-col gap-2.5 text-xs text-slate-600 dark:text-slate-350">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" /> San Francisco, CA
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" /> Joined BlogSphere May 2026
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-100/40 dark:bg-slate-900/40 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800/30">
                <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4.5 h-4.5 text-brand-purple animate-pulse" /> Platform Endorsement
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  This author is verified under the BlogSphere platform guidelines. All content published is peer-reviewed for coding best practices and visual style excellence.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
