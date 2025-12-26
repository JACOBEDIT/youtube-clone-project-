
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Video, Channel, Comment } from '../types';
import { INITIAL_VIDEOS, INITIAL_CHANNELS } from '../services/mockData';

interface AppContextType {
  currentUser: User | null;
  videos: Video[];
  channels: Channel[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addVideo: (video: Omit<Video, 'videoId' | 'uploadDate' | 'views' | 'likes' | 'dislikes' | 'comments'>) => void;
  updateVideo: (videoId: string, updates: Partial<Video>) => void;
  deleteVideo: (videoId: string) => void;
  addComment: (videoId: string, text: string) => void;
  editComment: (videoId: string, commentId: string, text: string) => void;
  deleteComment: (videoId: string, commentId: string) => void;
  createChannel: (name: string, description: string, banner: string) => string;
  getChannelById: (id: string) => Channel | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [videos, setVideos] = useState<Video[]>(() => {
    const saved = localStorage.getItem('videos');
    return saved ? JSON.parse(saved) : INITIAL_VIDEOS;
  });
  const [channels, setChannels] = useState<Channel[]>(() => {
    const saved = localStorage.getItem('channels');
    return saved ? JSON.parse(saved) : INITIAL_CHANNELS;
  });

  useEffect(() => {
    localStorage.setItem('videos', JSON.stringify(videos));
    localStorage.setItem('channels', JSON.stringify(channels));
  }, [videos, channels]);

  const login = async (email: string, password: string) => {
    // Simulating API call
    if (email && password) {
      const mockUser: User = {
        userId: 'user01',
        username: email.split('@')[0],
        email: email,
        avatar: `https://picsum.photos/seed/${email}/40/40`,
        channels: ['channel01']
      };
      setCurrentUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  const register = async (username: string, email: string, password: string) => {
    if (username && email && password) {
      const mockUser: User = {
        userId: `user_${Date.now()}`,
        username,
        email,
        avatar: `https://picsum.photos/seed/${username}/40/40`,
        channels: []
      };
      setCurrentUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
  };

  const addVideo = (videoData: any) => {
    const newVideo: Video = {
      ...videoData,
      videoId: `video_${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0],
      views: 0,
      likes: 0,
      dislikes: 0,
      comments: []
    };
    setVideos(prev => [newVideo, ...prev]);
  };

  const updateVideo = (videoId: string, updates: Partial<Video>) => {
    setVideos(prev => prev.map(v => v.videoId === videoId ? { ...v, ...updates } : v));
  };

  const deleteVideo = (videoId: string) => {
    setVideos(prev => prev.filter(v => v.videoId !== videoId));
  };

  const addComment = (videoId: string, text: string) => {
    if (!currentUser) return;
    const newComment: Comment = {
      commentId: `comment_${Date.now()}`,
      userId: currentUser.userId,
      username: currentUser.username,
      userAvatar: currentUser.avatar,
      text,
      timestamp: new Date().toISOString()
    };
    setVideos(prev => prev.map(v => 
      v.videoId === videoId ? { ...v, comments: [newComment, ...v.comments] } : v
    ));
  };

  const editComment = (videoId: string, commentId: string, text: string) => {
    setVideos(prev => prev.map(v => {
      if (v.videoId === videoId) {
        return {
          ...v,
          comments: v.comments.map(c => c.commentId === commentId ? { ...c, text } : c)
        };
      }
      return v;
    }));
  };

  const deleteComment = (videoId: string, commentId: string) => {
    setVideos(prev => prev.map(v => {
      if (v.videoId === videoId) {
        return {
          ...v,
          comments: v.comments.filter(c => c.commentId !== commentId)
        };
      }
      return v;
    }));
  };

  const createChannel = (name: string, description: string, banner: string) => {
    const newChannel: Channel = {
      channelId: `channel_${Date.now()}`,
      channelName: name,
      owner: currentUser?.userId || 'unknown',
      description,
      channelBanner: banner || "https://picsum.photos/seed/newbanner/1200/300",
      subscribers: 0,
      videos: []
    };
    setChannels(prev => [...prev, newChannel]);
    if (currentUser) {
      const updatedUser = { ...currentUser, channels: [...currentUser.channels, newChannel.channelId] };
      setCurrentUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
    return newChannel.channelId;
  };

  const getChannelById = (id: string) => channels.find(c => c.channelId === id);

  return (
    <AppContext.Provider value={{ 
      currentUser, videos, channels, login, register, logout, 
      addVideo, updateVideo, deleteVideo, 
      addComment, editComment, deleteComment,
      createChannel, getChannelById
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
