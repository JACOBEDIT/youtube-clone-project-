
import { Video, Channel, User } from '../types';

export const INITIAL_VIDEOS: Video[] = [
  {
    videoId: "video01",
    title: "Learn React in 30 Minutes",
    thumbnailUrl: "https://picsum.photos/seed/react/800/450",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "A quick tutorial to get started with React. Master hooks, components and more.",
    channelId: "channel01",
    channelName: "Code with John",
    channelAvatar: "https://picsum.photos/seed/john/100/100",
    uploader: "user01",
    views: 15200,
    likes: 1023,
    dislikes: 45,
    uploadDate: "2024-09-20",
    category: "Web Development",
    comments: [
      {
        commentId: "comment01",
        userId: "user02",
        username: "JaneDoe",
        userAvatar: "https://picsum.photos/seed/jane/40/40",
        text: "Great video! Very helpful.",
        timestamp: "2024-09-21T08:30:00Z"
      }
    ]
  },
  {
    videoId: "video02",
    title: "Mastering Tailwind CSS",
    thumbnailUrl: "https://picsum.photos/seed/tailwind/800/450",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Build beautiful layouts with utility-first CSS.",
    channelId: "channel01",
    channelName: "Code with John",
    channelAvatar: "https://picsum.photos/seed/john/100/100",
    uploader: "user01",
    views: 8400,
    likes: 540,
    dislikes: 12,
    uploadDate: "2024-09-22",
    category: "Web Development",
    comments: []
  },
  {
    videoId: "video03",
    title: "Top 10 Nature Landscapes",
    thumbnailUrl: "https://picsum.photos/seed/nature/800/450",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Relax with some of the most beautiful views on Earth.",
    channelId: "channel02",
    channelName: "Nature Bliss",
    channelAvatar: "https://picsum.photos/seed/natureavatar/100/100",
    uploader: "user03",
    views: 125000,
    likes: 4500,
    dislikes: 200,
    uploadDate: "2024-08-15",
    category: "Nature",
    comments: []
  },
  {
    videoId: "video04",
    title: "Ultimate Gaming Setup 2024",
    thumbnailUrl: "https://picsum.photos/seed/gaming/800/450",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Check out my new RGB heavy gaming room.",
    channelId: "channel03",
    channelName: "GamerPro",
    channelAvatar: "https://picsum.photos/seed/game/100/100",
    uploader: "user04",
    views: 92000,
    likes: 3100,
    dislikes: 150,
    uploadDate: "2024-09-01",
    category: "Gaming",
    comments: []
  },
  {
    videoId: "video05",
    title: "How to Bake Sourdough Bread",
    thumbnailUrl: "https://picsum.photos/seed/bread/800/450",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    description: "Step by step guide to perfect crusty bread.",
    channelId: "channel04",
    channelName: "The Baker",
    channelAvatar: "https://picsum.photos/seed/bake/100/100",
    uploader: "user05",
    views: 45000,
    likes: 1200,
    dislikes: 10,
    uploadDate: "2024-09-10",
    category: "Cooking",
    comments: []
  },
  {
    videoId: "video06",
    title: "The Future of AI Technology",
    thumbnailUrl: "https://picsum.photos/seed/ai/800/450",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    description: "Exploring the next frontier of intelligence.",
    channelId: "channel05",
    channelName: "Tech Insight",
    channelAvatar: "https://picsum.photos/seed/tech/100/100",
    uploader: "user06",
    views: 200000,
    likes: 8000,
    dislikes: 400,
    uploadDate: "2024-07-20",
    category: "Technology",
    comments: []
  }
];

export const INITIAL_CHANNELS: Channel[] = [
  {
    channelId: "channel01",
    channelName: "Code with John",
    owner: "user01",
    description: "Coding tutorials and tech reviews by John Doe.",
    channelBanner: "https://picsum.photos/seed/banner1/1200/300",
    subscribers: 5200,
    videos: ["video01", "video02"]
  }
];
