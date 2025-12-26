
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import VideoCard from '../components/VideoCard';
import { Settings, Play, Users, Search, Edit3, Trash2 } from 'lucide-react';

const ChannelPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getChannelById, videos, currentUser, deleteVideo, updateVideo } = useApp();
  const channel = getChannelById(id || '');
  const [tab, setTab] = useState('Home');

  if (!channel) return <div className="p-8">Channel not found.</div>;

  const channelVideos = videos.filter(v => v.channelId === channel.channelId);
  const isOwner = currentUser?.userId === channel.owner;

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <div className="w-full aspect-[6/1] bg-zinc-800 overflow-hidden">
        <img src={channel.channelBanner} className="w-full h-full object-cover" alt="Banner" />
      </div>

      {/* Profile Info */}
      <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-start space-y-4 md:space-y-0 md:space-x-6">
          <div className="shrink-0">
             <div className="w-32 h-32 rounded-full bg-zinc-700 flex items-center justify-center text-4xl font-bold overflow-hidden border-4 border-zinc-900">
                <img src={`https://picsum.photos/seed/${channel.channelId}/200/200`} alt="" />
             </div>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold">{channel.channelName}</h1>
            <div className="flex items-center space-x-2 text-zinc-400 text-sm mt-1">
              <span>@{channel.channelName.replace(/\s+/g, '').toLowerCase()}</span>
              <span>•</span>
              <span>{channel.subscribers.toLocaleString()} subscribers</span>
              <span>•</span>
              <span>{channelVideos.length} videos</span>
            </div>
            <p className="mt-3 text-sm text-zinc-300 max-w-2xl line-clamp-2">{channel.description}</p>
            
            <div className="flex items-center space-x-3 mt-4">
              {isOwner ? (
                <>
                  <button className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-full text-sm font-bold transition-colors">Customize channel</button>
                  <button className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-full text-sm font-bold transition-colors">Manage videos</button>
                </>
              ) : (
                <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-zinc-200 transition-colors">Subscribe</button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 border-b border-zinc-800 flex space-x-8">
          {['Home', 'Videos', 'Shorts', 'Playlists', 'Community'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-3 text-sm font-bold border-b-2 transition-all ${
                tab === t ? 'border-white text-white' : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="py-8">
          {tab === 'Videos' || tab === 'Home' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-10">
              {channelVideos.map(video => (
                <div key={video.videoId} className="relative group">
                  <VideoCard video={video} />
                  {isOwner && (
                    <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 p-1 rounded-lg">
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          const newTitle = prompt('New title:', video.title);
                          if (newTitle) updateVideo(video.videoId, { title: newTitle });
                        }}
                        className="p-1.5 hover:bg-blue-600 rounded-md transition-colors"
                        title="Edit Title"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          if (confirm('Delete video?')) deleteVideo(video.videoId);
                        }}
                        className="p-1.5 hover:bg-red-600 rounded-md transition-colors"
                        title="Delete Video"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {channelVideos.length === 0 && (
                <p className="col-span-full text-center text-zinc-500 py-10">No videos uploaded yet.</p>
              )}
            </div>
          ) : (
            <div className="text-center py-20 text-zinc-500">
              This tab has no content yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChannelPage;
