
import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import VideoCard from '../components/VideoCard';

const CATEGORIES = ["All", "Web Development", "JavaScript", "Music", "React", "Gaming", "Nature", "Cooking", "Technology"];

const HomePage: React.FC = () => {
  const { videos } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';

  const filteredVideos = videos.filter(video => {
    const matchesCategory = selectedCategory === "All" || video.category === selectedCategory;
    const matchesSearch = video.title.toLowerCase().includes(query) || 
                          video.channelName.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-4 pt-2">
      {/* Category Pills */}
      <div className="flex space-x-3 overflow-x-auto pb-6 scrollbar-hide no-scrollbar sticky top-0 bg-[#0f0f0f] z-10 pt-2">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat ? 'bg-white text-black' : 'bg-zinc-800 text-white hover:bg-zinc-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-10">
        {filteredVideos.length > 0 ? (
          filteredVideos.map(video => (
            <VideoCard key={video.videoId} video={video} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-zinc-500">
            <p className="text-xl">No videos found.</p>
            <p className="mt-2">Try searching for something else or changing the category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
