import React, { useState } from 'react';

const ForestLayout: React.FC = () => {
  const [selectedChat, setSelectedChat] = useState<string | null>('Sarah Meyer');
  const [mobileView, setMobileView] = useState<'profile' | 'chat' | 'conversations'>('conversations');
  
  // Sample conversations
  const conversations = [
    { id: 1, name: 'Sarah Meyer', message: 'Hey are you writing tonight?', time: '2m', unread: true, avatar: 'S' },
    { id: 2, name: 'LovableWriter', message: 'Continue Writing...', time: '1h', unread: false, avatar: 'L' },
    { id: 3, name: 'ElaraWrites', message: 'I loved your new story!', time: '3h', unread: true, avatar: 'E' },
    { id: 4, name: 'AlexKnight', message: 'That was an amazing twist!', time: '5h', unread: false, avatar: 'A' },
    { id: 5, name: 'StoryDreamer', message: 'New chapter!', time: '1d', unread: false, avatar: 'S' },
  ];
  
  // Sample messages for selected chat
  const messages = [
    { id: 1, sender: 'Sarah Meyer', text: 'Hey are you writing tonight?', time: '2:30 PM', isOwn: false },
    { id: 2, sender: 'You', text: 'Yes! Working on the new chapter', time: '2:31 PM', isOwn: true },
    { id: 3, sender: 'Sarah Meyer', text: 'Can\'t wait to read it!', time: '2:32 PM', isOwn: false },
    { id: 4, sender: 'You', text: 'I\'ll share it when it\'s ready 🌙✨', time: '2:33 PM', isOwn: true },
    { id: 5, sender: 'Sarah Meyer', text: 'The forest theme looks amazing btw!', time: '2:34 PM', isOwn: false },
  ];

  // Handle chat selection on mobile
  const handleSelectChat = (name: string) => {
    setSelectedChat(name);
    setMobileView('chat');
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Forest Background */}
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
      
      {/* Dark Overlay */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0, 0, 0, 0.6)',
        zIndex: 1
      }} />
      
      {/* Main Layout - Desktop: 3 columns, Mobile: Stacked */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        maxWidth: '1600px',
        margin: '0 auto',
        padding: '20px',
        gap: '20px'
      }}>
        
        {/* Desktop View: 3 columns side by side */}
        <div style={{
          display: 'flex',
          gap: '20px',
          height: '100%',
          flexDirection: 'row' as const,
        }}>
          
          {/* LEFT COLUMN - Profile */}
          <div style={{
            width: '280px',
            background: 'rgba(20,30,45,0.4)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(120,180,255,0.3)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            overflowY: 'auto',
            // Mobile: hide when not in profile view
            '@media (max-width: 768px)': {
              display: mobileView === 'profile' ? 'flex' : 'none',
              width: '100%'
            }
          }}>
            {/* Back button for mobile */}
            <button 
              onClick={() => setMobileView('conversations')}
              style={{
                display: 'none',
                '@media (max-width: 768px)': {
                  display: 'block',
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '8px',
                  color: 'white',
                  cursor: 'pointer',
                  marginBottom: '10px'
                }
              }}
            >
              ← Back
            </button>
            
            {/* User Avatar */}
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '100px',
                height: '100px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '50%',
                margin: '0 auto 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '48px',
                boxShadow: '0 0 20px rgba(100,150,255,0.4)'
              }}>
                🌙
              </div>
              <h2 style={{ color: 'white', fontSize: '20px', marginBottom: '4px' }}>LovableWriter</h2>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>✨ Storyteller ✨</p>
            </div>
            
            {/* Profile Stats */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-around',
              padding: '16px 0',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>1.2k</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>Followers</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>234</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>Following</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>47</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>Stories</div>
              </div>
            </div>
            
            {/* Navigation Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a href="/write" style={{
                padding: '10px 16px',
                background: 'rgba(100,150,255,0.2)',
                borderRadius: '12px',
                color: 'white',
                textDecoration: 'none',
                textAlign: 'center'
              }}>✍️ Write New Story</a>
              <a href="/explore" style={{
                padding: '10px 16px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px',
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                textAlign: 'center'
              }}>🔍 Explore Stories</a>
              <a href="/profile" style={{
                padding: '10px 16px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px',
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                textAlign: 'center'
              }}>👤 Edit Profile</a>
            </div>
          </div>
          
          {/* CENTER COLUMN - Chat Messages */}
          <div style={{
            flex: 1,
            background: 'rgba(20,30,45,0.4)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(120,180,255,0.3)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            // Mobile: show only when in chat view
            '@media (max-width: 768px)': {
              display: mobileView === 'chat' ? 'flex' : 'none',
              width: '100%'
            }
          }}>
            {/* Chat Header with back button for mobile */}
            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => setMobileView('conversations')}
                  style={{
                    display: 'none',
                    '@media (max-width: 768px)': {
                      display: 'block',
                      background: 'rgba(255,255,255,0.1)',
                      border: 'none',
                      padding: '8px',
                      borderRadius: '8px',
                      color: 'white',
                      cursor: 'pointer',
                      fontSize: '18px'
                    }
                  }}
                >
                  ←
                </button>
                <div>
                  <h3 style={{ color: 'white', fontSize: '18px', marginBottom: '4px' }}>{selectedChat}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>Online • Typing...</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '18px'
                }}>📞</button>
                <button style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: 'none',
                  padding: '8px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '18px'
                }}>🎥</button>
              </div>
            </div>
            
            {/* Messages Area */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '20px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              {messages.map((msg) => (
                <div key={msg.id} style={{
                  display: 'flex',
                  justifyContent: msg.isOwn ? 'flex-end' : 'flex-start'
                }}>
                  <div style={{
                    maxWidth: '70%',
                    background: msg.isOwn ? 'rgba(100,150,255,0.3)' : 'rgba(255,255,255,0.1)',
                    padding: '12px 16px',
                    borderRadius: msg.isOwn ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                    border: `1px solid ${msg.isOwn ? 'rgba(100,150,255,0.5)' : 'rgba(255,255,255,0.2)'}`
                  }}>
                    <p style={{ color: 'white', fontSize: '14px', marginBottom: '4px' }}>{msg.text}</p>
                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', textAlign: 'right' }}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Message Input */}
            <div style={{
              padding: '16px 24px',
              borderTop: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              gap: '12px'
            }}>
              <input
                type="text"
                placeholder="Write a magical message..."
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '24px',
                  padding: '12px 20px',
                  color: 'white',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              <button style={{
                background: 'linear-gradient(135deg, rgba(100,150,255,0.5), rgba(80,100,160,0.5))',
                border: '1px solid rgba(100,150,255,0.5)',
                padding: '10px 20px',
                borderRadius: '24px',
                color: 'white',
                cursor: 'pointer'
              }}>Send ✨</button>
            </div>
          </div>
          
          {/* RIGHT COLUMN - Chat List / Conversations */}
          <div style={{
            width: '320px',
            background: 'rgba(20,30,45,0.4)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(120,180,255,0.3)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            // Mobile: show only when in conversations view
            '@media (max-width: 768px)': {
              display: mobileView === 'conversations' ? 'flex' : 'none',
              width: '100%'
            }
          }}>
            {/* Search */}
            <div style={{ padding: '20px' }}>
              <input
                type="text"
                placeholder="Search conversations..."
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '24px',
                  padding: '10px 16px',
                  color: 'white',
                  fontSize: '13px',
                  outline: 'none'
                }}
              />
            </div>
            
            {/* Profile button for mobile */}
            <button 
              onClick={() => setMobileView('profile')}
              style={{
                display: 'none',
                '@media (max-width: 768px)': {
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  margin: '0 12px 12px 12px',
                  padding: '12px',
                  background: 'rgba(100,150,255,0.2)',
                  border: '1px solid rgba(100,150,255,0.3)',
                  borderRadius: '16px',
                  color: 'white',
                  cursor: 'pointer'
                }
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>🌙</div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontWeight: 'bold' }}>LovableWriter</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>View Profile →</div>
              </div>
            </button>
            
            {/* Conversations List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px 12px 12px' }}>
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => handleSelectChat(conv.name)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '16px',
                    marginBottom: '8px',
                    cursor: 'pointer',
                    background: selectedChat === conv.name && mobileView !== 'conversations' ? 'rgba(100,150,255,0.2)' : 'transparent',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedChat !== conv.name) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedChat !== conv.name) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: 'white'
                  }}>
                    {conv.avatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ color: 'white', fontWeight: conv.unread ? 'bold' : 'normal', fontSize: '14px' }}>{conv.name}</span>
                      <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px' }}>{conv.time}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{conv.message}</span>
                      {conv.unread && (
                        <span style={{
                          width: '8px',
                          height: '8px',
                          background: '#7c9cff',
                          borderRadius: '50%',
                          display: 'inline-block'
                        }} />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Add media query styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-only {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default ForestLayout;