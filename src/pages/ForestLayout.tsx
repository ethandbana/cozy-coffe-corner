import React, { useState, useEffect } from 'react';
import { 
  Home, Search, Compass, Heart, User, PlusSquare, 
  MessageCircle, Send, MoreHorizontal, Bookmark, 
  Phone, Video, Settings, LogOut, Moon, Sun, Palette,
  Users, TrendingUp, Calendar
} from 'lucide-react';

const ForestLayout: React.FC = () => {
  // State for posts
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

  // State for chat
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Sarah Meyer', text: 'Hey are you writing tonight?', time: '2:30 PM', isOwn: false },
    { id: 2, sender: 'You', text: 'Yes! Working on the new chapter', time: '2:31 PM', isOwn: true },
    { id: 3, sender: 'Sarah Meyer', text: 'Can\'t wait to read it!', time: '2:32 PM', isOwn: false },
    { id: 4, sender: 'You', text: 'I\'ll share it when it\'s ready 🌙✨', time: '2:33 PM', isOwn: true },
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [selectedChat, setSelectedChat] = useState('Sarah Meyer');
  const [activeTab, setActiveTab] = useState('home');
  const [theme, setTheme] = useState('dark');
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showCallMenu, setShowCallMenu] = useState(false);

  // Themes available
  const themes = {
    dark: { overlay: 'rgba(0, 0, 0, 0.75)', cardBg: 'rgba(20,30,45,0.4)' },
    forest: { overlay: 'rgba(20, 40, 20, 0.7)', cardBg: 'rgba(30, 50, 30, 0.4)' },
    midnight: { overlay: 'rgba(10, 10, 40, 0.8)', cardBg: 'rgba(20, 20, 60, 0.4)' },
    sunset: { overlay: 'rgba(80, 30, 30, 0.7)', cardBg: 'rgba(90, 40, 40, 0.4)' }
  };

  const currentTheme = themes[theme as keyof typeof themes];

  // Conversations list
  const conversations = [
    { id: 1, name: 'Sarah Meyer', message: 'Hey are you writing tonight?', time: '2m', unread: true, avatar: 'S', online: true },
    { id: 2, name: 'LovableWriter', message: 'Continue Writing...', time: '1h', unread: false, avatar: 'L', online: false },
    { id: 3, name: 'ElaraWrites', message: 'I loved your new story!', time: '3h', unread: true, avatar: 'E', online: true },
    { id: 4, name: 'AlexKnight', message: 'That was an amazing twist!', time: '5h', unread: false, avatar: 'A', online: false },
    { id: 5, name: 'StoryDreamer', message: 'New chapter!', time: '1d', unread: false, avatar: 'S', online: false },
  ];

  // Stories
  const stories = [
    { username: 'Your Story', avatar: 'Y', isAdd: true },
    { username: 'jav.e', avatar: 'J' },
    { username: 'sarah.w', avatar: 'S' },
    { username: 'mike_95', avatar: 'M' },
    { username: 'travelwithlena', avatar: 'L' },
  ];

  // Handle like
  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  // Handle save
  const handleSave = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, saved: !post.saved } : post
    ));
  };

  // Handle send message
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

  // Handle video call
  const startVideoCall = () => {
    alert(`📹 Starting video call with ${selectedChat}...\n\n(This would connect to a real video call service in production)`);
  };

  // Handle audio call
  const startAudioCall = () => {
    alert(`📞 Calling ${selectedChat}...\n\n(This would connect to a real audio call service in production)`);
  };

  // Change background theme
  const changeTheme = (newTheme: string) => {
    setTheme(newTheme);
    setShowThemeMenu(false);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', background: '#000' }}>
      {/* Forest Background Image */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'url("https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        zIndex: 0
      }} />
      
      {/* Dynamic Overlay based on theme */}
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
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(255,255,255,0.1)',
          padding: '24px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          overflowY: 'auto'
        }}>
          <h1 style={{
            fontSize: '28px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent'
          }}>Inkoria</h1>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { icon: Home, label: 'Home', active: activeTab === 'home' },
              { icon: Search, label: 'Search' },
              { icon: Compass, label: 'Explore' },
              { icon: Users, label: 'Communities' },
              { icon: MessageCircle, label: 'Messages', badge: '9' },
              { icon: TrendingUp, label: 'Trending' },
              { icon: Calendar, label: 'Events' },
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(item.label.toLowerCase())}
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
                  textAlign: 'left',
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
          </div>
          
          {/* Favourites */}
          <div>
            <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginBottom: '12px' }}>FAVOURITES</h4>
            {['jav.e', 'sarah.w', 'mike_95', 'travelwithlena'].map((name, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', cursor: 'pointer' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold'
                }}>{name[0].toUpperCase()}</div>
                <span style={{ color: 'white' }}>{name}</span>
              </div>
            ))}
          </div>
          
          {/* Theme Switcher */}
          <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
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
            </button>
            
            {showThemeMenu && (
              <div style={{ marginTop: '8px', padding: '8px', background: 'rgba(0,0,0,0.5)', borderRadius: '12px' }}>
                {Object.keys(themes).map((t) => (
                  <button
                    key={t}
                    onClick={() => changeTheme(t)}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '8px 12px',
                      background: theme === t ? 'rgba(100,150,255,0.3)' : 'transparent',
                      border: 'none',
                      borderRadius: '8px',
                      color: 'white',
                      cursor: 'pointer',
                      textAlign: 'left',
                      marginBottom: '4px'
                    }}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            )}
            
            <button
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
              <LogOut size={22} />
              <span>Log Out</span>
            </button>
          </div>
        </div>
        
        {/* MAIN FEED */}
        <div style={{
          flex: 1,
          maxWidth: '600px',
          margin: '0 auto',
          width: '100%',
          paddingBottom: '80px'
        }}>
          
          {/* Stories */}
          <div style={{
            background: currentTheme.cardBg,
            backdropFilter: 'blur(12px)',
            padding: '16px',
            overflowX: 'auto',
            display: 'flex',
            gap: '16px',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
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
                    background: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '26px'
                  }}>{story.isAdd ? '➕' : story.avatar}</div>
                </div>
                <span style={{ fontSize: '12px', color: 'white' }}>{story.username}</span>
              </div>
            ))}
          </div>
          
          {/* Create Post */}
          <div style={{
            background: currentTheme.cardBg,
            backdropFilter: 'blur(12px)',
            margin: '16px',
            padding: '16px',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            border: '1px solid rgba(120,180,255,0.2)'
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
                background: 'transparent',
                border: 'none',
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
              background: currentTheme.cardBg,
              backdropFilter: 'blur(12px)',
              marginBottom: '16px',
              borderRadius: '16px',
              overflow: 'hidden'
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
                    fontWeight: 'bold'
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
              
              <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '12px' }}>
                <span style={{ fontSize: '20px' }}>😊</span>
                <input type="text" placeholder="Add a comment..." style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  color: 'white',
                  outline: 'none'
                }} />
                <button style={{ background: 'none', border: 'none', color: '#7c9cff', cursor: 'pointer' }}>Post</button>
              </div>
            </div>
          ))}
        </div>
        
        {/* RIGHT SIDEBAR - Chat */}
        <div style={{
          width: '320px',
          position: 'sticky',
          top: 0,
          height: '100vh',
          background: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(20px)',
          borderLeft: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          
          {/* Chat Header */}
          <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ color: 'white', fontSize: '18px', marginBottom: '12px' }}>Messages</h3>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
              <input
                type="text"
                placeholder="Search conversations..."
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '24px',
                  padding: '10px 16px 10px 40px',
                  color: 'white',
                  fontSize: '13px',
                  outline: 'none'
                }}
              />
            </div>
          </div>
          
          {/* Chat List */}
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
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: 'white'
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
                    <span style={{ color: 'white', fontWeight: conv.unread ? 'bold' : 'normal', fontSize: '14px' }}>{conv.name}</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>{conv.time}</span>
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{conv.message}</span>
                </div>
                {conv.unread && (
                  <div style={{ width: '8px', height: '8px', background: '#7c9cff', borderRadius: '50%' }} />
                )}
              </div>
            ))}
          </div>
          
          {/* Active Chat Preview */}
          {selectedChat && (
            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              padding: '16px',
              background: 'rgba(0,0,0,0.6)'
            }}>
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
                    <div style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>{selectedChat}</div>
                    <div style={{ color: '#4ade80', fontSize: '10px' }}>Online</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={startAudioCall} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Phone size={20} color="white" />
                  </button>
                  <button onClick={startVideoCall} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    <Video size={20} color="white" />
                  </button>
                </div>
              </div>
              
              <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '12px' }}>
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
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '24px',
                    padding: '10px 16px',
                    color: 'white',
                    outline: 'none',
                    fontSize: '13px'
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
      
      {/* Mobile Bottom Navigation */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'rgba(0,0,0,0.9)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '12px 16px',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        zIndex: 20,
        display: 'none',
        '@media (max-width: 768px)': {
          display: 'flex'
        }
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