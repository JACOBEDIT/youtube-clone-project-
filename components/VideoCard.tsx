
import React from 'react';
import { Link } from 'react-router-dom';
import { Video } from '../types';
import { MoreVertical } from 'lucide-react';

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <div className="flex flex-col group cursor-pointer">
      <Link to={`/video/${video.videoId}`} className="relative aspect-video rounded-xl overflow-hidden bg-zinc-800 mb-3">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title} 
          className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-bold">
          12:34
        </div>
      </Link>
      
      <div className="flex space-x-3">
        <Link to={`/channel/${video.channelId}`} className="shrink-0 mt-1">
          <img 
            src={video.channelAvatar} 
            alt={video.channelName} 
            className="w-9 h-9 rounded-full object-cover"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/video/${video.videoId}`}>
            <h3 className="text-sm font-bold text-white line-clamp-2 leading-tight group-hover:text-zinc-200">
              {video.title}
            </h3>
          </Link>
          <div className="mt-1 text-[13px] text-zinc-400">
            <Link to={`/channel/${video.channelId}`} className="hover:text-white transition-colors block truncate">
              {video.channelName}
            </Link>
            <div className="flex items-center">
              <span>{video.views.toLocaleString()} views</span>
              <span className="mx-1">•</span>
              <span>{video.uploadDate}</span>
            </div>
          </div>
        </div>
        <button className="text-white h-fit p-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical size={16} />
        </button>
      </div>
    </div>
  );
};

export default VideoCard;
