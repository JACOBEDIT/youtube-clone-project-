
import React, { useState } from 'react';
import { Menu, Search, Mic, Video, Bell, User as UserIcon, LogIn, Compass, PlaySquare, Clock, ThumbsUp, Home, Youtube } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const SidebarItem = ({ icon: Icon, label, path }: { icon: any, label: string, path: string }) => (
    <Link 
      to={path} 
      className={`flex items-center space-x-5 p-3 rounded-lg hover:bg-zinc-800 transition-colors ${location.pathname === path ? 'bg-zinc-800 font-bold' : ''}`}
    >
      <Icon size={20} />
      {isSidebarOpen && <span className="text-sm">{label}</span>}
    </Link>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0f0f0f] px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-zinc-800 rounded-full text-white"
          >
            <Menu size={24} />
          </button>
          <Link to="/" className="flex items-center space-x-1">
            <Youtube size={30} className="text-red-600 fill-red-600" />
            <span className="text-xl font-bold tracking-tight hidden sm:block">YouTube</span>
          </Link>
        </div>

        <div className="flex-1 max-w-2xl mx-4 flex items-center">
          <form onSubmit={handleSearch} className="flex flex-1 items-center bg-zinc-900 border border-zinc-700 rounded-full overflow-hidden">
            <input 
              type="text" 
              placeholder="Search"
              className="w-full bg-transparent px-4 py-2 text-white outline-none placeholder-zinc-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="bg-zinc-800 px-5 py-2 hover:bg-zinc-700 transition-colors border-l border-zinc-700">
              <Search size={20} />
            </button>
          </form>
          <button className="ml-4 p-2 bg-zinc-800 hover:bg-zinc-700 rounded-full hidden sm:block">
            <Mic size={20} />
          </button>
        </div>

        <div className="flex items-center space-x-2">
          {currentUser ? (
            <>
              <button className="p-2 hover:bg-zinc-800 rounded-full sm:block hidden"><Video size={24} /></button>
              <button className="p-2 hover:bg-zinc-800 rounded-full sm:block hidden"><Bell size={24} /></button>
              <div className="group relative">
                <img 
                  src={currentUser.avatar} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full cursor-pointer border border-zinc-600"
                />
                <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl py-2 hidden group-hover:block">
                  <div className="px-4 py-2 border-b border-zinc-700 mb-2">
                    <p className="text-sm font-bold truncate">{currentUser.username}</p>
                    <p className="text-xs text-zinc-400 truncate">{currentUser.email}</p>
                  </div>
                  {currentUser.channels.length > 0 ? (
                     <Link to={`/channel/${currentUser.channels[0]}`} className="block px-4 py-2 text-sm hover:bg-zinc-800">Your Channel</Link>
                  ) : (
                    <Link to="/create-channel" className="block px-4 py-2 text-sm hover:bg-zinc-800">Create a Channel</Link>
                  )}
                  <button onClick={logout} className="w-full text-left px-4 py-2 text-sm hover:bg-zinc-800 text-red-400">Sign Out</button>
                </div>
              </div>
            </>
          ) : (
            <Link to="/auth" className="flex items-center space-x-2 px-3 py-1.5 text-blue-400 border border-zinc-700 rounded-full hover:bg-blue-400/10 transition-colors">
              <LogIn size={20} />
              <span className="font-medium">Sign in</span>
            </Link>
          )}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} hidden md:block bg-[#0f0f0f] h-[calc(100vh-56px)] overflow-y-auto px-2 space-y-1 scroll-smooth shrink-0 transition-all duration-300`}>
          <SidebarItem icon={Home} label="Home" path="/" />
          <SidebarItem icon={Compass} label="Shorts" path="/shorts" />
          <SidebarItem icon={PlaySquare} label="Subscriptions" path="/subscriptions" />
          <hr className="my-3 border-zinc-800" />
          <SidebarItem icon={PlaySquare} label="Library" path="/library" />
          <SidebarItem icon={Clock} label="History" path="/history" />
          <SidebarItem icon={PlaySquare} label="Your videos" path="/your-videos" />
          <SidebarItem icon={Clock} label="Watch later" path="/watch-later" />
          <SidebarItem icon={ThumbsUp} label="Liked videos" path="/liked" />
          <hr className="my-3 border-zinc-800" />
          {isSidebarOpen && <h3 className="px-3 py-2 text-sm font-bold text-zinc-400">Explore</h3>}
          <SidebarItem icon={Compass} label="Trending" path="/trending" />
          <SidebarItem icon={Compass} label="Shopping" path="/shopping" />
          <SidebarItem icon={Compass} label="Music" path="/music" />
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-[#0f0f0f] overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
