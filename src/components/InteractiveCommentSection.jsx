import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Heart, CornerDownRight, Trash2, Send, Clock } from 'lucide-react';

export const InteractiveCommentSection = ({ comments = [], onUpdateComments, activeUser }) => {
  const [newCommentText, setNewCommentText] = useState('');

  const generateId = () => `comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Add root comment
  const handleSubmitRoot = (e) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment = {
      id: generateId(),
      authorName: activeUser.name,
      authorAvatar: activeUser.avatar,
      content: newCommentText,
      publishedAt: new Date().toISOString(),
      likes: 0,
      replies: []
    };

    const updated = [newComment, ...comments];
    onUpdateComments(updated);
    setNewCommentText('');
  };

  // Recursive helpers for deep operations
  const updateCommentInTree = (tree, commentId, updater) => {
    return tree.map(node => {
      if (node.id === commentId) {
        return updater(node);
      }
      if (node.replies && node.replies.length > 0) {
        return {
          ...node,
          replies: updateCommentInTree(node.replies, commentId, updater)
        };
      }
      return node;
    });
  };

  const deleteCommentFromTree = (tree, commentId) => {
    return tree.filter(node => node.id !== commentId).map(node => {
      if (node.replies && node.replies.length > 0) {
        return {
          ...node,
          replies: deleteCommentFromTree(node.replies, commentId)
        };
      }
      return node;
    });
  };

  // Upvote comment
  const handleLike = (commentId) => {
    const updated = updateCommentInTree(comments, commentId, (node) => ({
      ...node,
      likes: node.likes + 1
    }));
    onUpdateComments(updated);
  };

  // Reply to comment
  const handleReply = (parentId, text) => {
    const newReply = {
      id: generateId(),
      authorName: activeUser.name,
      authorAvatar: activeUser.avatar,
      content: text,
      publishedAt: new Date().toISOString(),
      likes: 0,
      replies: []
    };

    const updated = updateCommentInTree(comments, parentId, (node) => ({
      ...node,
      replies: [...(node.replies || []), newReply]
    }));
    onUpdateComments(updated);
  };

  // Delete comment
  const handleDelete = (commentId) => {
    const updated = deleteCommentFromTree(comments, commentId);
    onUpdateComments(updated);
  };

  // Single Comment Node Component (Recursive)
  const CommentNode = ({ node, depth = 0 }) => {
    const [isReplying, setIsReplying] = useState(false);
    const [replyText, setReplyText] = useState('');

    const onSubmitReply = (e) => {
      e.preventDefault();
      if (!replyText.trim()) return;
      handleReply(node.id, replyText);
      setReplyText('');
      setIsReplying(false);
    };

    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className={`relative ${depth > 0 ? 'mt-4 pl-4 md:pl-6 border-l-2 border-slate-200 dark:border-slate-800' : 'mt-6'}`}
      >
        {/* Comment Card */}
        <div className="glass p-4 md:p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 relative">
          <div className="flex items-center justify-between mb-2">
            {/* Author details */}
            <div className="flex items-center gap-3">
              <img
                src={node.authorAvatar}
                alt={node.authorName}
                className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-800"
              />
              <div>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-none">{node.authorName}</h4>
                <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1">
                  <Clock className="w-2.5 h-2.5" />
                  <span>{new Date(node.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            </div>

            {/* Delete button (only show for current user comment, or Admin role) */}
            {(node.authorName === activeUser.name || activeUser.role === 'admin') && (
              <button
                onClick={() => handleDelete(node.id)}
                className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"
                title="Delete comment"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Comment Content */}
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-1">
            {node.content}
          </p>

          {/* Actions Bar */}
          <div className="flex items-center gap-4 mt-3 pt-2 border-t border-slate-100 dark:border-slate-800/30 text-xs">
            <button
              onClick={() => handleLike(node.id)}
              className="flex items-center gap-1 text-slate-400 hover:text-rose-500 transition-colors font-medium"
            >
              <Heart className={`w-4 h-4 ${node.likes > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{node.likes} {node.likes === 1 ? 'Upvote' : 'Upvotes'}</span>
            </button>

            {depth < 3 && (
              <button
                onClick={() => setIsReplying(!isReplying)}
                className="flex items-center gap-1 text-slate-400 hover:text-brand-purple transition-colors font-medium"
              >
                <CornerDownRight className="w-4 h-4" />
                <span>Reply</span>
              </button>
            )}
          </div>
        </div>

        {/* Reply Form */}
        <AnimatePresence>
          {isReplying && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={onSubmitReply}
              className="mt-3 pl-4 overflow-hidden"
            >
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  placeholder={`Reply to ${node.authorName}...`}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-purple hover:bg-brand-purple-dark text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
                <button
                  type="button"
                  onClick={() => setIsReplying(false)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-semibold transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Nested Replies */}
        {node.replies && node.replies.length > 0 && (
          <div className="flex flex-col gap-2">
            {node.replies.map((reply) => (
              <CommentNode key={reply.id} node={reply} depth={depth + 1} />
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="mt-8 border-t border-slate-200/60 dark:border-slate-800/40 pt-8">
      <div className="flex items-center gap-2 mb-6">
        <MessageSquare className="w-5 h-5 text-brand-purple" />
        <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
          Discussion ({comments.length || 0})
        </h3>
      </div>

      {/* New Root Comment Form */}
      <form onSubmit={handleSubmitRoot} className="mb-8 flex gap-3 items-start">
        <img
          src={activeUser.avatar}
          alt={activeUser.name}
          className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-800 shrink-0"
        />
        <div className="flex-1 flex flex-col gap-2">
          <textarea
            placeholder="Share your thoughts, ask a question, or leave a feedback..."
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            rows="3"
            className="w-full text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 focus:ring-2 focus:ring-brand-purple focus:outline-none dark:text-white resize-none"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!newCommentText.trim()}
              className="px-5 py-2.5 bg-brand-purple hover:bg-brand-purple-dark disabled:opacity-50 text-white rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-md shadow-purple-500/10 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Post Comment
            </button>
          </div>
        </div>
      </form>

      {/* Empty State */}
      {comments.length === 0 && (
        <div className="text-center py-10 glass border border-dashed border-slate-200 dark:border-slate-800/50 rounded-2xl">
          <MessageSquare className="w-8 h-8 text-slate-400 mx-auto mb-2 opacity-50" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No comments yet</p>
          <p className="text-xs text-slate-400">Be the first to start the conversation!</p>
        </div>
      )}

      {/* Comments List */}
      <div className="flex flex-col gap-2">
        <AnimatePresence mode="popLayout">
          {comments.map((comment) => (
            <CommentNode key={comment.id} node={comment} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
