import React, { useState } from 'react';

const ForestLayout: React.FC = () => {
  const [liked, setLiked] = useState<{[key: number]: boolean}>({});
  const [saved, setSaved] = useState<{[key: number]: boolean}>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const posts = [
    {
      id: 1,
      username: 'jav.e',
      avatar: 'J',
      location: 'San Francisco, CA',
      timeAgo: '3 hours ago',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format',
      caption: 'Sunset hike at Battery Hill\nViews like this never get old!',
      hashtags: '#SanFrancisco #Hiking #GoldenHour',
      likes: 24500,
      comments: 342,
      shares: 1100,
      likedBy: 'sarah.w',
      commentsList: [
        { username: 'sarah.w', comment: 'Stunning shot! 🌅', replies: 11 },
        { username: 'mike_99', comment: "Need to do this ASAP! Where's the trail?" }
      ]
    },
    {
      id: 2,
      username: 'travelwithlena',
      avatar: 'L',
      location: 'Redwood Forest',
      timeAgo: '5 hours ago',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format',
      caption: 'Walking through ancient trees 🌲✨',
      hashtags: '#Redwoods #Nature #Magic',
      likes: 12800,
      comments: 89,
      shares: 342,
      likedBy: 'jav.e',
      commentsList: [
        { username: 'jav.e', comment: 'So magical! ✨' }
      ]
    },
    {
      id: 3,
      username: 'sarah.w',
      avatar: 'S',
      location: 'Mountain Peak',
      timeAgo: '1 day ago',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format',
      caption: 'Found the perfect spot to watch the sunrise 🌄',
      hashtags: '#Sunrise #Adventure #NatureLover',
      likes: 8900,
      comments: 156,
      shares: 234,
      likedBy: 'mike_95',
      commentsList: [
        { username: 'mike_95', comment: 'Amazing shot!' }
      ]
    }
  ];

  const stories = [
    { username: 'Your Story', avatar: 'Y', isAdd: true },
    { username: 'jav.e', avatar: 'J' },
    { username: 'sarah.w', avatar: 'S' },
    { username: 'mike_95', avatar: 'M' },
    { username: 'travelwithlena', avatar: 'L' },
    { username: 'DevPatel', avatar: 'D' },
  ];

  const handleLike = (postId: number) => {
    setLiked(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleSave = (postId: number) => {
    setSaved(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', background: '#000' }}>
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
        background: 'rgba(0, 0, 0, 0.75)',
        zIndex: 1
      }} />
      
      {/* Desktop Layout: Sidebar + Main Feed */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        maxWidth: '1400px',
        margin: '0 auto',
        minHeight: '100vh'
      }}>
        
        {/* LEFT SIDEBAR - Desktop Only */}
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
          // Hide sidebar on mobile
          '@media (max-width: 768px)': {
            display: 'none'
          }
        }}>
          {/* Logo */}
          <h1 style={{
            fontSize: '28px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            marginBottom: '20px'
          }}>Inkoria</h1>
          
          {/* Main Navigation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              color: 'white',
              textDecoration: 'none',
              background: 'rgba(100,150,255,0.2)'
            }}>
              <span style={{ fontSize: '24px' }}>🏠</span>
              <span>Home</span>
            </a>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none'
            }}>
              <span style={{ fontSize: '24px' }}>🔍</span>
              <span>Search</span>
            </a>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none'
            }}>
              <span style={{ fontSize: '24px' }}>✍️</span>
              <span>Create</span>
            </a>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none'
            }}>
              <span style={{ fontSize: '24px' }}>💬</span>
              <span>Messages</span>
              <span style={{
                marginLeft: 'auto',
                background: '#ff6b6b',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '12px'
              }}>9</span>
            </a>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none'
            }}>
              <span style={{ fontSize: '24px' }}>📈</span>
              <span>Trending</span>
            </a>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none'
            }}>
              <span style={{ fontSize: '24px' }}>🎉</span>
              <span>Events</span>
            </a>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none'
            }}>
              <span style={{ fontSize: '24px' }}>⚙️</span>
              <span>Settings</span>
            </a>
          </div>
          
          {/* Favourites Section */}
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginBottom: '12px' }}>FAVOURITES</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {['jav.e', 'sarah.w', 'mike_95', 'travelwithlena', 'DevPatel'].map((name, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px'
                  }}>{name[0]}</div>
                  <span style={{ color: 'white', fontSize: '14px' }}>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* MAIN FEED - Same on both mobile and desktop */}
        <div style={{
          flex: 1,
          maxWidth: '600px',
          margin: '0 auto',
          width: '100%',
          paddingBottom: '80px'
        }}>
          
          {/* Mobile Header with Menu Button */}
          <div style={{
            position: 'sticky',
            top: 0,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(20px)',
            padding: '12px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            zIndex: 20,
            // Hide on desktop
            '@media (min-width: 769px)': {
              display: 'none'
            }
          }}>
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer'
              }}
            >☰</button>
            <h1 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent'
            }}>Inkoria</h1>
            <div style={{ display: 'flex', gap: '16px' }}>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>🔔</span>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>✉️</span>
            </div>
          </div>
          
          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.9)',
              zIndex: 100,
              padding: '20px'
            }} onClick={() => setSidebarOpen(false)}>
              <div style={{ padding: '20px' }} onClick={(e) => e.stopPropagation()}>
                <h2 style={{ color: 'white', marginBottom: '20px' }}>Menu</h2>
                {/* Add mobile menu items here */}
              </div>
            </div>
          )}
          
          {/* Stories Row */}
          <div style={{
            background: 'rgba(0,0,0,0.4)',
            padding: '12px 16px',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            display: 'flex',
            gap: '16px',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}>
            {stories.map((story, index) => (
              <div key={index} style={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: story.isAdd 
                    ? 'linear-gradient(135deg, #667eea, #764ba2)'
                    : 'linear-gradient(135deg, #ff6b6b, #feca57)',
                  padding: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px'
                  }}>
                    {story.isAdd ? '➕' : story.avatar}
                  </div>
                </div>
                <span style={{ fontSize: '11px', color: 'white' }}>{story.username}</span>
              </div>
            ))}
          </div>
          
          {/* Create Post Bar */}
          <div style={{
            background: 'rgba(20,30,45,0.4)',
            backdropFilter: 'blur(12px)',
            margin: '12px 16px',
            padding: '12px 16px',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            border: '1px solid rgba(120,180,255,0.2)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>🌙</div>
            <input
              type="text"
              placeholder="What's on your mind?"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '15px',
                outline: 'none'
              }}
            />
            <div style={{ display: 'flex', gap: '16px' }}>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>📷</span>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>🎬</span>
              <span style={{ fontSize: '20px', cursor: 'pointer' }}>😊</span>
            </div>
          </div>
          
          {/* Posts Feed */}
          {posts.map((post) => (
            <div key={post.id} style={{
              background: 'rgba(20,30,45,0.4)',
              backdropFilter: 'blur(12px)',
              marginBottom: '12px',
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
              {/* Post Header */}
              <div style={{
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    fontWeight: 'bold'
                  }}>
                    {post.avatar}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>{post.username}</span>
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}>•</span>
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '10px' }}>{post.timeAgo}</span>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px' }}>{post.location}</div>
                  </div>
                </div>
                <span style={{ fontSize: '20px', color: 'white', cursor: 'pointer' }}>⋯</span>
              </div>
              
              {/* Post Image */}
              <div style={{
                width: '100%',
                aspectRatio: '1 / 1',
                backgroundImage: `url(${post.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                cursor: 'pointer'
              }} />
              
              {/* Engagement Buttons */}
              <div style={{
                padding: '8px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <button 
                    onClick={() => handleLike(post.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '24px',
                      cursor: 'pointer',
                      color: liked[post.id] ? '#ff6b6b' : 'white'
                    }}
                  >
                    {liked[post.id] ? '❤️' : '🤍'}
                  </button>
                  <button style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>💬</button>
                  <button style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>📤</button>
                </div>
                <button 
                  onClick={() => handleSave(post.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '24px',
                    cursor: 'pointer',
                    color: saved[post.id] ? '#feca57' : 'white'
                  }}
                >
                  {saved[post.id] ? '📌' : '🔖'}
                </button>
              </div>
              
              {/* Likes Count */}
              <div style={{ padding: '0 16px', marginBottom: '8px' }}>
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>
                  {liked[post.id] ? post.likes + 1 : post.likes} likes
                </span>
              </div>
              
              {/* Caption */}
              <div style={{ padding: '0 16px', marginBottom: '8px' }}>
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>{post.username}</span>
                <span style={{ color: 'white', fontSize: '14px', marginLeft: '8px' }}>{post.caption}</span>
                <div style={{ color: '#7c9cff', fontSize: '12px', marginTop: '4px' }}>{post.hashtags}</div>
              </div>
              
              {/* Comments */}
              <div style={{ padding: '0 16px', marginBottom: '12px' }}>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', cursor: 'pointer' }}>
                  View all {post.comments} comments
                </span>
                {post.commentsList.map((comment, idx) => (
                  <div key={idx} style={{ marginTop: '8px' }}>
                    <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{comment.username}</span>
                    <span style={{ color: 'white', fontSize: '13px', marginLeft: '8px' }}>{comment.comment}</span>
                    {comment.replies && (
                      <div style={{ marginLeft: '32px', marginTop: '4px' }}>
                        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', cursor: 'pointer' }}>
                          {comment.replies} replies
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              {/* Add Comment */}
              <div style={{
                padding: '12px 16px',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                gap: '12px'
              }}>
                <span style={{ fontSize: '20px' }}>😊</span>
                <input
                  type="text"
                  placeholder="Add a comment..."
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                <button style={{
                  background: 'none',
                  border: 'none',
                  color: '#7c9cff',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}>Post</button>
              </div>
            </div>
          ))}
          
          {/* Bottom Navigation - Mobile Only */}
          <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            maxWidth: '600px',
            margin: '0 auto',
            background: 'rgba(0,0,0,0.9)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            justifyContent: 'space-around',
            padding: '12px 16px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            zIndex: 20,
            // Hide on desktop
            '@media (min-width: 769px)': {
              display: 'none'
            }
          }}>
            <span style={{ fontSize: '24px', cursor: 'pointer' }}>🏠</span>
            <span style={{ fontSize: '24px', cursor: 'pointer' }}>🔍</span>
            <span style={{ fontSize: '24px', cursor: 'pointer' }}>✍️</span>
            <span style={{ fontSize: '24px', cursor: 'pointer' }}>❤️</span>
            <span style={{ fontSize: '24px', cursor: 'pointer' }}>👤</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForestLayout;