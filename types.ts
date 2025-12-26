
export interface User {
  userId: string;
  username: string;
  email: string;
  avatar: string;
  channels: string[];
}

export interface Comment {
  commentId: string;
  userId: string;
  username: string;
  userAvatar: string;
  text: string;
  timestamp: string;
}

export interface Video {
  videoId: string;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
  description: string;
  channelId: string;
  channelName: string;
  channelAvatar: string;
  uploader: string;
  views: number;
  likes: number;
  dislikes: number;
  uploadDate: string;
  category: string;
  comments: Comment[];
}

export interface Channel {
  channelId: string;
  channelName: string;
  owner: string;
  description: string;
  channelBanner: string;
  subscribers: number;
  videos: string[];
}
