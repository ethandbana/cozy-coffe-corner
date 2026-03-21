import React, { useState, useEffect } from 'react';
import { 
  Home, Search, Compass, Heart, User, PlusSquare, 
  MessageCircle, Send, MoreHorizontal, Bookmark, 
  Phone, Video, Settings, LogOut, Palette,
  Users, TrendingUp, Calendar, Upload, Moon, Sun,
  Camera, Image, Download, Star, Sparkles, Zap,
  Eye, EyeOff, Lock, Globe, Bell, Shield, HelpCircle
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

  const [messages, setMessages] = useState([
    { id: 1, sender: 'Sarah Meyer', text: 'Hey are you writing tonight?', time: '2:30 PM', isOwn: false },
    { id: 2, sender: 'You', text: 'Yes! Working on the new chapter', time: '2:31 PM', isOwn: true },
    { id: 3, sender: 'Sarah Meyer', text: 'Can\'t wait to read it!', time: '2:32 PM', isOwn: false },
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [selectedChat, setSelectedChat] = useState('Sarah Meyer');
  const [activeTab, setActiveTab] = useState('home');
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState('https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format');
  const [themeStyle, setThemeStyle] = useState('glass');
  
  // Users list (preserved)
  const [users] = useState([
    { id: 1, name: 'LovableWriter', avatar: '🌙', online: true, lastSeen: 'now' },
    { id: 2, name: 'jav.e', avatar: 'J', online: true, lastSeen: 'now' },
    { id: 3, name: 'sarah.w', avatar: 'S', online: true, lastSeen: 'now' },
    { id: 4, name: 'mike_95', avatar: 'M', online: false, lastSeen: '2h ago' },
    { id: 5, name: 'travelwithlena', avatar: 'L', online: true, lastSeen: 'now' },
    { id: 6, name: 'DevPatel', avatar: 'D', online: false, lastSeen: '1d ago' },
  ]);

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

  // Theme styles with full app customization
  const themes = {
    glass: {
      name: 'Glassmorphism',
      icon: '✨',
      overlay: 'rgba(0, 0, 0, 0.6)',
      cardBg: 'rgba(20, 30, 45, 0.3)',
      blur: '20px',
      border: '1px solid rgba(255,255,255,0.2)',
      textGlow: '0 0 10px rgba(100,150,255,0.3)'
    },
    dark: {
      name: 'Dark Mode',
      icon: '🌙',
      overlay: 'rgba(0, 0, 0, 0.85)',
      cardBg: 'rgba(10, 10, 20, 0.5)',
      blur: '12px',
      border: '1px solid rgba(255,255,255,0.1)',
      textGlow: 'none'
    },
    forest: {
      name: 'Enchanted Forest',
      icon: '🌲',
      overlay: 'rgba(20, 50, 20, 0.7)',
      cardBg: 'rgba(30, 60, 30, 0.4)',
      blur: '16px',
      border: '1px solid rgba(100, 200, 100, 0.3)',
      textGlow: '0 0 5px rgba(100,255,100,0.3)'
    },
    midnight: {
      name: 'Midnight Galaxy',
      icon: '🌌',
      overlay: 'rgba(10, 10, 50, 0.8)',
      cardBg: 'rgba(20, 20, 80, 0.4)',
      blur: '20px',
      border: '1px solid rgba(150, 100, 255, 0.4)',
      textGlow: '0 0 15px rgba(150,100,255,0.4)'
    },
    sunset: {
      name: 'Sunset Dreams',
      icon: '🌅',
      overlay: 'rgba(80, 30, 50, 0.7)',
      cardBg: 'rgba(100, 50, 70, 0.4)',
      blur: '16px',
      border: '1px solid rgba(255, 150, 100, 0.4)',
      textGlow: '0 0 10px rgba(255,150,100,0.4)'
    },
    ocean: {
      name: 'Deep Ocean',
      icon: '🌊',
      overlay: 'rgba(0, 40, 60, 0.8)',
      cardBg: 'rgba(0, 60, 80, 0.4)',
      blur: '18px',
      border: '1px solid rgba(0, 200, 255, 0.3)',
      textGlow: '0 0 8px rgba(0,200,255,0.3)'
    },
    neon: {
      name: 'Neon Nights',
      icon: '⚡',
      overlay: 'rgba(0, 0, 0, 0.8)',
      cardBg: 'rgba(0, 0, 0, 0.5)',
      blur: '12px',
      border: '1px solid rgba(0, 255, 255, 0.5)',
      textGlow: '0 0 15px rgba(0,255,255,0.5)'
    }
  };

  const currentTheme = themes[themeStyle as keyof typeof themes] || themes.glass;

  // Handle background upload
  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundImage(reader.result as string);
      };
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
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'You',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOwn: true
      }]);
      setNewMessage('');
    }
  };

  const startCall = (type: string) => {
    alert(`📞 ${type} call with ${selectedChat}...\n\n(In a real app, this would connect to your video/audio service)`);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Custom Background Image */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        zIndex: 0,
        transition: 'background-image 0.3s ease'
      }} />
      
      {/* Dynamic Overlay */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: currentTheme.overlay,
        zIndex: 1,
        transition: 'background 0.3s ease'
      }} />
      
      {/* Settings Modal */}
      {showSettings && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(10px)'
        }} onClick={() => setShowSettings(false)}>
          <div style={{
            background: currentTheme.cardBg,
            backdropFilter: `blur(${currentTheme.blur})`,
            borderRadius: '32px',
            padding: '32px',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflowY: 'auto',
            border: currentTheme.border
          }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Settings size={28} /> Settings
            </h2>
            
            {/* Users Section */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '12px', fontSize: '16px' }}>👥 People You Know</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {users.map(user => (
                  <div key={user.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '16px'
                  }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px'
                    }}>{user.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: 'white', fontWeight: 'bold' }}>{user.name}</div>
                      <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>
                        {user.online ? '🟢 Online' : `Last seen ${user.lastSeen}`}
                      </div>
                    </div>
                    <button style={{
                      padding: '6px 16px',
                      borderRadius: '20px',
                      background: 'rgba(100,150,255,0.3)',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer'
                    }}>Message</button>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Background Upload */}
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '12px', fontSize: '16px' }}>🖼️ Custom Background</h3>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                padding: '20px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '16px',
                border: `2px dashed ${currentTheme.border}`,
                cursor: 'pointer'
              }}>
                <Upload size={24} />
                <span>Upload your own background image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBackgroundUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
            
            <button
              onClick={() => setShowSettings(false)}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Close Settings
            </button>
          </div>
        </div>
      )}
      
      {/* Main Layout */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        maxWidth: '1400px',
        margin: '0 auto',
        minHeight: '100vh'
      }}>
        
        {/* LEFT SIDEBAR */}
        <div style={{
          width: '280px',
          position: 'sticky',
          top: 0,
          height: '100vh',
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: `blur(${currentTheme.blur})`,
          borderRight: currentTheme.border,
          padding: '24px 16px',
          overflowY: 'auto'
        }}>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            marginBottom: '24px',
            textShadow: currentTheme.textGlow
          }}>Inkoria</h1>
          
          {[
            { icon: Home, label: 'Home', active: true },
            { icon: Search, label: 'Search' },
            { icon: Compass, label: 'Explore' },
            { icon: MessageCircle, label: 'Messages', badge: '3' },
            { icon: Heart, label: 'Notifications', badge: '12' },
            { icon: User, label: 'Profile' },
          ].map((item, i) => (
            <button
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                borderRadius: '12px',
                background: item.active ? 'rgba(100,150,255,0.2)' : 'transparent',
                border: 'none',
                color: item.active ? 'white' : 'rgba(255,255,255,0.7)',
                cursor: 'pointer',
                width: '100%',
                marginBottom: '4px',
                fontSize: '15px',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (!item.active) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseLeave={(e) => {
                if (!item.active) e.currentTarget.style.background = 'transparent';
              }}
            >
              <item.icon size={22} />
              <span>{item.label}</span>
              {item.badge && (
                <span style={{
                  marginLeft: 'auto',
                  background: '#ff6b6b',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>{item.badge}</span>
              )}
            </button>
          ))}
          
          {/* Theme Switcher - Enhanced */}
          <div style={{ marginTop: '24px', borderTop: currentTheme.border, paddingTop: '16px' }}>
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                borderRadius: '12px',
                background: 'transparent',
                border: 'none',
                color: 'rgba(255,255,255,0.7)',
                cursor: 'pointer',
                width: '100%'
              }}
            >
              <Palette size={22} />
              <span>Change Theme</span>
              <span style={{ marginLeft: 'auto', fontSize: '18px' }}>{currentTheme.icon}</span>
            </button>
            
            {showThemeMenu && (
              <div style={{ 
                marginTop: '8px', 
                padding: '12px', 
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                {Object.entries(themes).map(([key, theme]) => (
                  <button
                    key={key}
                    onClick={() => {
                      setThemeStyle(key);
                      setShowThemeMenu(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px',
                      background: themeStyle === key ? 'rgba(100,150,255,0.3)' : 'rgba(255,255,255,0.05)',
                      border: themeStyle === key ? '1px solid rgba(100,150,255,0.5)' : 'none',
                      borderRadius: '12px',
                      color: 'white',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    <span>{theme.icon}</span>
                    <span>{theme.name}</span>
                  </button>
                ))}
              </div>
            )}
            
            {/* Settings Button */}
            <button
              onClick={() => setShowSettings(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                borderRadius: '12px',
                background: 'transparent',
                border: 'none',
                color: 'rgba(255,255,255,0.7)',
                cursor: 'pointer',
                width: '100%',
                marginTop: '8px'
              }}
            >
              <Settings size={22} />
              <span>Settings</span>
            </button>
            
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.7)',
              cursor: 'pointer',
              width: '100%',
              marginTop: '8px'
            }}>
              <LogOut size={22} />
              <span>Log Out</span>
            </button>
          </div>
        </div>
        
        {/* MAIN FEED - FULLY TRANSPARENT */}
        <div style={{
          flex: 1,
          maxWidth: '600px',
          margin: '0 auto',
          width: '100%',
          paddingBottom: '80px'
        }}>
          
          {/* Stories - Fully Transparent */}
          <div style={{
            background: 'transparent',
            padding: '16px',
            overflowX: 'auto',
            display: 'flex',
            gap: '16px',
            borderBottom: currentTheme.border
          }}>
            {stories.map((story, index) => (
              <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <div style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  background: story.isAdd ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'linear-gradient(135deg, #ff6b6b, #feca57)',
                  padding: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '26px'
                  }}>{story.isAdd ? '➕' : story.avatar}</div>
                </div>
                <span style={{ fontSize: '12px', color: 'white', textShadow: '0 0 5px rgba(0,0,0,0.5)' }}>{story.username}</span>
              </div>
            ))}
          </div>
          
          {/* Create Post - Fully Transparent */}
          <div style={{
            background: 'transparent',
            backdropFilter: 'blur(8px)',
            margin: '16px',
            padding: '16px',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            border: currentTheme.border
          }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px'
            }}>🌙</div>
            <input
              type="text"
              placeholder="What's on your mind?"
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                borderRadius: '24px',
                padding: '12px 16px',
                color: 'white',
                fontSize: '16px',
                outline: 'none'
              }}
            />
            <PlusSquare size={24} style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.6)' }} />
          </div>
          
          {/* Posts */}
          {posts.map((post) => (
            <div key={post.id} style={{
              background: 'transparent',
              backdropFilter: 'blur(12px)',
              marginBottom: '16px',
              borderRadius: '16px',
              overflow: 'hidden',
              border: currentTheme.border
            }}>
              <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: 'white'
                  }}>{post.userAvatar}</div>
                  <div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ color: 'white', fontWeight: 'bold' }}>{post.username}</span>
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>•</span>
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>{post.timeAgo}</span>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{post.location}</div>
                  </div>
                </div>
                <MoreHorizontal size={20} style={{ color: 'white', cursor: 'pointer' }} />
              </div>
              
              <div style={{
                width: '100%',
                aspectRatio: '1 / 1',
                backgroundImage: `url(${post.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                cursor: 'pointer'
              }} />
              
              <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <button onClick={() => handleLike(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    {post.liked ? <Heart size={26} fill="#ff6b6b" color="#ff6b6b" /> : <Heart size={26} color="white" />}
                  </button>
                  <MessageCircle size={26} color="white" style={{ cursor: 'pointer' }} />
                  <Send size={26} color="white" style={{ cursor: 'pointer' }} />
                </div>
                <button onClick={() => handleSave(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                  {post.saved ? <Bookmark size={26} fill="#feca57" color="#feca57" /> : <Bookmark size={26} color="white" />}
                </button>
              </div>
              
              <div style={{ padding: '0 16px' }}>
                <span style={{ color: 'white', fontWeight: 'bold' }}>{post.likes.toLocaleString()} likes</span>
              </div>
              
              <div style={{ padding: '8px 16px' }}>
                <span style={{ color: 'white', fontWeight: 'bold' }}>{post.username}</span>
                <span style={{ color: 'white', marginLeft: '8px' }}>{post.caption.split('\n')[0]}</span>
                <div style={{ color: '#7c9cff', marginTop: '4px' }}>{post.hashtags}</div>
              </div>
              
              <div style={{ padding: '0 16px 12px 16px' }}>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', cursor: 'pointer' }}>View all {post.comments} comments</span>
              </div>
              
              <div style={{ padding: '12px 16px', borderTop: currentTheme.border, display: 'flex', gap: '12px' }}>
                <span style={{ fontSize: '20px' }}>😊</span>
                <input type="text" placeholder="Add a comment..." style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  borderRadius: '24px',
                  padding: '10px 16px',
                  color: 'white',
                  outline: 'none'
                }} />
                <button style={{ background: 'none', border: 'none', color: '#7c9cff', cursor: 'pointer' }}>Post</button>
              </div>
            </div>
          ))}
        </div>
        
        {/* RIGHT SIDEBAR - CHAT */}
        <div style={{
          width: '320px',
          position: 'sticky',
          top: 0,
          height: '100vh',
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: `blur(${currentTheme.blur})`,
          borderLeft: currentTheme.border,
          display: 'flex',
          flexDirection: 'column'
        }}>
          
          <div style={{ padding: '20px', borderBottom: currentTheme.border }}>
            <h3 style={{ color: 'white', fontSize: '18px', marginBottom: '12px' }}>Messages</h3>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
              <input
                type="text"
                placeholder="Search conversations..."
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.1)',
                  border: currentTheme.border,
                  borderRadius: '24px',
                  padding: '10px 16px 10px 40px',
                  color: 'white',
                  outline: 'none'
                }}
              />
            </div>
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedChat(conv.name)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: '16px',
                  marginBottom: '8px',
                  cursor: 'pointer',
                  background: selectedChat === conv.name ? 'rgba(100,150,255,0.2)' : 'transparent',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ position: 'relative' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '18px'
                  }}>{conv.avatar}</div>
                  {conv.online && (
                    <div style={{
                      position: 'absolute',
                      bottom: '2px',
                      right: '2px',
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: '#4ade80',
                      border: '2px solid #000'
                    }} />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ color: 'white', fontWeight: conv.unread ? 'bold' : 'normal' }}>{conv.name}</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>{conv.time}</span>
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{conv.message}</span>
                </div>
                {conv.unread && <div style={{ width: '8px', height: '8px', background: '#7c9cff', borderRadius: '50%' }} />}
              </div>
            ))}
          </div>
          
          {/* Active Chat */}
          {selectedChat && (
            <div style={{ borderTop: currentTheme.border, padding: '16px', background: 'rgba(0,0,0,0.5)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>{selectedChat[0]}</div>
                  <div>
                    <div style={{ color: 'white', fontWeight: 'bold' }}>{selectedChat}</div>
                    <div style={{ color: '#4ade80', fontSize: '10px' }}>Online</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => startCall('Audio')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Phone size={20} color="white" />
                  </button>
                  <button onClick={() => startCall('Video')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Video size={20} color="white" />
                  </button>
                </div>
              </div>
              
              <div style={{ maxHeight: '150px', overflowY: 'auto', marginBottom: '12px' }}>
                {messages.map((msg) => (
                  <div key={msg.id} style={{
                    display: 'flex',
                    justifyContent: msg.isOwn ? 'flex-end' : 'flex-start',
                    marginBottom: '8px'
                  }}>
                    <div style={{
                      maxWidth: '80%',
                      background: msg.isOwn ? 'rgba(100,150,255,0.3)' : 'rgba(255,255,255,0.1)',
                      padding: '8px 12px',
                      borderRadius: msg.isOwn ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      fontSize: '13px',
                      color: 'white'
                    }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.1)',
                    border: currentTheme.border,
                    borderRadius: '24px',
                    padding: '10px 16px',
                    color: 'white',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={handleSendMessage}
                  style={{
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    border: 'none',
                    borderRadius: '24px',
                    padding: '8px 16px',
                    cursor: 'pointer'
                  }}
                >
                  <Send size={18} color="white" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Mobile Bottom Nav */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'rgba(0,0,0,0.9)',
        backdropFilter: 'blur(20px)',
        display: 'none',
        justifyContent: 'space-around',
        padding: '12px',
        borderTop: currentTheme.border,
        '@media (max-width: 768px)': { display: 'flex' }
      }}>
        <Home size={24} color="white" />
        <Search size={24} color="white" />
        <PlusSquare size={24} color="white" />
        <Heart size={24} color="white" />
        <User size={24} color="white" />
      </div>
    </div>
  );
};

export default ForestLayout;