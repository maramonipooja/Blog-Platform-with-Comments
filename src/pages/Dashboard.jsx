import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye, Heart, MessageSquare, Plus, Edit, Trash, Settings, FileText, CheckCircle, BarChart3 } from 'lucide-react';

export default function Dashboard({ posts = [], users = [], activeUser, onSelectPage, onDeletePost, addToast }) {
  // Filter blogs belonging to active user
  const userPosts = posts.filter(p => p.authorId === activeUser.id);
  const publishedPosts = userPosts.filter(p => p.status === 'published');
  const draftPosts = userPosts.filter(p => p.status === 'draft');

  // Compute stats
  const totalViews = userPosts.reduce((acc, curr) => acc + (curr.views || 0), 0);
  const totalLikes = userPosts.reduce((acc, curr) => acc + (curr.likes || 0), 0);
  const totalCommentsCount = userPosts.reduce((acc, curr) => acc + (curr.commentsCount || 0), 0);

  // SVG Line Chart calculations
  const chartPoints = "10,90 40,75 80,85 120,40 160,65 200,30 240,45 280,10 320,35 360,15 400,20";

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-16 text-left flex flex-col md:flex-row gap-8">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 shrink-0 flex flex-col gap-4">
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40">
          <div className="flex items-center gap-3 mb-6">
            <img src={activeUser.avatar} className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 object-cover" />
            <div>
              <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-none">{activeUser.name}</h3>
              <p className="text-[10px] text-slate-400 mt-1">Writer Space</p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 text-xs font-semibold">
            <button className="w-full p-2.5 bg-brand-purple/10 border border-brand-purple/20 text-brand-purple rounded-xl flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Performance Metrics
            </button>
            <button
              onClick={() => onSelectPage('editor')}
              className="w-full p-2.5 hover:bg-slate-200/30 dark:hover:bg-slate-850/30 text-slate-600 dark:text-slate-300 hover:text-brand-purple rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Create New Article
            </button>
            <button
              onClick={() => onSelectPage('profile', activeUser.id)}
              className="w-full p-2.5 hover:bg-slate-200/30 dark:hover:bg-slate-850/30 text-slate-600 dark:text-slate-300 hover:text-brand-purple rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4" /> Profile Details
            </button>
          </div>
        </div>

        {/* Quick actions box */}
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 bg-gradient-to-tr from-brand-purple/5 to-transparent text-left">
          <span className="text-[9px] font-black text-brand-purple uppercase tracking-wider mb-2 block">Quick Action Hub</span>
          <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white leading-snug">Need inspiration?</h4>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal mt-1 mb-3.5">
            Use the Markdown guidelines in the text editor to format tables, embeds, and dynamic lists.
          </p>
          <button
            onClick={() => onSelectPage('editor')}
            className="w-full py-2 bg-brand-purple text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-1 hover:scale-103 transition-transform cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Launch Editor
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col gap-6">
        
        {/* Header Title */}
        <div>
          <h2 className="font-display font-black text-2xl md:text-3xl text-slate-900 dark:text-white flex items-center gap-2">
            Writer Panel <Sparkles className="w-5 h-5 text-brand-purple" />
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Monitor and manage your articles, analyze real-time viewer trends, and write your next masterpiece.
          </p>
        </div>

        {/* Statistics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Total Views</p>
              <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white mt-2">{totalViews}</h3>
            </div>
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Article Likes</p>
              <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white mt-2">{totalLikes}</h3>
            </div>
            <div className="w-10 h-10 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-500">
              <Heart className="w-5 h-5" />
            </div>
          </div>
          <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Total Comments</p>
              <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white mt-2">{totalCommentsCount}</h3>
            </div>
            <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-brand-purple">
              <MessageSquare className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Analytics SVG Chart Panel */}
        <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/40">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Audience Growth Spectrum</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Real-time daily traffic trends</p>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-bold uppercase text-emerald-500 flex items-center gap-1 animate-pulse">
              ● Live Sync
            </span>
          </div>

          <div className="h-44 w-full relative">
            <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Fill path under line */}
              <path
                d={`M 10,100 L ${chartPoints} L 400,100 Z`}
                fill="url(#chartGrad)"
              />
              {/* Stroke line */}
              <polyline
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2.5"
                points={chartPoints}
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* User Posts Lists */}
        <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 text-left">
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4 text-brand-purple" /> Managed Articles ({userPosts.length})
          </h4>

          {userPosts.length === 0 ? (
            <div className="text-center py-10 border border-dashed border-slate-200 dark:border-slate-850 rounded-2xl">
              <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No managed articles yet</p>
              <p className="text-xs text-slate-400">Click "Create New Article" to start your author journey!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                    <th className="pb-3 text-left">Title</th>
                    <th className="pb-3 text-left">Category</th>
                    <th className="pb-3 text-center">Status</th>
                    <th className="pb-3 text-center">Metrics</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50 font-medium text-slate-700 dark:text-slate-350">
                  {userPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-200/10 dark:hover:bg-slate-800/10">
                      <td
                        onClick={() => post.status === 'published' && onSelectPage('blog-detail', post.id)}
                        className="py-4 max-w-xs font-semibold text-slate-900 dark:text-white truncate cursor-pointer hover:text-brand-purple"
                      >
                        {post.title}
                      </td>
                      <td className="py-4 uppercase text-[10px] font-semibold text-slate-400">{post.category}</td>
                      <td className="py-4 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                          post.status === 'published'
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                            : post.status === 'draft'
                            ? 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                            : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                        }`}>
                          {post.status}
                        </span>
                      </td>
                      <td className="py-4 text-center text-[10px] text-slate-400 font-bold">
                        👁 {post.views} • ❤️ {post.likes}
                      </td>
                      <td className="py-4 text-right flex justify-end gap-2">
                        <button
                          onClick={() => onSelectPage('editor', post.id)}
                          className="p-1.5 rounded-lg hover:bg-brand-purple/10 text-slate-400 hover:text-brand-purple transition-colors cursor-pointer"
                          title="Edit article"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete "${post.title}"?`)) {
                              onDeletePost(post.id);
                              addToast({ type: 'success', title: 'Article Discarded', message: 'The article was successfully removed.' });
                            }
                          }}
                          className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                          title="Delete article"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>

    </div>
  );
}
