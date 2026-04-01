import { SoundSettings } from '../components/SoundSettings';
import { OnboardingTour } from '../components/OnboardingTour';
import { supabase } from '../lib/supabase';
import { soundManager } from '../services/soundManager';
import React, { useState, useEffect, useRef, memo, useCallback } from 'react';
import { useNotifications } from '../hooks/useNotifications';
import { ShareButton } from '../components/ShareButton';
import CommentInput from '../components/CommentInput';
import MessageInput from '../components/MessageInput';
import { GroupChat } from '../components/GroupChat';
import { WhatsAppShare } from '../components/WhatsAppShare';
import { ThoughtStream } from '../components/ThoughtStream';
import { NotificationModal } from '../components/NotificationModal';
import { Drafts } from '../components/Drafts';
import { Sparkles } from 'lucide-react';
import { 
  Home, Search, Compass, Heart, User, PlusSquare, 
  MessageCircle, Send, MoreHorizontal, Bookmark, 
  Phone, Video, Settings, LogOut, Palette, X,
  ArrowLeft, Check, Globe, Lock, Upload,
  Bell, HelpCircle, Camera, Image, Video as VideoIcon,
  Smile, Paperclip, Mic, Trash2, Edit2, CheckCircle,
  Clock, Users, TrendingUp, Calendar, Star, Zap,
  Eye, EyeOff, Shield, AlertTriangle, Download, Music,
  Gift, Flag, Volume2, VolumeX, Maximize2, Minimize2,
  Play, Pause, File, FileText, FileImage, FileVideo,
  Save, Award, Flame  // ← Add Award and Flame here
} from 'lucide-react';
const ForestLayout: React.FC = () => {
  // ============ USER STATE ============
  const [currentUser, setCurrentUser] = useState({
    id: 1,
    name: 'LovableWriter',
    username: '@lovablewriter',
    avatar: '🌙',
    profileImage: null as string | null,
    bio: 'Storyteller | Dreamer | Magic Weaver ✨',
    email: 'lovablewriter@email.com',
    followers: 1247,
    following: 234,
    stories: 47,
    isPrivate: false,
    verified: true,
    phone: '+1 234 567 8900'
  });

  // ============ POSTS STATE ============
  const [posts, setPosts] = useState([
    {
      id: 1,
      userId: 2,
      username: 'jav.e',
      userAvatar: 'J',
      userImage: null,
      location: 'San Francisco, CA',
      timeAgo: '3 hours ago',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format',
      video: null,
      caption: 'Sunset hike at Battery Hill\nViews like this never get old!',
      hashtags: '#SanFrancisco #Hiking #GoldenHour',
      likes: 24500,
      comments: [
        { id: 1, username: 'sarah.w', text: 'Stunning shot! 🌅', time: '2h ago', likes: 12, gif: null, video: null },
        { id: 2, username: 'mike_95', text: 'Beautiful view!', time: '1h ago', likes: 3, gif: null, video: null }
      ],
      liked: false,
      saved: false
    },
    {
      id: 2,
      userId: 3,
      username: 'travelwithlena',
      userAvatar: 'L',
      userImage: null,
      location: 'Redwood Forest',
      timeAgo: '5 hours ago',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format',
      video: null,
      caption: 'Walking through ancient trees 🌲✨',
      hashtags: '#Redwoods #Nature #Magic',
      likes: 12800,
      comments: [
        { id: 1, username: 'jav.e', text: 'So magical! ✨', time: '3h ago', likes: 5, gif: null, video: null }
      ],
      liked: false,
      saved: false
    }
  ]);

  // ============ GROUP CHAT STATE ============
  const [showGroupChat, setShowGroupChat] = useState<number | null>(null);
  const [groups, setGroups] = useState([
    { id: 1, name: 'Writers Circle', members: 3, unread: 2, lastMessage: 'Let\'s share our stories!' }
  ]);

  // ============ STORIES STATE ============
  const [stories, setStories] = useState([
    { id: 1, username: 'Your Story', avatar: '🌙', isAdd: true, viewed: false, image: null, viewers: [] as string[], likes: [] as string[] },
    { id: 2, username: 'jav.e', avatar: 'J', image: null, viewed: false, time: '2h ago', viewers: ['sarah.w', 'mike_95'], likes: ['sarah.w'] },
    { id: 3, username: 'sarah.w', avatar: 'S', image: null, viewed: false, time: '3h ago', viewers: ['jav.e'], likes: [] },
    { id: 4, username: 'mike_95', avatar: 'M', image: null, viewed: true, time: '1d ago', viewers: [], likes: [] },
    { id: 5, username: 'travelwithlena', avatar: 'L', image: null, viewed: false, time: '5h ago', viewers: ['jav.e', 'sarah.w'], likes: ['jav.e'] },
  ]);

  // ============ CHAT STATE ============
  const [messages, setMessages] = useState<{[key: string]: Array<{id: number, text: string, time: string, isOwn: boolean, delivered?: boolean, read?: boolean, audio?: string, video?: string, file?: {name: string, url: string, type: string}}>}>({
    'Sarah Meyer': [
      { id: 1, text: 'Hey are you writing tonight?', time: '2:30 PM', isOwn: false, delivered: true, read: true },
      { id: 2, text: 'Yes! Working on the new chapter', time: '2:31 PM', isOwn: true, delivered: true, read: true },
      { id: 3, text: 'Can\'t wait to read it!', time: '2:32 PM', isOwn: false, delivered: true, read: false },
    ],
    'ElaraWrites': [
      { id: 1, text: 'I loved your new story!', time: '3:00 PM', isOwn: false, delivered: true, read: true },
    ],
  });
  
  // ============ OTHER STATE ============
  const [newMessage, setNewMessage] = useState('');
  const [selectedChat, setSelectedChat] = useState('Sarah Meyer');
  const [activePage, setActivePage] = useState('home');
  const [showSettings, setShowSettings] = useState(false);
const [showOnboarding, setShowOnboarding] = useState(true);
const [showNotifications, setShowNotifications] = useState(false);
const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications(currentUser.id.toString());
  const [backgroundImage, setBackgroundImage] = useState('https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [searchQuery, setSearchQuery] = useState('');
  const [commentText, setCommentText] = useState<{[key: number]: string}>({});
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostCaption, setNewPostCaption] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [newPostVideo, setNewPostVideo] = useState<string | null>(null);
  const [newPostType, setNewPostType] = useState<'image' | 'video'>('image');
  const [showStoryViewer, setShowStoryViewer] = useState<any>(null);
  const [showStoryViewers, setShowStoryViewers] = useState<any>(null);
  const [followedUsers, setFollowedUsers] = useState<number[]>([2, 3]);
  const [showGifPicker, setShowGifPicker] = useState<number | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState<number | null>(null);
  const [uploadingFile, setUploadingFile] = useState<{chat: string, type: string} | null>(null);
  const [showSafetyModal, setShowSafetyModal] = useState(false);
  const [commentGif, setCommentGif] = useState<{[key: number]: string | null}>({});
  const [commentVideo, setCommentVideo] = useState<{[key: number]: string | null}>({});
  const [editingPost, setEditingPost] = useState<any>(null);
  const [showDrafts, setShowDrafts] = useState(false);
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);
  const [showSoundSettings, setShowSoundSettings] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showThoughtStream, setShowThoughtStream] = useState(false);
  // GIFs list
  const popularGifs = [
    'https://media.giphy.com/media/3o7abB06u9bNzA8LC8/giphy.gif',
    'https://media.giphy.com/media/l0MYt5jH6gk5/200.gif',
    'https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif',
    'https://media.giphy.com/media/xUPGcguWZHRC2HyBRS/giphy.gif',
  ];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
