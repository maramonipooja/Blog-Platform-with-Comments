import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users, FileText, CheckCircle, ShieldAlert, Heart, Eye, Trash2, ShieldCheck } from 'lucide-react';

export default function AdminPanel({
  posts = [],
  users = [],
  activeUser,
  onModeratePost,
  onDeleteUser,
  onDeletePost,
  addToast
}) {
  if (activeUser.role !== 'admin') {
    return (
      <div className="max-w-2xl mx-auto py-32 px-4 text-center">
        <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white">Access Denied</h3>
        <p className="text-xs text-slate-500 mt-2">Only administrators can access this system control center.</p>
      </div>
    );
  }

  const totalViews = posts.reduce((acc, curr) => acc + (curr.views || 0), 0);
  const flaggedPosts = posts.filter(p => p.status === 'flagged');
  const pendingModeration = posts.filter(p => p.status === 'draft'); // let's mock drafts or unpublished as pending if we want, or just list all posts

  const handleApprove = (id) => {
    onModeratePost(id, 'published');
    addToast({ type: 'success', title: 'Content Approved', message: 'Article is now publicly discoverable in the feed.' });
  };

  const handleFlag = (id) => {
    onModeratePost(id, 'flagged');
    addToast({ type: 'warning', title: 'Content Flagged', message: 'Article was removed from the public feed.' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-16 text-left flex flex-col gap-6">
      
      {/* Title */}
      <div>
        <h2 className="font-display font-black text-2xl md:text-3xl text-slate-900 dark:text-white flex items-center gap-2">
          Platform Admin Center <Sparkles className="w-5 h-5 text-brand-purple animate-pulse" />
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Perform administrative moderation, monitor registered user bases, and review system-wide article claps, and view counts.
        </p>
      </div>

      {/* KPI Stats widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Registered Users</p>
            <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white mt-2">{users.length}</h3>
          </div>
          <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-brand-purple">
            <Users className="w-5 h-5" />
          </div>
        </div>
        
        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Total Articles</p>
            <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white mt-2">{posts.length}</h3>
          </div>
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">System Views</p>
            <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white mt-2">{totalViews}</h3>
          </div>
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
            <Eye className="w-5 h-5" />
          </div>
        </div>

        <div className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Flagged Posts</p>
            <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white mt-2">{flaggedPosts.length}</h3>
          </div>
          <div className="w-10 h-10 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-500">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Grid: Moderation Tables & User Management */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Managed Posts (Left side) */}
        <div className="lg:col-span-2 glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 text-left">
          <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <FileText className="w-4.5 h-4.5 text-brand-purple" /> Article Content Moderation Panel
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-850 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                  <th className="pb-3 text-left">Article Title</th>
                  <th className="pb-3 text-center">Current Status</th>
                  <th className="pb-3 text-center">Category</th>
                  <th className="pb-3 text-right">Moderation Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/55 font-medium text-slate-700 dark:text-slate-350">
                {posts.map(post => (
                  <tr key={post.id} className="hover:bg-slate-200/10 dark:hover:bg-slate-800/10">
                    <td className="py-4 max-w-xs font-semibold text-slate-900 dark:text-white truncate">
                      {post.title}
                    </td>
                    <td className="py-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                        post.status === 'published'
                          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                          : post.status === 'flagged'
                          ? 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                          : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                      }`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="py-4 text-center uppercase text-[9px] text-slate-400">{post.category}</td>
                    <td className="py-4 text-right flex justify-end gap-1.5">
                      {post.status !== 'published' && (
                        <button
                          onClick={() => handleApprove(post.id)}
                          className="p-1.5 rounded-lg hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-500 transition-colors cursor-pointer"
                          title="Approve / Publish"
                        >
                          <ShieldCheck className="w-4 h-4" />
                        </button>
                      )}
                      {post.status !== 'flagged' && (
                        <button
                          onClick={() => handleFlag(post.id)}
                          className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                          title="Flag / Unpublish"
                        >
                          <ShieldAlert className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => {
                          if (window.confirm(`Permanently wipe out "${post.title}"?`)) {
                            onDeletePost(post.id);
                            addToast({ type: 'success', title: 'Content Deleted', message: 'Article record wiped from database.' });
                          }
                        }}
                        className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                        title="Delete permanently"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Managed Users (Right side) */}
        <div className="glass p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 text-left flex flex-col gap-4">
          <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-4.5 h-4.5 text-brand-purple" /> User Directory
          </h3>

          <div className="flex flex-col gap-3.5 max-h-96 overflow-y-auto">
            {users.map(u => (
              <div
                key={u.id}
                className="p-3 bg-slate-100/50 dark:bg-slate-900/40 rounded-2xl border border-slate-250/30 dark:border-slate-800/30 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={u.avatar} className="w-8 h-8 rounded-full object-cover shrink-0" />
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-white truncate">{u.name}</p>
                    <p className="text-[9px] text-slate-400 truncate">@{u.username} • <span className="uppercase text-[8px] font-bold text-brand-purple">{u.role}</span></p>
                  </div>
                </div>

                {u.id !== activeUser.id && (
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete user "${u.name}" and suspend access?`)) {
                        onDeleteUser(u.id);
                        addToast({ type: 'success', title: 'User Suspended', message: 'User access revoked.' });
                      }
                    }}
                    className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 shrink-0 transition-colors cursor-pointer"
                    title="Suspend User"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
