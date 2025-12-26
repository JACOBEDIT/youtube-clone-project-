
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal, Send, Edit2, Trash2 } from 'lucide-react';

const VideoPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { videos, addComment, editComment, deleteComment, currentUser } = useApp();
  const video = videos.find(v => v.videoId === id);
  const [commentText, setCommentText] = useState('');
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  if (!video) return <div className="p-8">Video not found.</div>;

  const suggestions = videos.filter(v => v.videoId !== id).slice(0, 10);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return alert('Sign in to comment');
    if (commentText.trim()) {
      addComment(video.videoId, commentText);
      setCommentText('');
    }
  };

  const handleSaveEdit = (commentId: string) => {
    editComment(video.videoId, commentId, editValue);
    setEditingCommentId(null);
  };

  return (
    <div className="flex flex-col lg:flex-row p-4 lg:p-6 lg:space-x-6 max-w-[1700px] mx-auto">
      {/* Left Column: Player & Info */}
      <div className="flex-1 min-w-0">
        <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-zinc-800">
           <video 
            src={video.videoUrl} 
            controls 
            autoPlay 
            className="w-full h-full"
            poster={video.thumbnailUrl}
          />
        </div>

        <div className="mt-4">
          <h1 className="text-xl font-bold line-clamp-2">{video.title}</h1>
          
          <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Link to={`/channel/${video.channelId}`} className="shrink-0">
                <img src={video.channelAvatar} className="w-10 h-10 rounded-full" alt="" />
              </Link>
              <div className="min-w-0">
                <Link to={`/channel/${video.channelId}`} className="font-bold hover:text-zinc-300 transition-colors block truncate">
                  {video.channelName}
                </Link>
                <p className="text-zinc-400 text-xs">5.2K subscribers</p>
              </div>
              <button className="ml-4 bg-white text-black px-4 py-2 rounded-full font-medium hover:bg-zinc-200 transition-colors text-sm">
                Subscribe
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex items-center bg-zinc-800 rounded-full">
                <button className="flex items-center space-x-2 px-4 py-2 hover:bg-zinc-700 transition-colors rounded-l-full border-r border-zinc-700">
                  <ThumbsUp size={18} />
                  <span className="text-sm font-medium">{video.likes}</span>
                </button>
                <button className="px-4 py-2 hover:bg-zinc-700 transition-colors rounded-r-full">
                  <ThumbsDown size={18} />
                </button>
              </div>
              <button className="flex items-center space-x-2 bg-zinc-800 px-4 py-2 rounded-full hover:bg-zinc-700 transition-colors sm:flex hidden">
                <Share2 size={18} />
                <span className="text-sm font-medium">Share</span>
              </button>
              <button className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700">
                <MoreHorizontal size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Description Box */}
        <div className="mt-4 bg-zinc-800/50 p-3 rounded-xl hover:bg-zinc-800 transition-colors group">
          <div className="flex space-x-2 text-sm font-bold mb-1">
            <span>{video.views.toLocaleString()} views</span>
            <span>{video.uploadDate}</span>
          </div>
          <p className="text-sm text-zinc-200 whitespace-pre-wrap">{video.description}</p>
          <button className="mt-2 text-sm font-bold opacity-70 group-hover:opacity-100">Show more</button>
        </div>

        {/* Comment Section */}
        <div className="mt-6">
          <h3 className="text-lg font-bold mb-4">{video.comments.length} Comments</h3>
          
          <div className="flex space-x-4 mb-8">
            <img src={currentUser?.avatar || "https://picsum.photos/40/40"} className="w-10 h-10 rounded-full" alt="" />
            <form onSubmit={handleCommentSubmit} className="flex-1 flex flex-col border-b border-zinc-700 focus-within:border-white transition-colors">
              <input 
                type="text" 
                placeholder="Add a comment..."
                className="bg-transparent py-1 outline-none text-sm"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <div className="flex justify-end space-x-3 py-2">
                <button type="button" onClick={() => setCommentText('')} className="text-sm font-medium px-3 py-1.5 hover:bg-zinc-800 rounded-full">Cancel</button>
                <button 
                  type="submit" 
                  disabled={!commentText.trim()}
                  className="text-sm font-medium bg-blue-600 disabled:bg-zinc-800 disabled:text-zinc-500 text-white px-4 py-1.5 rounded-full transition-colors"
                >
                  Comment
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            {video.comments.map(comment => (
              <div key={comment.commentId} className="flex space-x-4 group">
                <img src={comment.userAvatar} className="w-10 h-10 rounded-full" alt="" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-bold">@{comment.username}</span>
                    <span className="text-xs text-zinc-400">1 day ago</span>
                  </div>
                  {editingCommentId === comment.commentId ? (
                    <div className="mt-2">
                      <textarea 
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-sm outline-none focus:border-blue-500"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        autoFocus
                      />
                      <div className="flex justify-end space-x-2 mt-2">
                        <button onClick={() => setEditingCommentId(null)} className="text-xs px-3 py-1.5 hover:bg-zinc-700 rounded-full">Cancel</button>
                        <button onClick={() => handleSaveEdit(comment.commentId)} className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded-full">Save</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-zinc-200">{comment.text}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <button className="flex items-center space-x-1 text-zinc-400 hover:text-white"><ThumbsUp size={14} /> <span className="text-[11px]">2</span></button>
                        <button className="text-zinc-400 hover:text-white"><ThumbsDown size={14} /></button>
                        <button className="text-[11px] font-bold text-zinc-400 hover:text-white">Reply</button>
                      </div>
                    </>
                  )}
                </div>
                {currentUser?.userId === comment.userId && editingCommentId !== comment.commentId && (
                  <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => { setEditingCommentId(comment.commentId); setEditValue(comment.text); }} className="p-2 text-zinc-400 hover:text-blue-400"><Edit2 size={16} /></button>
                    <button onClick={() => deleteComment(video.videoId, comment.commentId)} className="p-2 text-zinc-400 hover:text-red-400"><Trash2 size={16} /></button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Recommendations */}
      <div className="w-full lg:w-[400px] shrink-0 mt-8 lg:mt-0 space-y-3">
        {suggestions.map(v => (
          <Link key={v.videoId} to={`/video/${v.videoId}`} className="flex space-x-2 group">
            <div className="relative w-40 aspect-video rounded-lg overflow-hidden shrink-0 bg-zinc-800">
              <img src={v.thumbnailUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-white line-clamp-2 leading-tight group-hover:text-zinc-200 mb-1">{v.title}</h4>
              <p className="text-[12px] text-zinc-400 hover:text-white transition-colors">{v.channelName}</p>
              <p className="text-[12px] text-zinc-400">{v.views.toLocaleString()} views • {v.uploadDate}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default VideoPage;