useEffect(() => {
  if (!currentUser.id) return;
  
  const subscription = supabase
    .channel('notifications-channel')
    .on('postgres_changes', 
      { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${currentUser.id}` },
      (payload) => {
        setToast({
          title: payload.new.title,
          message: payload.new.content
        });
        setTimeout(() => setToast(null), 3000);
      }
    )
    .subscribe();

  return () => subscription.unsubscribe();
}, [currentUser.id]);

  // Users list
  const [allUsers] = useState([
    { id: 1, name: 'LovableWriter', username: '@lovablewriter', avatar: '🌙', bio: 'Storyteller | Dreamer', followers: 1247, isFollowing: false, isCurrentUser: true, verified: true },
    { id: 2, name: 'jav.e', username: '@jav.e', avatar: 'J', bio: 'Adventure seeker 🌲✨', followers: 3420, isFollowing: true, verified: false },
    { id: 3, name: 'sarah.w', username: '@sarah.w', avatar: 'S', bio: 'Photographer | Nature lover 📸', followers: 2891, isFollowing: true, verified: true },
    { id: 4, name: 'mike_95', username: '@mike_95', avatar: 'M', bio: 'Writer | Explorer', followers: 1567, isFollowing: false, verified: false },
    { id: 5, name: 'travelwithlena', username: '@travelwithlena', avatar: 'L', bio: 'Travel blogger 🌍', followers: 5678, isFollowing: false, verified: true },
  ]);

  const conversations = [
    { id: 1, name: 'Sarah Meyer', message: 'Hey are you writing tonight?', time: '2m', unread: true, avatar: 'S', online: true, typing: false },
    { id: 2, name: 'ElaraWrites', message: 'I loved your new story!', time: '3h', unread: true, avatar: 'E', online: true, typing: false },
    { id: 3, name: 'AlexKnight', message: 'That was an amazing twist!', time: '5h', unread: false, avatar: 'A', online: false, typing: false },
  ];

  const displayStories = [
    { username: 'Your Story', avatar: '🌙', isAdd: true, viewed: false },
    { username: 'jav.e', avatar: 'J', viewed: false },
    { username: 'sarah.w', avatar: 'S', viewed: false },
    { username: 'mike_95', avatar: 'M', viewed: true },
    { username: 'travelwithlena', avatar: 'L', viewed: false },
  ];

  const transparentStyle = {
    background: 'rgba(0, 0, 0, 0.2)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    borderRadius: '20px'
  };

  // ============ FUNCTIONS ============
  
  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentUser({ ...currentUser, profileImage: reader.result as string });
        alert('Profile picture updated!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreatePost = () => {
    if ((newPostImage || newPostVideo) && newPostCaption) {
      const newPost = {
        id: posts.length + 1,
        userId: 1,
        username: currentUser.name,
        userAvatar: currentUser.avatar,
        userImage: currentUser.profileImage,
        location: 'Current Location',
        timeAgo: 'Just now',
        image: newPostImage || '',
        video: newPostVideo || null,
        caption: newPostCaption,
        hashtags: '#NewStory',
        likes: 0,
        comments: [],
        liked: false,
        saved: false
      };
      setPosts([newPost, ...posts]);
      setNewPostCaption('');
      setNewPostImage(null);
      setNewPostVideo(null);
      setShowCreatePost(false);
      alert('Post created!');
    }
  };

  const handlePostImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewPostImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handlePostVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewPostVideo(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleCreateStory = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newStory = {
          id: stories.length + 1,
          username: currentUser.name,
          avatar: currentUser.avatar,
          isAdd: false,
          viewed: false,
          image: reader.result as string,
          time: 'Just now',
          viewers: [],
          likes: []
        };
        setStories([newStory, ...stories.filter(s => !s.isAdd)]);
        alert('Story uploaded!');
      };
      reader.readAsDataURL(file);
    }
  };

  const viewStory = (story: any) => {
    if (!story.isAdd) {
      setShowStoryViewer(story);
      setStories(stories.map(s => s.id === story.id ? { ...s, viewed: true, viewers: [...s.viewers, currentUser.name] } : s));
    }
  };

  const viewStoryViewers = (story: any) => {
    setShowStoryViewers(story);
  };

  const likeStory = (storyId: number) => {
    setStories(stories.map(s => s.id === storyId ? { ...s, likes: [...s.likes, currentUser.name] } : s));
    alert('Liked story!');
  };

  const followUser = (userId: number) => {
    setFollowedUsers([...followedUsers, userId]);
    setNotifications([{
      id: notifications.length + 1,
      user: allUsers.find(u => u.id === userId)?.name || '',
      action: 'started following you',
      time: 'Just now',
      read: false,
      type: 'follow'
    }, ...notifications]);
  };

  const unfollowUser = (userId: number) => {
    setFollowedUsers(followedUsers.filter(id => id !== userId));
  };
const createNotification = async (userId: string, title: string, content: string, type: string, entityId?: string) => {
  const { data: { user } } = await supabase.auth.getUser();
  await supabase
    .from('notifications')
    .insert([{
      user_id: userId,
      actor_id: user?.id,
      title,
      content,
      type,
      entity_id: entityId,
      is_read: false
    }]);
};
const playNotificationSound = () => {
  // You can change this to any sound you want!
  soundManager.playBuiltIn('gentle'); // Options: 'ding', 'pop', 'chime', 'beep', 'gentle'
};
 const handleLike = async (postId: number) => {
  setPosts(posts.map(post => {
    if (post.id === postId) {
      const newLiked = !post.liked;
      if (newLiked && post.userId !== currentUser.id) {
        // Send notification to post owner
        createNotification(
          post.userId.toString(),
          'New Like',
          `${currentUser.name} liked your post: "${post.caption.substring(0, 50)}..."`,
          'like',
          postId.toString()
        );
        playNotificationSound();
      }
      return { ...post, liked: newLiked, likes: post.liked ? post.likes - 1 : post.likes + 1 };
    }
    return post;
  }));
};

  const handleSave = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, saved: !post.saved } : post
    ));
    alert(post.saved ? 'Removed from saved' : 'Saved to collection');
  };

const handleAddComment = async (postId: number, text: string) => {
  if (text.trim()) {
    const post = posts.find(p => p.id === postId);
    if (post && post.userId !== currentUser.id) {
      createNotification(
        post.userId.toString(),
        'New Comment',
        `${currentUser.name} commented: "${text.substring(0, 50)}..."`,
        'comment',
        postId.toString()
      );
      playNotificationSound();
    }
    
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, {
            id: post.comments.length + 1,
            username: currentUser.name,
            text: text,
            time: 'Just now',
            likes: 0,
            gif: null,
            video: null
          }]
        };
      }
      return post;
    }));
  }
};

  const handleSendMessage = (text: string) => {
    if (text.trim()) {
      setMessages({
        ...messages,
        [selectedChat]: [
          ...(messages[selectedChat] || []),
          {
            id: (messages[selectedChat]?.length || 0) + 1,
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isOwn: true,
            delivered: true,
            read: false
          }
        ]
      });
    }
  };

  const sendFile = (chatName: string, type: 'audio' | 'video' | 'file') => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = type === 'audio' ? 'audio/*' : type === 'video' ? 'video/*' : '*/*';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setMessages({
            ...messages,
            [chatName]: [
              ...(messages[chatName] || []),
              {
                id: (messages[chatName]?.length || 0) + 1,
                text: '',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                isOwn: true,
                delivered: true,
                read: false,
                file: {
                  name: file.name,
                  url: reader.result as string,
                  type: file.type
                }
              }
            ]
          });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const startCall = (type: string) => {
    alert(`📞 ${type} call with ${selectedChat}...\n\nThis would connect to a real call service in production.`);
  };

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundImage(reader.result as string);
        alert('Background updated!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditProfile = () => {
    const newName = prompt('Enter your name:', currentUser.name);
    const newBio = prompt('Enter your bio:', currentUser.bio);
    if (newName) setCurrentUser({ ...currentUser, name: newName });
    if (newBio) setCurrentUser({ ...currentUser, bio: newBio });
    alert('Profile updated!');
  };

  const updateSafetySetting = (setting: string, value: boolean) => {
    alert(`${setting} updated to ${value ? 'ON' : 'OFF'}`);
  };

  const searchResults = {
    users: allUsers.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                 u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                 u.bio.toLowerCase().includes(searchQuery.toLowerCase())),
    posts: posts.filter(p => p.caption.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.hashtags.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.username.toLowerCase().includes(searchQuery.toLowerCase()))
  };

  // ============ MODALS ============
  const StoryViewersModal = () => {
    if (!showStoryViewers) return null;
    return (
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1001, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowStoryViewers(null)}>
        <div style={{ width: '90%', maxWidth: '400px', ...transparentStyle, padding: '24px' }} onClick={(e) => e.stopPropagation()}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ color: 'white' }}>Story Views</h3>
            <button onClick={() => setShowStoryViewers(null)}><X size={20} color="white" /></button>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <h4 style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>VIEWERS ({showStoryViewers.viewers?.length || 0})</h4>
            {showStoryViewers.viewers?.map((viewer: string, i: number) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginTop: '8px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{viewer[0]}</div>
                <span style={{ color: 'white' }}>{viewer}</span>
              </div>
            ))}
          </div>
          <div>
            <h4 style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>LIKES ({showStoryViewers.likes?.length || 0})</h4>
            {showStoryViewers.likes?.map((like: string, i: number) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginTop: '8px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{like[0]}</div>
                <span style={{ color: 'white' }}>{like}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const SafetyModal = () => (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowSafetyModal(false)}>
      <div style={{ width: '90%', maxWidth: '500px', ...transparentStyle, padding: '24px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h2 style={{ color: 'white' }}>Safety & Privacy</h2>
          <button onClick={() => setShowSafetyModal(false)}><X size={24} color="white" /></button>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px' }}>
            <div><span style={{ color: 'white' }}>Blocked Users</span><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Manage blocked accounts</div></div>
            <button onClick={() => alert('Blocked users list')} style={{ padding: '6px 12px', borderRadius: '20px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white' }}>Manage</button>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px' }}>
            <div><span style={{ color: 'white' }}>Muted Accounts</span><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Hide posts and stories</div></div>
            <button onClick={() => alert('Muted users list')} style={{ padding: '6px 12px', borderRadius: '20px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white' }}>Manage</button>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px' }}>
            <div><span style={{ color: 'white' }}>Sensitive Content</span><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Filter sensitive posts</div></div>
            <button onClick={() => updateSafetySetting('Sensitive Content', true)} style={{ width: '44px', height: '24px', borderRadius: '24px', background: '#7c9cff', border: 'none', cursor: 'pointer' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'white', margin: '2px 22px' }} />
            </button>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px' }}>
            <div><span style={{ color: 'white' }}>Comment Controls</span><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Who can comment on your posts</div></div>
            <select style={{ padding: '6px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white' }}>
              <option>Everyone</option><option>People you follow</option><option>Only you</option>
            </select>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
            <div><span style={{ color: 'white' }}>Report a Problem</span><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Report bugs or issues</div></div>
            <button onClick={() => alert('Report form opened')} style={{ padding: '6px 12px', borderRadius: '20px', background: '#ff6b6b', border: 'none', color: 'white' }}>Report</button>
          </div>
        </div>
        
        <button onClick={() => setShowSafetyModal(false)} style={{ width: '100%', padding: '12px', borderRadius: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', color: 'white', cursor: 'pointer' }}>Done</button>
      </div>
    </div>
  );

    const EditPostModal = () => {
    if (!editingPost) return null;
    const [newCaption, setNewCaption] = useState(editingPost.caption);
    
    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.8)',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }} onClick={() => setEditingPost(null)}>
        <div style={{
          background: '#1a1a2e',
          borderRadius: '20px',
          padding: '24px',
          width: '400px'
        }} onClick={(e) => e.stopPropagation()}>
          <h3 style={{ color: 'white', marginBottom: '16px' }}>Edit Post</h3>
          <textarea
            value={newCaption}
            onChange={(e) => setNewCaption(e.target.value)}
            rows={4}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              outline: 'none',
              marginBottom: '16px',
              resize: 'none'
            }}
          />
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setEditingPost(null)}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setPosts(posts.map(post => 
                  post.id === editingPost.id ? { ...post, caption: newCaption } : post
                ));
                setEditingPost(null);
                alert('Post updated!');
              }}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                border: 'none',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Save
            </button>
          </div>
        </div>
              {/* Floating Action Button - Thought Drop */}
      <button
        onClick={() => setShowThoughtStream(true)}
        style={{
          position: 'fixed',
          bottom: isMobile ? '80px' : '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          zIndex: 100,
          transition: 'all 0.3s ease',
          animation: 'float 2s ease-in-out infinite'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        <Sparkles size={28} color="white" />
      </button>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
      </div>
    );
  };
  // ============ HOME PAGE ============
  const HomePage = () => (
    <div style={{ paddingBottom: isMobile ? '70px' : '20px' }}>
      {/* Share your first story banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(100,150,255,0.1), rgba(100,150,255,0.05))',
        borderRadius: '16px',
        padding: '16px',
        margin: '12px',
        textAlign: 'center',
        border: '1px solid rgba(100,150,255,0.3)'
      }}>
        <p style={{ color: 'white', marginBottom: '12px' }}>
          ✨ Share your first story and get featured! ✨
        </p>
        <button
          onClick={() => setShowCreatePost(true)}
          style={{
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            border: 'none',
            padding: '8px 20px',
            borderRadius: '24px',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          Write Now →
        </button>
      </div>
      
      {/* Stories */}
      <div style={{ ...transparentStyle, margin: '12px', padding: '12px', overflowX: 'auto', display: 'flex', gap: '12px' }}>
        {displayStories.map((story, index) => (
          <div key={index} onClick={() => story.isAdd ? document.getElementById('story-upload')?.click() : viewStory(stories.find(s => s.username === story.username))} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '50%',
              background: story.isAdd ? 'linear-gradient(135deg, #667eea, #764ba2)' : story.viewed ? 'rgba(255,255,255,0.3)' : 'linear-gradient(135deg, #ff6b6b, #feca57)',
              padding: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>
                {story.isAdd ? '➕' : story.avatar}
              </div>
            </div>
            <span style={{ fontSize: '10px', color: 'white', textShadow: '0 0 5px rgba(0,0,0,0.5)' }}>{story.username}</span>
          </div>
        ))}
        <input id="story-upload" type="file" accept="image/*" onChange={handleCreateStory} style={{ display: 'none' }} />
      </div>
      
      {/* Create Post */}
      <div style={{ ...transparentStyle, margin: '12px', padding: '12px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setShowCreatePost(true)}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {currentUser.profileImage ? <img src={currentUser.profileImage} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : currentUser.avatar}
        </div>
        <input 
          type="text" 
          placeholder="What's on your mind?" 
          style={{ 
            flex: 1, 
            background: 'rgba(255,255,255,0.1)', 
            border: 'none', 
            borderRadius: '24px', 
            padding: '10px 16px', 
            color: 'white', 
            fontSize: '14px', 
            outline: 'none', 
            cursor: 'pointer' 
          }} 
          readOnly 
          onClick={() => setShowCreatePost(true)}
        />
        <PlusSquare size={22} style={{ color: 'rgba(255,255,255,0.7)' }} />
      </div>
      
      {/* Posts */}
      {posts.map((post) => (
        <div key={post.id} style={{ ...transparentStyle, margin: '12px', overflow: 'hidden' }}>
          <div style={{ padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                {post.userImage ? <img src={post.userImage} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : post.userAvatar}
              </div>
              <div>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.username}</span>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px' }}>•</span>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px' }}>{post.timeAgo}</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>{post.location}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <MoreHorizontal size={18} style={{ color: 'white', cursor: 'pointer' }} />
              {post.userId === currentUser.id && (
                <>
                  <button onClick={() => setEditingPost(post)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Edit2 size={18} color="white" />
                  </button>
                  <button onClick={() => { if (window.confirm('Delete this post?')) setPosts(posts.filter(p => p.id !== post.id)); }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Trash2 size={18} color="#ff6b6b" />
                  </button>
                </>
              )}
            </div>
          </div>
          
          {post.image && <div style={{ width: '100%', aspectRatio: '1 / 1', backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center', cursor: 'pointer' }} />}
          {post.video && <video src={post.video} controls style={{ width: '100%', maxHeight: '500px' }} />}
          
          <div style={{ padding: '10px 12px', display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button onClick={() => handleLike(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                {post.liked ? <Heart size={22} fill="#ff6b6b" color="#ff6b6b" /> : <Heart size={22} color="white" />}
              </button>
              <MessageCircle size={22} color="white" style={{ cursor: 'pointer' }} />
              <ShareButton postId={post.id} postTitle={post.caption.split('\n')[0]} />
              <WhatsAppShare postId={post.id} postTitle={post.caption.split('\n')[0]} />
            </div>
            <button onClick={() => handleSave(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              {post.saved ? <Bookmark size={22} fill="#feca57" color="#feca57" /> : <Bookmark size={22} color="white" />}
            </button>
          </div>
          
          <div style={{ padding: '0 12px' }}><span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.likes.toLocaleString()} likes</span></div>
          <div style={{ padding: '6px 12px' }}>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.username}</span>
            <span style={{ color: 'white', fontSize: '13px', marginLeft: '6px' }}>{post.caption.split('\n')[0]}</span>
            <div style={{ color: '#a0c0ff', fontSize: '11px', marginTop: '4px' }}>{post.hashtags}</div>
          </div>
          
          {post.comments.length > 0 && (
            <div style={{ padding: '0 12px 10px 12px' }}>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', cursor: 'pointer' }}>View all {post.comments.length} comments</span>
              <div style={{ marginTop: '6px' }}>
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '12px' }}>{post.comments[0].username}</span>
                <span style={{ color: 'white', fontSize: '12px', marginLeft: '6px' }}>{post.comments[0].text}</span>
                {post.comments[0].gif && <img src={post.comments[0].gif} style={{ width: '100px', marginTop: '4px', borderRadius: '8px' }} />}
              </div>
            </div>
          )}
            {/* Featured Stories */}
<div style={{
  background: 'linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,215,0,0.05))',
  borderRadius: '16px',
  padding: '16px',
  margin: '12px',
  border: '1px solid rgba(255,215,0,0.3)'
}}>
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
    <Award size={20} color="#fbbf24" />
    <span style={{ color: 'white', fontWeight: 'bold' }}>Featured Stories</span>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    {posts.slice(0, 2).map(post => (
      <div key={post.id} style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '12px',
        cursor: 'pointer'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '8px',
          backgroundImage: post.image ? `url(${post.image})` : 'linear-gradient(135deg, #667eea, #764ba2)',
          backgroundSize: 'cover'
        }} />
        <div style={{ flex: 1 }}>
          <div style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.caption.substring(0, 40)}...</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>by {post.username}</div>
        </div>
        <button style={{
          padding: '6px 12px',
          borderRadius: '20px',
          background: 'rgba(255,215,0,0.2)',
          border: '1px solid rgba(255,215,0,0.5)',
          color: '#fbbf24',
          cursor: 'pointer',
          fontSize: '11px'
        }}>Read</button>
      </div>
    ))}
  </div>
</div>
          
          <CommentInput postId={post.id} onAddComment={handleAddComment} />
        </div>
      ))}
    </div>
  );
  // ============ SEARCH PAGE ============
  const SearchPage = () => (
    <div style={{ padding: '12px' }}>
      <div style={{ ...transparentStyle, marginBottom: '16px', padding: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Search size={20} style={{ color: 'rgba(255,255,255,0.6)' }} />
        <input type="text" placeholder="Search people, posts, hashtags..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', fontSize: '16px', outline: 'none' }} />
        {searchQuery && <X size={18} style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.6)' }} onClick={() => setSearchQuery('')} />}
      </div>
      
      {searchQuery ? (
        <>
          {searchResults.users.filter(u => !u.isCurrentUser).length > 0 && (
            <div style={{ ...transparentStyle, marginBottom: '16px', padding: '16px' }}>
              <h3 style={{ color: 'white', marginBottom: '12px', fontSize: '14px' }}>👥 PEOPLE</h3>
              {searchResults.users.filter(u => !u.isCurrentUser).map(user => (
                <div key={user.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>{user.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div><span style={{ color: 'white', fontWeight: 'bold' }}>{user.name}</span>{user.verified && <CheckCircle size={12} color="#7c9cff" />}</div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px' }}>{user.bio}</div>
                  </div>
                  <button onClick={() => followedUsers.includes(user.id) ? unfollowUser(user.id) : followUser(user.id)} style={{ padding: '6px 16px', borderRadius: '20px', background: followedUsers.includes(user.id) ? 'rgba(100,150,255,0.3)' : 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer' }}>
                    {followedUsers.includes(user.id) ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))}
            </div>
          )}
          {searchResults.posts.length > 0 && (
            <div style={{ ...transparentStyle, padding: '16px' }}>
              <h3 style={{ color: 'white', marginBottom: '12px', fontSize: '14px' }}>📝 POSTS</h3>
              {searchResults.posts.map(post => (
                <div key={post.id} style={{ marginBottom: '12px', padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{post.userAvatar}</div>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>{post.username}</span>
                  </div>
                  <p style={{ color: 'white', fontSize: '13px' }}>{post.caption.split('\n')[0]}</p>
                  <div style={{ color: '#a0c0ff', fontSize: '11px' }}>{post.hashtags}</div>
                </div>
              ))}
            </div>
          )}
          {searchResults.users.filter(u => !u.isCurrentUser).length === 0 && searchResults.posts.length === 0 && (
            <div style={{ ...transparentStyle, padding: '40px', textAlign: 'center' }}><p style={{ color: 'rgba(255,255,255,0.6)' }}>No results found for "{searchQuery}"</p></div>
          )}
        </>
      ) : (
        <div style={{ ...transparentStyle, padding: '20px', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>Search for people, posts, or hashtags</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
            {['#Nature', '#Writing', '#Stories', '#Magic', '#Adventure', '#Forest', '#Sunset', '#Travel'].map(tag => (
              <button key={tag} onClick={() => setSearchQuery(tag)} style={{ padding: '6px 12px', borderRadius: '20px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer', fontSize: '12px' }}>{tag}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
  // ============ MESSAGES PAGE ============
  const MessagesPage = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: isMobile ? 'calc(100vh - 70px)' : 'auto', padding: '12px' }}>
      {!selectedChat || isMobile ? (
        <div style={{ ...transparentStyle, padding: '16px' }}>
          <h3 style={{ color: 'white', marginBottom: '12px' }}>Messages</h3>
          
          {/* Create Group Button */}
          <div style={{ marginBottom: '16px' }}>
            <button onClick={() => setShowGroupChat(1)} style={{ width: '100%', padding: '12px', borderRadius: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <Users size={18} /> Create New Group
            </button>
          </div>
          
          {/* Groups List */}
          {groups.map(group => (
            <div key={group.id} onClick={() => setShowGroupChat(group.id)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '16px', marginBottom: '8px', cursor: 'pointer', background: 'rgba(255,255,255,0.05)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>👥</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'white', fontWeight: group.unread ? 'bold' : 'normal' }}>{group.name}</span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}>2m ago</span>
                </div>
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{group.lastMessage}</span>
              </div>
              {group.unread > 0 && <div style={{ width: '20px', height: '20px', background: '#7c9cff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: 'white' }}>{group.unread}</div>}
            </div>
          ))}
          
          {/* Conversations List */}
          {conversations.map(conv => (
            <div key={conv.id} onClick={() => setSelectedChat(conv.name)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px', cursor: 'pointer' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>{conv.avatar}</div>
                {conv.online && <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '10px', height: '10px', borderRadius: '50%', background: '#4ade80', border: '2px solid #000' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div><span style={{ color: 'white', fontWeight: conv.unread ? 'bold' : 'normal' }}>{conv.name}</span><span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px', float: 'right' }}>{conv.time}</span></div>
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{conv.message}</span>
                {conv.typing && <span style={{ color: '#7c9cff', fontSize: '10px' }}>typing...</span>}
              </div>
              {conv.unread && <div style={{ width: '8px', height: '8px', background: '#7c9cff', borderRadius: '50%' }} />}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ ...transparentStyle, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
          {/* Chat Header with Call Buttons */}
          <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isMobile && <ArrowLeft size={20} style={{ cursor: 'pointer', color: 'white' }} onClick={() => setSelectedChat('')} />}
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{selectedChat[0]}</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: 'white', fontWeight: 'bold' }}>{selectedChat}</div>
              <div style={{ color: '#4ade80', fontSize: '11px' }}>Online</div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => sendFile(selectedChat, 'audio')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '50%', transition: 'all 0.2s' }}>
                <Mic size={18} color="white" />
              </button>
              <button onClick={() => sendFile(selectedChat, 'video')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '50%', transition: 'all 0.2s' }}>
                <Video size={18} color="white" />
              </button>
              <button onClick={() => sendFile(selectedChat, 'file')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '50%', transition: 'all 0.2s' }}>
                <Paperclip size={18} color="white" />
              </button>
              <button onClick={() => startCall('Audio')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '50%', transition: 'all 0.2s' }}>
                <Phone size={18} color="white" />
              </button>
              <button onClick={() => startCall('Video')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', borderRadius: '50%', transition: 'all 0.2s' }}>
                <VideoIcon size={18} color="white" />
              </button>
            </div>
          </div>
          
          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
            {(messages[selectedChat] || []).map((msg) => (
              <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isOwn ? 'flex-end' : 'flex-start', marginBottom: '12px' }}>
                <div style={{ maxWidth: '75%', background: msg.isOwn ? 'rgba(100,150,255,0.4)' : 'rgba(255,255,255,0.15)', padding: '10px 14px', borderRadius: msg.isOwn ? '18px 18px 4px 18px' : '18px 18px 18px 4px' }}>
                  {msg.text}
                  {msg.file && (
                    <div style={{ marginTop: '8px', padding: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {msg.file.type.startsWith('image/') && <Image size={20} />}
                      {msg.file.type.startsWith('video/') && <VideoIcon size={20} />}
                      {msg.file.type.startsWith('audio/') && <Music size={20} />}
                      <span style={{ fontSize: '12px' }}>{msg.file.name}</span>
                      <Download size={14} style={{ cursor: 'pointer' }} onClick={() => window.open(msg.file?.url)} />
                    </div>
                  )}
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {msg.time}
                    {msg.isOwn && msg.read && <CheckCircle size={10} color="#4ade80" />}
                    {msg.isOwn && msg.delivered && !msg.read && <CheckCircle size={10} color="rgba(255,255,255,0.5)" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Message Input */}
          <MessageInput onSendMessage={handleSendMessage} />
        </div>
      )}
    </div>
  );
  // ============ NOTIFICATIONS PAGE ============
  const NotificationsPage = () => (
    <div style={{ padding: '12px' }}>
      <div style={{ ...transparentStyle, padding: '16px' }}>
        <h3 style={{ color: 'white', marginBottom: '16px' }}>Notifications</h3>
        {notifications.map(notif => (
          <div key={notif.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: notif.read ? 'transparent' : 'rgba(100,150,255,0.1)', borderRadius: '12px', marginBottom: '8px', cursor: 'pointer' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{notif.user[0].toUpperCase()}</div>
            <div style={{ flex: 1 }}>
              <div><span style={{ color: 'white', fontWeight: 'bold' }}>{notif.user}</span> <span style={{ color: 'rgba(255,255,255,0.8)' }}>{notif.action}</span></div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', marginTop: '2px' }}>{notif.time}</div>
            </div>
            {notif.type === 'follow' && <button style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(100,150,255,0.3)', border: 'none', color: 'white', cursor: 'pointer', fontSize: '12px' }}>Follow Back</button>}
            {notif.type === 'like' && <Heart size={18} fill="#ff6b6b" color="#ff6b6b" />}
          </div>
        ))}
      </div>
    </div>
  );

  // ============ PROFILE PAGE ============
  const ProfilePage = () => (
    <div style={{ padding: '12px' }}>
      <div style={{ ...transparentStyle, padding: '20px', textAlign: 'center', marginBottom: '12px' }}>
        <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 16px' }}>
          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
            {currentUser.profileImage ? <img src={currentUser.profileImage} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : currentUser.avatar}
          </div>
          <label style={{ position: 'absolute', bottom: 0, right: 0, background: '#7c9cff', borderRadius: '50%', padding: '8px', cursor: 'pointer' }}>
            <Camera size={14} color="white" />
            <input type="file" accept="image/*" onChange={handleProfilePictureUpload} style={{ display: 'none' }} />
          </label>
        </div>
        <h2 style={{ color: 'white', marginBottom: '4px' }}>{currentUser.name}</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>{currentUser.bio}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '16px', padding: '12px', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div><span style={{ color: 'white', fontWeight: 'bold' }}>{currentUser.stories}</span><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', display: 'block' }}>Stories</span></div>
          <div><span style={{ color: 'white', fontWeight: 'bold' }}>{currentUser.followers}</span><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', display: 'block' }}>Followers</span></div>
          <div><span style={{ color: 'white', fontWeight: 'bold' }}>{currentUser.following}</span><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', display: 'block' }}>Following</span></div>
        </div>
        <button onClick={handleEditProfile} style={{ marginTop: '16px', padding: '10px 24px', borderRadius: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', color: 'white', cursor: 'pointer' }}>Edit Profile</button>
      </div>
      <div style={{ ...transparentStyle, padding: '16px' }}>
        <h3 style={{ color: 'white', marginBottom: '12px' }}>My Stories</h3>
        {posts.filter(p => p.userId === 1).slice(0, 2).map(post => (
          <div key={post.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '8px', backgroundImage: `url(${post.image})`, backgroundSize: 'cover' }} />
            <div><div style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.caption.split('\n')[0].substring(0, 30)}...</div><div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>{post.likes} likes • {post.comments.length} comments</div></div>
          </div>
        ))}
      </div>
    </div>
  );

  // ============ NAVIGATION ============
  const MobileNav = () => (
    <div style={{ 
      position: 'fixed', 
      bottom: 0, 
      left: 0, 
      right: 0, 
      background: 'rgba(0, 0, 0, 0.2)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '20px',
      display: 'flex', 
      justifyContent: 'space-around', 
      padding: '10px 16px', 
      margin: '0 12px 12px 12px', 
      zIndex: 20 
    }}>
      <button onClick={() => { setActivePage('home'); setSelectedChat(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <Home size={24} color={activePage === 'home' ? '#a0c0ff' : 'white'} />
      </button>
      <button onClick={() => { setActivePage('search'); setSelectedChat(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <Search size={24} color={activePage === 'search' ? '#a0c0ff' : 'white'} />
      </button>
      <button onClick={() => setShowCreatePost(true)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <PlusSquare size={24} color="white" />
      </button>
      <button onClick={() => { setActivePage('messages'); }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <MessageCircle size={24} color={activePage === 'messages' ? '#a0c0ff' : 'white'} />
      </button>
      <button onClick={() => { setActivePage('profile'); setSelectedChat(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <User size={24} color={activePage === 'profile' ? '#a0c0ff' : 'white'} />
      </button>
    </div>
  );

  const DesktopSidebar = () => (
    <div style={{ 
      width: '260px', 
      position: 'sticky', 
      top: 12, 
      height: 'calc(100vh - 24px)', 
      background: 'rgba(0, 0, 0, 0.2)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '20px',
      padding: '16px', 
      overflowY: 'auto' 
    }}>
      <h1 style={{ 
        fontSize: '24px', 
        fontWeight: 'bold', 
        background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff)', 
        WebkitBackgroundClip: 'text', 
        backgroundClip: 'text', 
        color: 'transparent', 
        marginBottom: '24px' 
      }}>Inkoria</h1>
      
      {[
        { icon: Home, label: 'Home', page: 'home' },
        { icon: Search, label: 'Search', page: 'search' },
        { icon: PlusSquare, label: 'Create', page: 'create', action: () => setShowCreatePost(true) },
        { icon: MessageCircle, label: 'Messages', page: 'messages', badge: '2' },
        { icon: Heart, label: 'Notifications', page: 'notifications', badge: notifications.filter(n => !n.read).length.toString() },
        { icon: User, label: 'Profile', page: 'profile' },
        { icon: Save, label: 'Drafts', page: 'drafts', action: () => setShowDrafts(true) },
      ].map((item, i) => (
        <button 
          key={i} 
          onClick={() => { if (item.action) item.action(); else { setActivePage(item.page); setSelectedChat(''); } }} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            padding: '10px', 
            borderRadius: '12px', 
            background: activePage === item.page ? 'rgba(100,150,255,0.2)' : 'transparent', 
            border: 'none', 
            color: activePage === item.page ? 'white' : 'rgba(255,255,255,0.7)', 
            cursor: 'pointer', 
            width: '100%', 
            marginBottom: '4px' 
          }}
        >
          <item.icon size={20} />
          <span>{item.label}</span>
          {item.badge && <span style={{ marginLeft: 'auto', background: '#ff6b6b', padding: '2px 6px', borderRadius: '12px', fontSize: '10px' }}>{item.badge}</span>}
        </button>
      ))}
      
      <div style={{ marginTop: '24px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
        <button 
          onClick={() => setShowNotifications(true)} 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px',
            borderRadius: '12px',
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            width: '100%',
            position: 'relative',
            marginBottom: '8px'
          }}
        >
          <Bell size={20} />
          <span>Notifications</span>
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              right: '10px',
              background: '#ff6b6b',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px'
            }}>
              {unreadCount}
            </span>
          )}
        </button>
        
        <button 
          onClick={() => setShowSoundSettings(true)} 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px',
            borderRadius: '12px',
            background: 'transparent',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            width: '100%',
            marginBottom: '8px'
          }}
        >
          <Volume2 size={20} />
          <span>Notification Sounds</span>
        </button>
        
        <button 
          onClick={() => setShowSettings(true)} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            padding: '10px', 
            width: '100%', 
            background: 'transparent', 
            border: 'none', 
            color: 'white', 
            cursor: 'pointer',
            marginBottom: '8px'
          }}
        >
          <Settings size={20} /> 
          <span>Settings</span>
        </button>
        
        <button 
          onClick={() => alert('Logged out!')} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            padding: '10px', 
            width: '100%', 
            background: 'transparent', 
            border: 'none', 
            color: 'white', 
            cursor: 'pointer', 
            marginTop: '8px' 
          }}
        >
          <LogOut size={20} /> 
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );

  const DesktopMessages = () => (
    <div style={{ 
      width: '320px', 
      position: 'sticky', 
      top: 12, 
      height: 'calc(100vh - 24px)', 
      background: 'rgba(0, 0, 0, 0.2)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      borderRadius: '20px',
      display: 'flex', 
      flexDirection: 'column', 
      overflow: 'hidden' 
    }}>
      <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <h3 style={{ color: 'white', marginBottom: '12px' }}>Messages</h3>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
          <input 
            type="text" 
            placeholder="Search conversations..." 
            style={{ 
              width: '100%', 
              background: 'rgba(255,255,255,0.1)', 
              border: 'none', 
              borderRadius: '24px', 
              padding: '8px 12px 8px 36px', 
              color: 'white', 
              outline: 'none' 
            }} 
          />
        </div>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
        {conversations.map((conv) => (
          <div 
            key={conv.id} 
            onClick={() => { setSelectedChat(conv.name); setActivePage('messages'); }} 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              padding: '10px', 
              borderRadius: '12px', 
              cursor: 'pointer', 
              background: selectedChat === conv.name ? 'rgba(100,150,255,0.2)' : 'transparent', 
              marginBottom: '8px' 
            }}
          >
            <div style={{ position: 'relative' }}>
              <div style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: 'white' 
              }}>{conv.avatar}</div>
              {conv.online && <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '10px', height: '10px', borderRadius: '50%', background: '#4ade80', border: '2px solid #000' }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div>
                <span style={{ color: 'white', fontWeight: conv.unread ? 'bold' : 'normal', fontSize: '13px' }}>{conv.name}</span>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px', float: 'right' }}>{conv.time}</span>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px' }}>{conv.message}</span>
            </div>
            {conv.unread && <div style={{ width: '8px', height: '8px', background: '#7c9cff', borderRadius: '50%' }} />}
          </div>
        ))}
      </div>
      
      {selectedChat && activePage === 'messages' && (
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ 
                width: '36px', 
                height: '36px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: 'white' 
              }}>{selectedChat[0]}</div>
              <div>
                <div style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{selectedChat}</div>
                <div style={{ color: '#4ade80', fontSize: '9px' }}>Online</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => sendFile(selectedChat, 'audio')}><Mic size={14} color="white" /></button>
              <button onClick={() => sendFile(selectedChat, 'video')}><Video size={14} color="white" /></button>
              <button onClick={() => sendFile(selectedChat, 'file')}><Paperclip size={14} color="white" /></button>
              <button onClick={() => startCall('Audio')}><Phone size={14} color="white" /></button>
              <button onClick={() => startCall('Video')}><VideoIcon size={14} color="white" /></button>
            </div>
          </div>
          
          <div style={{ maxHeight: '120px', overflowY: 'auto', marginBottom: '10px' }}>
            {(messages[selectedChat] || []).slice(-3).map((msg) => (
              <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isOwn ? 'flex-end' : 'flex-start', marginBottom: '6px' }}>
                <div style={{ 
                  maxWidth: '85%', 
                  background: msg.isOwn ? 'rgba(100,150,255,0.3)' : 'rgba(255,255,255,0.1)', 
                  padding: '6px 10px', 
                  borderRadius: '12px', 
                  fontSize: '12px', 
                  color: 'white' 
                }}>{msg.text}</div>
              </div>
            ))}
          </div>
          <MessageInput onSendMessage={handleSendMessage} />
        </div>
      )}
    </div>
  );
  const renderPage = () => {
    switch(activePage) {
      case 'home': return <HomePage />;
      case 'search': return <SearchPage />;
      case 'messages': return <MessagesPage />;
      case 'notifications': return <NotificationsPage />;
      case 'profile': return <ProfilePage />;
      default: return <HomePage />;
    }
  };
     return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', zIndex: 0 }} />
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 0, 0, 0.25)', zIndex: 1 }} />
      
      {showSettings && <SettingsModal />}
      {showOnboarding && <OnboardingTour onComplete={() => setShowOnboarding(false)} />}
      {showCreatePost && <CreatePostModal />}
      {showStoryViewer && <StoryViewer />}
      {showStoryViewers && <StoryViewersModal />}
      {showSafetyModal && <SafetyModal />}
      {showGroupChat && <GroupChat groupId={showGroupChat} onClose={() => setShowGroupChat(null)} />}
      {editingPost && <EditPostModal />}
      {showSoundSettings && <SoundSettings onClose={() => setShowSoundSettings(false)} />}
      {showThoughtStream && <ThoughtStream onClose={() => setShowThoughtStream(false)} />}
      {showNotifications && (
        <NotificationModal
          notifications={notifications}
          unreadCount={unreadCount}
          onClose={() => setShowNotifications(false)}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
        />
      )}
      {showDrafts && <Drafts onClose={() => setShowDrafts(false)} />}
      {toast && (
        <div style={{
          position: 'fixed',
          top: '70px',
          right: '20px',
          background: 'linear-gradient(135deg, #1a472a, #0a2a1a)',
          color: 'white',
          padding: '12px 20px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          zIndex: 3000,
          animation: 'slideIn 0.3s ease'
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>🔔 {toast.title}</div>
          <div style={{ fontSize: '12px' }}>{toast.message}</div>
        </div>
      )}
      
      {/* Loading overlay */}
      {loading && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '3px solid rgba(255,255,255,0.3)',
            borderTop: '3px solid #7c9cff',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite'
          }} />
        </div>
      )}
      
      {/* Floating Action Button - Thought Drop */}
      <button
        onClick={() => setShowThoughtStream(true)}
        style={{
          position: 'fixed',
          bottom: isMobile ? '80px' : '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          zIndex: 100,
          transition: 'all 0.3s ease',
          animation: 'float 2s ease-in-out infinite'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        <Sparkles size={28} color="white" />
      </button>

      <div style={{ position: 'relative', zIndex: 10 }}>
        {isMobile ? (
          <>
            {renderPage()}
            <MobileNav />
          </>
        ) : (
          <div style={{ display: 'flex', gap: '12px', padding: '12px' }}>
            <DesktopSidebar />
            <div style={{ flex: 1, maxWidth: '600px', margin: '0 auto' }}>{renderPage()}</div>
            <DesktopMessages />
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
};

export default ForestLayout;