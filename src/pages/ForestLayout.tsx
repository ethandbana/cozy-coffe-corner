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
  // State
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
    }
  ]);

  const [messages, setMessages] = useState([
    { id: 1, sender: 'Sarah Meyer', text: 'Hey are you writing tonight?', time: '2:30 PM', isOwn: false },
    { id: 2, sender: 'You', text: 'Yes! Working on the new chapter', time: '2:31 PM', isOwn: true },
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [selectedChat, setSelectedChat] = useState('Sarah Meyer');
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState('https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format');
  const [themeStyle, setThemeStyle] = useState('glass');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [mobileView, setMobileView] = useState('feed'); // feed, chat, settings

  // Check screen size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const users = [
    { id: 1, name: 'LovableWriter', avatar: '🌙', online: true, lastSeen: 'now' },
    { id: 2, name: 'jav.e', avatar: 'J', online: true, lastSeen: 'now' },
    { id: 3, name: 'sarah.w', avatar: 'S', online: true, lastSeen: 'now' },
    { id: 4, name: 'mike_95', avatar: 'M', online: false, lastSeen: '2h ago' },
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

  const themes = {
    glass: { name: 'Glass', icon: '✨', overlay: 'rgba(0, 0, 0, 0.6)', cardBg: 'rgba(20, 30, 45, 0.3)', blur: '20px', border: '1px solid rgba(255,255,255,0.2)' },
    dark: { name: 'Dark', icon: '🌙', overlay: 'rgba(0, 0, 0, 0.85)', cardBg: 'rgba(10, 10, 20, 0.5)', blur: '12px', border: '1px solid rgba(255,255,255,0.1)' },
    forest: { name: 'Forest', icon: '🌲', overlay: 'rgba(20, 50, 20, 0.7)', cardBg: 'rgba(30, 60, 30, 0.4)', blur: '16px', border: '1px solid rgba(100,200,100,0.3)' },
    midnight: { name: 'Midnight', icon: '🌌', overlay: 'rgba(10, 10, 50, 0.8)', cardBg: 'rgba(20, 20, 80, 0.4)', blur: '20px', border: '1px solid rgba(150,100,255,0.4)' },
    sunset: { name: 'Sunset', icon: '🌅', overlay: 'rgba(80, 30, 50, 0.7)', cardBg: 'rgba(100, 50, 70, 0.4)', blur: '16px', border: '1px solid rgba(255,150,100,0.4)' },
  };

  const currentTheme = themes[themeStyle as keyof typeof themes] || themes.glass;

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
    alert(`📞 ${type} call with ${selectedChat}...`);
  };

  // Mobile Feed View
  const MobileFeed = () => (
    <div style={{ paddingBottom: '70px' }}>
      {/* Stories */}
      <div style={{
        background: 'transparent',
        padding: '12px',
        overflowX: 'auto',
        display: 'flex',
        gap: '12px',
        borderBottom: currentTheme.border
      }}>
        {stories.map((story, index) => (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: story.isAdd ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'linear-gradient(135deg, #ff6b6b, #feca57)',
              padding: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px'
              }}>{story.isAdd ? '➕' : story.avatar}</div>
            </div>
            <span style={{ fontSize: '10px', color: 'white' }}>{story.username}</span>
          </div>
        ))}
      </div>
      
      {/* Create Post */}
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(12px)',
        margin: '12px',
        padding: '12px',
        borderRadius: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        border: currentTheme.border
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>🌙</div>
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
            outline: 'none'
          }}
        />
        <PlusSquare size={22} style={{ color: 'rgba(255,255,255,0.6)' }} />
      </div>
      
      {/* Posts */}
      {posts.map((post) => (
        <div key={post.id} style={{
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(12px)',
          marginBottom: '12px',
          borderRadius: '12px',
          overflow: 'hidden',
          border: currentTheme.border
        }}>
          <div style={{ padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>{post.userAvatar}</div>
              <div>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.username}</span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}>•</span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}>{post.timeAgo}</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px' }}>{post.location}</div>
              </div>
            </div>
            <MoreHorizontal size={18} style={{ color: 'white' }} />
          </div>
          
          <div style={{
            width: '100%',
            aspectRatio: '1 / 1',
            backgroundImage: `url(${post.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} />
          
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
          
          <div style={{ padding: '0 12px' }}>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.likes.toLocaleString()} likes</span>
          </div>
          
          <div style={{ padding: '6px 12px' }}>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{post.username}</span>
            <span style={{ color: 'white', fontSize: '13px', marginLeft: '6px' }}>{post.caption.split('\n')[0]}</span>
            <div style={{ color: '#7c9cff', fontSize: '11px', marginTop: '4px' }}>{post.hashtags}</div>
          </div>
          
          <div style={{ padding: '0 12px 10px 12px' }}>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>View all {post.comments} comments</span>
          </div>
          
          <div style={{ padding: '10px 12px', borderTop: currentTheme.border, display: 'flex', gap: '10px' }}>
            <span style={{ fontSize: '18px' }}>😊</span>
            <input type="text" placeholder="Add a comment..." style={{
              flex: 1,
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '20px',
              padding: '8px 12px',
              color: 'white',
              fontSize: '13px',
              outline: 'none'
            }} />
            <button style={{ background: 'none', border: 'none', color: '#7c9cff' }}>Post</button>
          </div>
        </div>
      ))}
    </div>
  );

  // Mobile Chat View
  const MobileChat = () => (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: '12px 16px',
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderBottom: currentTheme.border
      }}>
        <button onClick={() => setMobileView('feed')} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>←</button>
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
        <div style={{ flex: 1 }}>
          <div style={{ color: 'white', fontWeight: 'bold' }}>{selectedChat}</div>
          <div style={{ color: '#4ade80', fontSize: '10px' }}>Online</div>
        </div>
        <button onClick={() => startCall('Audio')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Phone size={20} color="white" /></button>
        <button onClick={() => startCall('Video')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Video size={20} color="white" /></button>
      </div>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            display: 'flex',
            justifyContent: msg.isOwn ? 'flex-end' : 'flex-start',
            marginBottom: '12px'
          }}>
            <div style={{
              maxWidth: '75%',
              background: msg.isOwn ? 'rgba(100,150,255,0.4)' : 'rgba(255,255,255,0.15)',
              padding: '10px 14px',
              borderRadius: msg.isOwn ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
              fontSize: '14px',
              color: 'white'
            }}>
              {msg.text}
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>{msg.time}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{
        padding: '12px 16px',
        borderTop: currentTheme.border,
        display: 'flex',
        gap: '10px',
        background: 'rgba(0,0,0,0.5)'
      }}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Type a message..."
          style={{
            flex: 1,
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '24px',
            padding: '12px 16px',
            color: 'white',
            outline: 'none'
          }}
        />
        <button onClick={handleSendMessage} style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          border: 'none',
          borderRadius: '24px',
          padding: '8px 20px',
          cursor: 'pointer'
        }}><Send size={18} color="white" /></button>
      </div>
    </div>
  );

  // Mobile Settings View
  const MobileSettings = () => (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <button onClick={() => setMobileView('feed')} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>←</button>
        <h2 style={{ color: 'white' }}>Settings</h2>
      </div>
      
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '12px' }}>👥 People</h3>
        {users.map(user => (
          <div key={user.id} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '16px',
            marginBottom: '8px'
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
            }}>{user.avatar}</div>
            <div>
              <div style={{ color: 'white', fontWeight: 'bold' }}>{user.name}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>{user.online ? '🟢 Online' : `Last seen ${user.lastSeen}`}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '12px' }}>🎨 Theme</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
          {Object.entries(themes).map(([key, theme]) => (
            <button
              key={key}
              onClick={() => { setThemeStyle(key); setShowThemeMenu(false); }}
              style={{
                padding: '10px',
                background: themeStyle === key ? 'rgba(100,150,255,0.3)' : 'rgba(255,255,255,0.05)',
                border: themeStyle === key ? '1px solid rgba(100,150,255,0.5)' : currentTheme.border,
                borderRadius: '12px',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'center'
              }}
            >
              <span>{theme.icon}</span>
              <span>{theme.name}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <h3 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '12px' }}>🖼️ Background</h3>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: '16px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '16px',
          cursor: 'pointer'
        }}>
          <Upload size={20} />
          <span>Upload Image</span>
          <input type="file" accept="image/*" onChange={handleBackgroundUpload} style={{ display: 'none' }} />
        </label>
      </div>
    </div>
  );

  // DESKTOP VIEW (3 columns)
  const DesktopView = () => (
    <div style={{ display: 'flex', width: '100%' }}>
      {/* Sidebar */}
      <div style={{
        width: '260px',
        position: 'sticky',
        top: 0,
        height: '100vh',
        background: 'rgba(0,0,0,0.4)',
        backdropFilter: `blur(${currentTheme.blur})`,
        borderRight: currentTheme.border,
        padding: '20px 16px',
        overflowY: 'auto'
      }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: '24px' }}>Inkoria</h1>
        
        {[
          { icon: Home, label: 'Home' },
          { icon: Search, label: 'Search' },
          { icon: Compass, label: 'Explore' },
          { icon: MessageCircle, label: 'Messages', badge: '3' },
          { icon: Heart, label: 'Notifications' },
          { icon: User, label: 'Profile' },
        ].map((item, i) => (
          <button key={i} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px',
            borderRadius: '12px',
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.7)',
            cursor: 'pointer',
            width: '100%',
            marginBottom: '4px'
          }}>
            <item.icon size={20} />
            <span>{item.label}</span>
            {item.badge && <span style={{ marginLeft: 'auto', background: '#ff6b6b', padding: '2px 6px', borderRadius: '12px', fontSize: '10px' }}>{item.badge}</span>}
          </button>
        ))}
        
        <div style={{ marginTop: '24px', borderTop: currentTheme.border, paddingTop: '16px' }}>
          <button onClick={() => setShowThemeMenu(!showThemeMenu)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', width: '100%', background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}>
            <Palette size={20} /> <span>Change Theme</span> <span style={{ marginLeft: 'auto' }}>{currentTheme.icon}</span>
          </button>
          {showThemeMenu && (
            <div style={{ marginTop: '8px', padding: '8px', background: 'rgba(0,0,0,0.6)', borderRadius: '12px' }}>
              {Object.entries(themes).map(([key, theme]) => (
                <button key={key} onClick={() => { setThemeStyle(key); setShowThemeMenu(false); }} style={{ display: 'block', width: '100%', padding: '8px', background: themeStyle === key ? 'rgba(100,150,255,0.3)' : 'transparent', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', marginBottom: '4px' }}>
                  {theme.icon} {theme.name}
                </button>
              ))}
            </div>
          )}
          <button onClick={() => setShowSettings(true)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', width: '100%', background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', marginTop: '8px' }}>
            <Settings size={20} /> <span>Settings</span>
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', width: '100%', background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', marginTop: '8px' }}>
            <LogOut size={20} /> <span>Log Out</span>
          </button>
        </div>
      </div>
      
      {/* Feed */}
      <div style={{ flex: 1, maxWidth: '600px', margin: '0 auto', paddingBottom: '20px' }}>
        {MobileFeed()}
      </div>
      
      {/* Chat Sidebar */}
      <div style={{
        width: '300px',
        position: 'sticky',
        top: 0,
        height: '100vh',
        background: 'rgba(0,0,0,0.3)',
        backdropFilter: `blur(${currentTheme.blur})`,
        borderLeft: currentTheme.border,
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ padding: '16px', borderBottom: currentTheme.border }}>
          <h3 style={{ color: 'white', marginBottom: '12px' }}>Messages</h3>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
            <input type="text" placeholder="Search..." style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: currentTheme.border, borderRadius: '24px', padding: '8px 12px 8px 36px', color: 'white', outline: 'none' }} />
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
          {conversations.map((conv) => (
            <div key={conv.id} onClick={() => setSelectedChat(conv.name)} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px',
              borderRadius: '12px',
              cursor: 'pointer',
              background: selectedChat === conv.name ? 'rgba(100,150,255,0.2)' : 'transparent',
              marginBottom: '4px'
            }}>
              <div style={{ position: 'relative' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>{conv.avatar}</div>
                {conv.online && <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '10px', height: '10px', borderRadius: '50%', background: '#4ade80', border: '2px solid #000' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'white', fontWeight: conv.unread ? 'bold' : 'normal', fontSize: '13px' }}>{conv.name}</span>
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>{conv.time}</span>
                </div>
                <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px' }}>{conv.message}</span>
              </div>
              {conv.unread && <div style={{ width: '8px', height: '8px', background: '#7c9cff', borderRadius: '50%' }} />}
            </div>
          ))}
        </div>
        {selectedChat && (
          <div style={{ borderTop: currentTheme.border, padding: '12px', background: 'rgba(0,0,0,0.5)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>{selectedChat[0]}</div>
                <div><div style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{selectedChat}</div><div style={{ color: '#4ade80', fontSize: '9px' }}>Online</div></div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => startCall('Audio')}><Phone size={16} color="white" /></button>
                <button onClick={() => startCall('Video')}><Video size={16} color="white" /></button>
              </div>
            </div>
            <div style={{ maxHeight: '120px', overflowY: 'auto', marginBottom: '10px' }}>
              {messages.slice(-3).map((msg) => (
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
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Background */}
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
        zIndex: 0
      }} />
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: currentTheme.overlay,
        zIndex: 1
      }} />
      
      {/* Settings Modal (Desktop) */}
      {showSettings && !isMobile && (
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
          justifyContent: 'center'
        }} onClick={() => setShowSettings(false)}>
          <div style={{
            background: currentTheme.cardBg,
            backdropFilter: `blur(${currentTheme.blur})`,
            borderRadius: '24px',
            padding: '24px',
            maxWidth: '400px',
            width: '90%',
            border: currentTheme.border
          }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ color: 'white', marginBottom: '20px' }}>Settings</h2>
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '10px' }}>Users</h3>
              {users.map(user => (
                <div key={user.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '6px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{user.avatar}</div>
                  <div><div style={{ color: 'white' }}>{user.name}</div><div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}>{user.online ? 'Online' : `Last seen ${user.lastSeen}`}</div></div>
                </div>
              ))}
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', cursor: 'pointer', justifyContent: 'center' }}>
              <Upload size={18} /> <span>Upload Background</span>
              <input type="file" accept="image/*" onChange={handleBackgroundUpload} style={{ display: 'none' }} />
            </label>
            <button onClick={() => setShowSettings(false)} style={{ width: '100%', marginTop: '16px', padding: '10px', borderRadius: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none', color: 'white', cursor: 'pointer' }}>Close</button>
          </div>
        </div>
      )}
      
      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        {isMobile ? (
          // MOBILE VIEW
          mobileView === 'feed' ? (
            <>
              <MobileFeed />
              {/* Bottom Navigation */}
              <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'rgba(0,0,0,0.9)',
                backdropFilter: 'blur(20px)',
                display: 'flex',
                justifyContent: 'space-around',
                padding: '10px 16px',
                borderTop: currentTheme.border,
                zIndex: 20
              }}>
                <button onClick={() => setMobileView('feed')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Home size={24} color={mobileView === 'feed' ? '#7c9cff' : 'white'} /></button>
                <button onClick={() => setMobileView('chat')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><MessageCircle size={24} color={mobileView === 'chat' ? '#7c9cff' : 'white'} /></button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><PlusSquare size={24} color="white" /></button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}><Heart size={24} color="white" /></button>
                <button onClick={() => setMobileView('settings')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><User size={24} color={mobileView === 'settings' ? '#7c9cff' : 'white'} /></button>
              </div>
            </>
          ) : mobileView === 'chat' ? (
            <MobileChat />
          ) : (
            <MobileSettings />
          )
        ) : (
          // DESKTOP VIEW
          <DesktopView />
        )}
      </div>
    </div>
  );
};

export default ForestLayout;