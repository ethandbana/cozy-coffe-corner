import React, { useState, useEffect } from 'react';
import { 
  Home, Search, Compass, Heart, User, PlusSquare, 
  MessageCircle, Send, MoreHorizontal, Bookmark, 
  Phone, Video, Settings, LogOut, Palette, X,
  ArrowLeft, Check, Globe, Lock, Upload,
  Bell, HelpCircle, Camera, Image
} from 'lucide-react';

const ForestLayout: React.FC = () => {
  // ============ STATE ============
  const [posts, setPosts] = useState([
    {
      id: 1,
      username: 'jav.e',
      userAvatar: 'J',
      location: 'San Francisco, CA',
      timeAgo: '3 hours ago',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format',
      caption: 'Sunset hike at Battery Hill\nViews like this never get old!',
      hashtags: '#SanFrancisco #Hiking #GoldenHour',
      likes: 24500,
      comments: 342,
      liked: false,
      saved: false
    },
    {
      id: 2,
      username: 'travelwithlena',
      userAvatar: 'L',
      location: 'Redwood Forest',
      timeAgo: '5 hours ago',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format',
      caption: 'Walking through ancient trees 🌲✨',
      hashtags: '#Redwoods #Nature #Magic',
      likes: 12800,
      comments: 89,
      liked: false,
      saved: false
    },
    {
      id: 3,
      username: 'sarah.w',
      userAvatar: 'S',
      location: 'Mountain Peak',
      timeAgo: '1 day ago',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format',
      caption: 'Found the perfect spot to watch the sunrise 🌄',
      hashtags: '#Sunrise #Adventure #NatureLover',
      likes: 8900,
      comments: 156,
      liked: false,
      saved: false
    }
  ]);

  const [messages, setMessages] = useState<{[key: string]: Array<{id: number, text: string, time: string, isOwn: boolean}>}>({
    'Sarah Meyer': [
      { id: 1, text: 'Hey are you writing tonight?', time: '2:30 PM', isOwn: false },
      { id: 2, text: 'Yes! Working on the new chapter', time: '2:31 PM', isOwn: true },
      { id: 3, text: 'Can\'t wait to read it!', time: '2:32 PM', isOwn: false },
    ],
    'ElaraWrites': [
      { id: 1, text: 'I loved your new story!', time: '3:00 PM', isOwn: false },
      { id: 2, text: 'Thank you so much!', time: '3:05 PM', isOwn: true },
    ],
    'AlexKnight': [
      { id: 1, text: 'That was an amazing twist!', time: '5:00 PM', isOwn: false },
    ]
  });
  
  const [newMessage, setNewMessage] = useState('');
  const [selectedChat, setSelectedChat] = useState('Sarah Meyer');
  const [activePage, setActivePage] = useState('home');
  const [showSettings, setShowSettings] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState('https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [searchQuery, setSearchQuery] = useState('');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const users = [
    { id: 1, name: 'LovableWriter', avatar: '🌙', online: true, lastSeen: 'now', bio: 'Storyteller | Dreamer | Magic Weaver' },
    { id: 2, name: 'jav.e', avatar: 'J', online: true, lastSeen: 'now', bio: 'Adventure seeker 🌲✨' },
    { id: 3, name: 'sarah.w', avatar: 'S', online: true, lastSeen: 'now', bio: 'Photographer | Nature lover 📸' },
    { id: 4, name: 'mike_95', avatar: 'M', online: false, lastSeen: '2h ago', bio: 'Writer | Explorer' },
    { id: 5, name: 'travelwithlena', avatar: 'L', online: true, lastSeen: 'now', bio: 'Travel blogger 🌍' },
  ];

  const conversations = [
    { id: 1, name: 'Sarah Meyer', message: 'Hey are you writing tonight?', time: '2m', unread: true, avatar: 'S', online: true },
    { id: 2, name: 'ElaraWrites', message: 'I loved your new story!', time: '3h', unread: true, avatar: 'E', online: true },
    { id: 3, name: 'AlexKnight', message: 'That was an amazing twist!', time: '5h', unread: false, avatar: 'A', online: false },
  ];

  const stories = [
    { username: 'Your Story', avatar: 'Y', isAdd: true },
    { username: 'jav.e', avatar: 'J' },
    { username: 'sarah.w', avatar: 'S' },
    { username: 'mike_95', avatar: 'M' },
    { username: 'travelwithlena', avatar: 'L' },
  ];

  const notifications = [
    { id: 1, user: 'sarah.w', action: 'liked your post', time: '5m ago', read: false, postImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&auto=format' },
    { id: 2, user: 'mike_95', action: 'commented on your story', time: '1h ago', read: false },
    { id: 3, user: 'travelwithlena', action: 'started following you', time: '3h ago', read: true },
    { id: 4, user: 'jav.e', action: 'mentioned you in a comment', time: '1d ago', read: true },
  ];

  const transparentStyle = {
    background: 'rgba(0, 0, 0, 0.2)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    borderRadius: '20px'
  };

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBackgroundImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleSave = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, saved: !post.saved } : post
    ));
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages({
        ...messages,
        [selectedChat]: [
          ...(messages[selectedChat] || []),
          {
            id: (messages[selectedChat]?.length || 0) + 1,
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isOwn: true
          }
        ]
      });
      setNewMessage('');
    }
  };

  const startCall = (type: string) => {
    alert(`📞 ${type} call with ${selectedChat}...`);
  };

  const handleAddComment = (postId: number) => {
    if (commentText.trim()) {
      setPosts(posts.map(post => 
        post.id === postId 
          ? { ...post, comments: post.comments + 1 }
          : post
      ));
      setCommentText('');
    }
  };

  const searchResults = {
    users: users.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase())),
    posts: posts.filter(p => p.caption.toLowerCase().includes(searchQuery.toLowerCase()) || p.hashtags.toLowerCase().includes(searchQuery.toLowerCase()))
  };

  // ============ SETTINGS MODAL ============
  const SettingsModal = () => {
    const [settingsTab, setSettingsTab] = useState('account');
    const [themePreview, setThemePreview] = useState('glass');
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const [privateAccount, setPrivateAccount] = useState(false);
    const [language, setLanguage] = useState('English');
    const [fontSize, setFontSize] = useState('Medium');
    
    const themesList = {
      glass: { name: 'Glass', icon: '✨', bg: 'rgba(0,0,0,0.2)' },
      dark: { name: 'Dark', icon: '🌙', bg: 'rgba(0,0,0,0.6)' },
      forest: { name: 'Forest', icon: '🌲', bg: 'rgba(20,50,20,0.3)' },
      midnight: { name: 'Midnight', icon: '🌌', bg: 'rgba(10,10,40,0.4)' },
      sunset: { name: 'Sunset', icon: '🌅', bg: 'rgba(80,30,50,0.3)' },
      ocean: { name: 'Ocean', icon: '🌊', bg: 'rgba(0,40,60,0.3)' },
    };
    
    return (
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowSettings(false)}>
        <div style={{ width: '90%', maxWidth: '800px', maxHeight: '85vh', overflow: 'hidden', background: 'rgba(0, 0, 0, 0.3)', backdropFilter: 'blur(20px)', borderRadius: '32px', border: '1px solid rgba(255,255,255,0.2)' }} onClick={(e) => e.stopPropagation()}>
          
          {/* Header */}
          <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ color: 'white', fontSize: '24px', margin: 0 }}>Settings</h2>
            <button onClick={() => setShowSettings(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={24} color="white" /></button>
          </div>
          
          <div style={{ display: 'flex', height: 'calc(85vh - 70px)', overflow: 'hidden' }}>
            {/* Sidebar */}
            <div style={{ width: '200px', borderRight: '1px solid rgba(255,255,255,0.1)', padding: '16px 8px', overflowY: 'auto' }}>
              {[
                { icon: User, label: 'Account', tab: 'account' },
                { icon: Bell, label: 'Notifications', tab: 'notifications' },
                { icon: Palette, label: 'Theme', tab: 'theme' },
                { icon: Globe, label: 'Privacy', tab: 'privacy' },
                { icon: Settings, label: 'Preferences', tab: 'preferences' },
                { icon: HelpCircle, label: 'Help & Support', tab: 'help' },
                { icon: LogOut, label: 'Log Out', tab: 'logout' },
              ].map(item => (
                <button key={item.tab} onClick={() => setSettingsTab(item.tab)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '12px', width: '100%', background: settingsTab === item.tab ? 'rgba(100,150,255,0.2)' : 'transparent', border: 'none', color: settingsTab === item.tab ? 'white' : 'rgba(255,255,255,0.7)', cursor: 'pointer', marginBottom: '4px' }}>
                  <item.icon size={18} />
                  <span style={{ fontSize: '14px' }}>{item.label}</span>
                </button>
              ))}
            </div>
            
            {/* Content */}
            <div style={{ flex: 1, padding: '20px 24px', overflowY: 'auto' }}>
              {settingsTab === 'account' && (
                <div>
                  <h3 style={{ color: 'white', marginBottom: '20px' }}>Account Information</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>🌙</div>
                    <div>
                      <h4 style={{ color: 'white', marginBottom: '4px' }}>LovableWriter</h4>
                      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', marginBottom: '8px' }}>lovablewriter@email.com</p>
                      <button style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(100,150,255,0.3)', border: 'none', color: 'white', cursor: 'pointer', fontSize: '12px' }}>Change Photo</button>
                    </div>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>Name</label>
                    <input type="text" defaultValue="LovableWriter" style={{ width: '100%', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', outline: 'none' }} />
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>Username</label>
                    <input type="text" defaultValue="@lovablewriter" style={{ width: '100%', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', outline: 'none' }} />
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>Bio</label>
                    <textarea rows={3} defaultValue="Storyteller | Dreamer | Magic Weaver ✨" style={{ width: '100%', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', outline: 'none', resize: 'none' }} />
                  </div>
                  <button style={{ padding: '12px 24px', borderRadius: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', color: 'white', cursor: 'pointer', width: '100%' }}>Save Changes</button>
                </div>
              )}
              
              {settingsTab === 'notifications' && (
                <div>
                  <h3 style={{ color: 'white', marginBottom: '20px' }}>Notification Preferences</h3>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', marginBottom: '12px' }}>
                    <div><div style={{ color: 'white', fontWeight: '500', marginBottom: '4px' }}>Push Notifications</div><div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Receive notifications on your device</div></div>
                    <button onClick={() => setNotificationsEnabled(!notificationsEnabled)} style={{ width: '44px', height: '24px', borderRadius: '24px', background: notificationsEnabled ? '#7c9cff' : 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', position: 'relative' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'white', position: 'absolute', top: '2px', left: notificationsEnabled ? '22px' : '2px', transition: 'left 0.2s' }} />
                    </button>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}><span style={{ color: 'white' }}>Likes</span><button style={{ width: '36px', height: '20px', borderRadius: '20px', background: '#7c9cff', border: 'none', cursor: 'pointer' }}><div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'white', margin: '2px 18px' }} /></button></div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}><span style={{ color: 'white' }}>Comments</span><button style={{ width: '36px', height: '20px', borderRadius: '20px', background: '#7c9cff', border: 'none', cursor: 'pointer' }}><div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'white', margin: '2px 18px' }} /></button></div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span style={{ color: 'white' }}>New Followers</span><button style={{ width: '36px', height: '20px', borderRadius: '20px', background: '#7c9cff', border: 'none', cursor: 'pointer' }}><div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'white', margin: '2px 18px' }} /></button></div>
                  </div>
                </div>
              )}
              
              {settingsTab === 'theme' && (
                <div>
                  <h3 style={{ color: 'white', marginBottom: '20px' }}>Appearance</h3>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', display: 'block', marginBottom: '12px' }}>Theme Style</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                      {Object.entries(themesList).map(([key, theme]) => (
                        <button key={key} onClick={() => setThemePreview(key)} style={{ padding: '12px', borderRadius: '16px', background: themePreview === key ? 'rgba(100,150,255,0.3)' : 'rgba(255,255,255,0.05)', border: themePreview === key ? '2px solid #7c9cff' : '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{ fontSize: '24px' }}>{theme.icon}</span><span style={{ color: 'white' }}>{theme.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', display: 'block', marginBottom: '12px' }}>Custom Background</label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', cursor: 'pointer', justifyContent: 'center' }}>
                      <Upload size={20} /><span>Upload Image</span><input type="file" accept="image/*" onChange={handleBackgroundUpload} style={{ display: 'none' }} />
                    </label>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                    <div><div style={{ color: 'white', marginBottom: '4px' }}>Dark Mode</div><div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Use dark theme across the app</div></div>
                    <button onClick={() => setDarkMode(!darkMode)} style={{ width: '44px', height: '24px', borderRadius: '24px', background: darkMode ? '#7c9cff' : 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', position: 'relative' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'white', position: 'absolute', top: '2px', left: darkMode ? '22px' : '2px', transition: 'left 0.2s' }} />
                    </button>
                  </div>
                </div>
              )}
              
              {settingsTab === 'privacy' && (
                <div>
                  <h3 style={{ color: 'white', marginBottom: '20px' }}>Privacy & Security</h3>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', marginBottom: '12px' }}>
                    <div><div style={{ color: 'white', marginBottom: '4px' }}>Private Account</div><div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Only people you approve can see your posts</div></div>
                    <button onClick={() => setPrivateAccount(!privateAccount)} style={{ width: '44px', height: '24px', borderRadius: '24px', background: privateAccount ? '#7c9cff' : 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', position: 'relative' }}>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'white', position: 'absolute', top: '2px', left: privateAccount ? '22px' : '2px', transition: 'left 0.2s' }} />
                    </button>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}><Lock size={20} color="white" /><span style={{ color: 'white' }}>Change Password</span></div>
                    <button style={{ padding: '10px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer', width: '100%' }}>Update Password</button>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}><Globe size={20} color="white" /><span style={{ color: 'white' }}>Data & History</span></div>
                    <button style={{ padding: '10px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#ff6b6b', cursor: 'pointer', width: '100%' }}>Clear Search History</button>
                  </div>
                </div>
              )}
              
              {settingsTab === 'preferences' && (
                <div>
                  <h3 style={{ color: 'white', marginBottom: '20px' }}>Preferences</h3>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>Language</label>
                    <select value={language} onChange={(e) => setLanguage(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', outline: 'none' }}>
                      <option>English</option><option>Spanish</option><option>French</option><option>German</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', display: 'block', marginBottom: '8px' }}>Font Size</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['Small', 'Medium', 'Large'].map(size => (
                        <button key={size} onClick={() => setFontSize(size)} style={{ padding: '8px 16px', borderRadius: '20px', background: fontSize === size ? '#7c9cff' : 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer' }}>{size}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {settingsTab === 'help' && (
                <div>
                  <h3 style={{ color: 'white', marginBottom: '20px' }}>Help & Support</h3>
                  <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', marginBottom: '12px', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><HelpCircle size={20} color="white" /><span style={{ color: 'white' }}>Help Center</span></div>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', marginBottom: '12px', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><MessageCircle size={20} color="white" /><span style={{ color: 'white' }}>Contact Support</span></div>
                  </div>
                  <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}><Settings size={20} color="white" /><span style={{ color: 'white' }}>About Inkoria</span></div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Version 2.0.0</div>
                  </div>
                </div>
              )}
              
              {settingsTab === 'logout' && (
                <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                  <LogOut size={48} color="white" style={{ marginBottom: '20px' }} />
                  <h3 style={{ color: 'white', marginBottom: '12px' }}>Log Out?</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '24px' }}>Are you sure you want to log out of your account?</p>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => setShowSettings(false)} style={{ flex: 1, padding: '12px', borderRadius: '24px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer' }}>Cancel</button>
                    <button style={{ flex: 1, padding: '12px', borderRadius: '24px', background: '#ff6b6b', border: 'none', color: 'white', cursor: 'pointer' }}>Log Out</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

   // ============ HOME PAGE ============
  const HomePage = () => (
    <div style={{ paddingBottom: isMobile ? '70px' : '20px' }}>
      {/* Stories */}
      <div style={{ ...transparentStyle, margin: '12px', padding: '12px', overflowX: 'auto', display: 'flex', gap: '12px' }}>
        {stories.map((story, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '50%',
              background: story.isAdd ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'linear-gradient(135deg, #ff6b6b, #feca57)',
              padding: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' }}>
                {story.isAdd ? '➕' : story.avatar}
              </div>
            </div>
            <span style={{ fontSize: '10px', color: 'white', textShadow: '0 0 5px rgba(0,0,0,0.5)' }}>{story.username}</span>
          </div>
        ))}
      </div>
      
      {/* Create Post */}
      <div style={{ ...transparentStyle, margin: '12px', padding: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🌙</div>
        <input type="text" placeholder="What's on your mind?" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '24px', padding: '10px 16px', color: 'white', fontSize: '14px', outline: 'none' }} />
        <PlusSquare size={22} style={{ color: 'rgba(255,255,255,0.7)' }} />
      </div>
      
      {/* Posts */}
      {posts.map((post) => (
        <div key={post.id} style={{ ...transparentStyle, margin: '12px', overflow: 'hidden' }}>
          <div style={{ padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>{post.userAvatar}</div>
              <div>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.username}</span>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px' }}>•</span>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px' }}>{post.timeAgo}</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>{post.location}</div>
              </div>
            </div>
            <MoreHorizontal size={18} style={{ color: 'white' }} />
          </div>
          
          <div style={{ width: '100%', aspectRatio: '1 / 1', backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center', cursor: 'pointer' }} />
          
          <div style={{ padding: '10px 12px', display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <button onClick={() => handleLike(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                {post.liked ? <Heart size={22} fill="#ff6b6b" color="#ff6b6b" /> : <Heart size={22} color="white" />}
              </button>
              <MessageCircle size={22} color="white" />
              <Send size={22} color="white" />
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
          <div style={{ padding: '0 12px 10px 12px' }}><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', cursor: 'pointer' }}>View all {post.comments} comments</span></div>
          
          <div style={{ padding: '10px 12px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '10px' }}>
            <span style={{ fontSize: '18px' }}>😊</span>
            <input type="text" placeholder="Add a comment..." value={commentText} onChange={(e) => setCommentText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddComment(post.id)} style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '20px', padding: '8px 12px', color: 'white', fontSize: '13px', outline: 'none' }} />
            <button onClick={() => handleAddComment(post.id)} style={{ background: 'none', border: 'none', color: '#a0c0ff' }}>Post</button>
          </div>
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
          {searchResults.users.length > 0 && (
            <div style={{ ...transparentStyle, marginBottom: '16px', padding: '16px' }}>
              <h3 style={{ color: 'white', marginBottom: '12px', fontSize: '14px' }}>👥 PEOPLE</h3>
              {searchResults.users.map(user => (
                <div key={user.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>{user.avatar}</div>
                  <div><div style={{ color: 'white', fontWeight: 'bold' }}>{user.name}</div><div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px' }}>{user.bio}</div></div>
                  <button style={{ marginLeft: 'auto', padding: '6px 16px', borderRadius: '20px', background: 'rgba(100,150,255,0.3)', border: 'none', color: 'white', cursor: 'pointer' }}>Follow</button>
                </div>
              ))}
            </div>
          )}
          {searchResults.posts.length > 0 && (
            <div style={{ ...transparentStyle, padding: '16px' }}>
              <h3 style={{ color: 'white', marginBottom: '12px', fontSize: '14px' }}>📝 POSTS</h3>
              {searchResults.posts.map(post => (
                <div key={post.id} style={{ marginBottom: '12px', padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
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
          {searchResults.users.length === 0 && searchResults.posts.length === 0 && (
            <div style={{ ...transparentStyle, padding: '40px', textAlign: 'center' }}><p style={{ color: 'rgba(255,255,255,0.6)' }}>No results found for "{searchQuery}"</p></div>
          )}
        </>
      ) : (
        <div style={{ ...transparentStyle, padding: '20px', textAlign: 'center' }}><p style={{ color: 'rgba(255,255,255,0.6)' }}>Search for people, posts, or hashtags</p></div>
      )}
    </div>
  );

  // ============ MESSAGES PAGE ============
  const MessagesPage = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: isMobile ? 'calc(100vh - 70px)' : 'auto', padding: '12px' }}>
      {!selectedChat || isMobile ? (
        <div style={{ ...transparentStyle, padding: '16px' }}>
          <h3 style={{ color: 'white', marginBottom: '12px' }}>Messages</h3>
          {conversations.map(conv => (
            <div key={conv.id} onClick={() => setSelectedChat(conv.name)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px', cursor: 'pointer' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>{conv.avatar}</div>
                {conv.online && <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '10px', height: '10px', borderRadius: '50%', background: '#4ade80', border: '2px solid #000' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'white', fontWeight: conv.unread ? 'bold' : 'normal' }}>{conv.name}</span><span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}>{conv.time}</span></div>
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{conv.message}</span>
              </div>
              {conv.unread && <div style={{ width: '8px', height: '8px', background: '#7c9cff', borderRadius: '50%' }} />}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ ...transparentStyle, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
          <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isMobile && <ArrowLeft size={20} style={{ cursor: 'pointer', color: 'white' }} onClick={() => setSelectedChat('')} />}
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{selectedChat[0]}</div>
            <div style={{ flex: 1 }}><div style={{ color: 'white', fontWeight: 'bold' }}>{selectedChat}</div><div style={{ color: '#4ade80', fontSize: '11px' }}>Online</div></div>
            <button onClick={() => startCall('Audio')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Phone size={20} color="white" /></button>
            <button onClick={() => startCall('Video')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Video size={20} color="white" /></button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
            {(messages[selectedChat] || []).map((msg) => (
              <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isOwn ? 'flex-end' : 'flex-start', marginBottom: '12px' }}>
                <div style={{ maxWidth: '75%', background: msg.isOwn ? 'rgba(100,150,255,0.4)' : 'rgba(255,255,255,0.15)', padding: '10px 14px', borderRadius: msg.isOwn ? '18px 18px 4px 18px' : '18px 18px 18px 4px', fontSize: '14px', color: 'white' }}>
                  {msg.text}<div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>{msg.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '10px' }}>
            <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Type a message..." style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '24px', padding: '12px 16px', color: 'white', outline: 'none' }} />
            <button onClick={handleSendMessage} style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', borderRadius: '24px', padding: '8px 20px', cursor: 'pointer' }}><Send size={18} color="white" /></button>
          </div>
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
          <div key={notif.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: notif.read ? 'transparent' : 'rgba(100,150,255,0.1)', borderRadius: '12px', marginBottom: '8px' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{notif.user[0].toUpperCase()}</div>
            <div style={{ flex: 1 }}><div><span style={{ color: 'white', fontWeight: 'bold' }}>{notif.user}</span> <span style={{ color: 'rgba(255,255,255,0.8)' }}>{notif.action}</span></div><div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', marginTop: '2px' }}>{notif.time}</div></div>
            {notif.postImage && <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundImage: `url(${notif.postImage})`, backgroundSize: 'cover' }} />}
          </div>
        ))}
      </div>
    </div>
  );

  // ============ PROFILE PAGE ============
  const ProfilePage = () => {
    const currentUser = users[0];
    return (
      <div style={{ padding: '12px' }}>
        <div style={{ ...transparentStyle, padding: '20px', textAlign: 'center', marginBottom: '12px' }}>
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', margin: '0 auto 16px' }}>{currentUser.avatar}</div>
          <h2 style={{ color: 'white', marginBottom: '4px' }}>{currentUser.name}</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>{currentUser.bio}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '16px', padding: '12px', borderTop: '1px solid rgba(255,255,255,0.1)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <div><span style={{ color: 'white', fontWeight: 'bold' }}>47</span><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', display: 'block' }}>Stories</span></div>
            <div><span style={{ color: 'white', fontWeight: 'bold' }}>1.2k</span><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', display: 'block' }}>Followers</span></div>
            <div><span style={{ color: 'white', fontWeight: 'bold' }}>234</span><span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', display: 'block' }}>Following</span></div>
          </div>
          <button style={{ marginTop: '16px', padding: '10px 24px', borderRadius: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', color: 'white', cursor: 'pointer' }}>Edit Profile</button>
        </div>
        <div style={{ ...transparentStyle, padding: '16px' }}>
          <h3 style={{ color: 'white', marginBottom: '12px' }}>My Stories</h3>
          {posts.slice(0, 2).map(post => (
            <div key={post.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '8px' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '8px', backgroundImage: `url(${post.image})`, backgroundSize: 'cover' }} />
              <div style={{ flex: 1 }}><div style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.caption.split('\n')[0].substring(0, 30)}...</div><div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>{post.likes} likes • {post.comments} comments</div></div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ============ MOBILE NAVIGATION ============
  const MobileNav = () => (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, ...transparentStyle, display: 'flex', justifyContent: 'space-around', padding: '10px 16px', margin: '0 12px 12px 12px', zIndex: 20 }}>
      <button onClick={() => { setActivePage('home'); setSelectedChat(''); }}><Home size={24} color={activePage === 'home' ? '#a0c0ff' : 'white'} /></button>
      <button onClick={() => { setActivePage('search'); setSelectedChat(''); }}><Search size={24} color={activePage === 'search' ? '#a0c0ff' : 'white'} /></button>
      <button onClick={() => { setActivePage('messages'); }}><MessageCircle size={24} color={activePage === 'messages' ? '#a0c0ff' : 'white'} /></button>
      <button onClick={() => { setActivePage('notifications'); setSelectedChat(''); }}><Heart size={24} color={activePage === 'notifications' ? '#a0c0ff' : 'white'} /></button>
      <button onClick={() => { setActivePage('profile'); setSelectedChat(''); }}><User size={24} color={activePage === 'profile' ? '#a0c0ff' : 'white'} /></button>
    </div>
  );

  // ============ DESKTOP SIDEBAR ============
  const DesktopSidebar = () => (
    <div style={{ width: '260px', position: 'sticky', top: 12, height: 'calc(100vh - 24px)', ...transparentStyle, padding: '16px', overflowY: 'auto' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: '24px' }}>Inkoria</h1>
      {[
        { icon: Home, label: 'Home', page: 'home' },
        { icon: Search, label: 'Search', page: 'search' },
        { icon: MessageCircle, label: 'Messages', page: 'messages', badge: '2' },
        { icon: Heart, label: 'Notifications', page: 'notifications', badge: '4' },
        { icon: User, label: 'Profile', page: 'profile' },
      ].map((item, i) => (
        <button key={i} onClick={() => { setActivePage(item.page); setSelectedChat(''); }} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '12px', background: activePage === item.page ? 'rgba(100,150,255,0.2)' : 'transparent', border: 'none', color: activePage === item.page ? 'white' : 'rgba(255,255,255,0.7)', cursor: 'pointer', width: '100%', marginBottom: '4px' }}>
          <item.icon size={20} /><span>{item.label}</span>{item.badge && <span style={{ marginLeft: 'auto', background: '#ff6b6b', padding: '2px 6px', borderRadius: '12px', fontSize: '10px' }}>{item.badge}</span>}
        </button>
      ))}
      <div style={{ marginTop: '24px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
        <button onClick={() => setShowSettings(true)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', width: '100%', background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}><Settings size={20} /> <span>Settings</span></button>
        <button style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', width: '100%', background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', marginTop: '8px' }}><LogOut size={20} /> <span>Log Out</span></button>
      </div>
    </div>
  );

  // ============ DESKTOP MESSAGES PANEL ============
  const DesktopMessages = () => (
    <div style={{ width: '320px', position: 'sticky', top: 12, height: 'calc(100vh - 24px)', ...transparentStyle, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <h3 style={{ color: 'white', marginBottom: '12px' }}>Messages</h3>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
          <input type="text" placeholder="Search conversations..." style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '24px', padding: '8px 12px 8px 36px', color: 'white', outline: 'none' }} />
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
        {conversations.map((conv) => (
          <div key={conv.id} onClick={() => { setSelectedChat(conv.name); setActivePage('messages'); }} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', borderRadius: '12px', cursor: 'pointer', background: selectedChat === conv.name ? 'rgba(100,150,255,0.2)' : 'transparent', marginBottom: '8px' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>{conv.avatar}</div>
              {conv.online && <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '10px', height: '10px', borderRadius: '50%', background: '#4ade80', border: '2px solid #000' }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'white', fontWeight: conv.unread ? 'bold' : 'normal', fontSize: '13px' }}>{conv.name}</span><span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}>{conv.time}</span></div>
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
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>{selectedChat[0]}</div>
              <div><div style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{selectedChat}</div><div style={{ color: '#4ade80', fontSize: '9px' }}>Online</div></div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}><button onClick={() => startCall('Audio')}><Phone size={16} color="white" /></button><button onClick={() => startCall('Video')}><Video size={16} color="white" /></button></div>
          </div>
          <div style={{ maxHeight: '120px', overflowY: 'auto', marginBottom: '10px' }}>
            {(messages[selectedChat] || []).slice(-3).map((msg) => (
              <div key={msg.id} style={{ display: 'flex', justifyContent: msg.isOwn ? 'flex-end' : 'flex-start', marginBottom: '6px' }}>
                <div style={{ maxWidth: '85%', background: msg.isOwn ? 'rgba(100,150,255,0.3)' : 'rgba(255,255,255,0.1)', padding: '6px 10px', borderRadius: '12px', fontSize: '12px', color: 'white' }}>{msg.text}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Type..." style={{ flex: 1, background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '20px', padding: '8px 12px', color: 'white', fontSize: '12px', outline: 'none' }} />
            <button onClick={handleSendMessage} style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', borderRadius: '20px', padding: '6px 12px', cursor: 'pointer' }}><Send size={14} color="white" /></button>
          </div>
        </div>
      )}
    </div>
  );

  // ============ PAGE RENDERER ============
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

  // ============ MAIN RETURN ============
  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Background Image */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', zIndex: 0 }} />
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0, 0, 0, 0.25)', zIndex: 1 }} />
      
      {showSettings && <SettingsModal />}
      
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
    </div>
  );
};

export default ForestLayout;