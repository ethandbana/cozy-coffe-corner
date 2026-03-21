import React, { useState } from 'react';

const ForestLayout: React.FC = () => {
  const [liked, setLiked] = useState<{[key: number]: boolean}>({});
  const [saved, setSaved] = useState<{[key: number]: boolean}>({});
  const [activeTab, setActiveTab] = useState('home');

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
        { username: 'sarah.w', comment: 'Stunning shot! 🌅', replies: 11, timeAgo: '2h' },
        { username: 'mike_99', comment: "Need to do this ASAP! Where's the trail?", replies: 3, timeAgo: '1h' }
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
        { username: 'jav.e', comment: 'So magical! ✨', replies: 2, timeAgo: '3h' }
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
        { username: 'mike_95', comment: 'Amazing shot!', replies: 1, timeAgo: '12h' }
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

  const favourites = [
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
          {/* Logo */}
          <h1 style={{
            fontSize: '28px',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            marginBottom: '10px'
          }}>Inkoria</h1>
          
          {/* Main Navigation */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <a href="#" style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '12px',
              color: activeTab === 'home' ? 'white' : 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              background: activeTab === 'home' ? 'rgba(100,150,255,0.2)' : 'transparent'
            }}>
              <span style={{ fontSize: '22px' }}>🏠</span>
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
              <span style={{ fontSize: '22px' }}>🔍</span>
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
              <span style={{ fontSize: '22px' }}>📡</span>
              <span>LIVE</span>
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
              <span style={{ fontSize: '22px' }}>📺</span>
              <span>Media</span>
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
              <span style={{ fontSize: '22px' }}>💬</span>
              <span>Messages</span>
              <span style={{
                marginLeft: 'auto',
                background: '#ff6b6b',
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 'bold'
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
              <span style={{ fontSize: '22px' }}>📈</span>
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
              <span style={{ fontSize: '22px' }}>🎉</span>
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
              <span style={{ fontSize: '22px' }}>⚙️</span>
              <span>Settings</span>
            </a>
          </div>
          
          {/* Favourites Section */}
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginBottom: '12px', letterSpacing: '1px' }}>FAVOURITES</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {favourites.map((fav, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    color: 'white'
                  }}>{fav.avatar}</div>
                  <span style={{ color: 'white', fontSize: '14px' }}>{fav.username}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* MAIN FEED */}
        <div style={{
          flex: 1,
          maxWidth: '600px',
          margin: '0 auto',
          width: '100%',
          paddingBottom: '40px'
        }}>
          
          {/* Stories Row */}
          <div style={{
            background: 'rgba(0,0,0,0.4)',
            padding: '16px',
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
                gap: '8px',
                cursor: 'pointer'
              }}>
                <div style={{
                  width: '68px',
                  height: '68px',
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
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '26px'
                  }}>
                    {story.isAdd ? '➕' : story.avatar}
                  </div>
                </div>
                <span style={{ fontSize: '12px', color: 'white' }}>{story.username}</span>
              </div>
            ))}
          </div>
          
          {/* Create Post Bar */}
          <div style={{
            background: 'rgba(20,30,45,0.4)',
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
            <div style={{ display: 'flex', gap: '20px' }}>
              <span style={{ fontSize: '24px', cursor: 'pointer' }}>📷</span>
              <span style={{ fontSize: '24px', cursor: 'pointer' }}>🎬</span>
              <span style={{ fontSize: '24px', cursor: 'pointer' }}>😊</span>
            </div>
          </div>
          
          {/* Posts Feed */}
          {posts.map((post) => (
            <div key={post.id} style={{
              background: 'rgba(20,30,45,0.4)',
              backdropFilter: 'blur(12px)',
              marginBottom: '16px',
              borderRadius: '12px',
              overflow: 'hidden'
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
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    fontWeight: 'bold'
                  }}>
                    {post.avatar}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'white', fontWeight: 'bold', fontSize: '15px' }}>{post.username}</span>
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>•</span>
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px' }}>{post.timeAgo}</span>
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{post.location}</div>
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
                cursor: 'pointer',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  background: 'rgba(0,0,0,0.6)',
                  padding: '4px 8px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  color: 'white'
                }}>
                  1/{posts.length}
                </div>
              </div>
              
              {/* Engagement Buttons */}
              <div style={{
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                  <button 
                    onClick={() => handleLike(post.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '26px',
                      cursor: 'pointer',
                      color: liked[post.id] ? '#ff6b6b' : 'white'
                    }}
                  >
                    {liked[post.id] ? '❤️' : '🤍'}
                  </button>
                  <button style={{ background: 'none', border: 'none', fontSize: '26px', cursor: 'pointer' }}>💬</button>
                  <button style={{ background: 'none', border: 'none', fontSize: '26px', cursor: 'pointer' }}>📤</button>
                </div>
                <button 
                  onClick={() => handleSave(post.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '26px',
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
                  {liked[post.id] ? post.likes + 1 : post.likes.toLocaleString()} likes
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
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', cursor: 'pointer', fontWeight: '500' }}>
                  View all {post.comments} comments
                </span>
                {post.commentsList.map((comment, idx) => (
                  <div key={idx} style={{ marginTop: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ color: 'white', fontWeight: 'bold', fontSize: '13px' }}>{comment.username}</span>
                      <span style={{ color: 'white', fontSize: '13px' }}>{comment.comment}</span>
                      <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px' }}>{comment.timeAgo}</span>
                    </div>
                    {comment.replies && (
                      <div style={{ marginLeft: '0px', marginTop: '4px' }}>
                        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', cursor: 'pointer' }}>
                          {comment.replies} {comment.replies === 1 ? 'reply' : 'replies'}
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
                gap: '12px',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '20px', cursor: 'pointer' }}>😊</span>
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
                  fontWeight: 'bold',
                  fontSize: '14px'
                }}>Post</button>
              </div>
            </div>
          ))}
        </div>
        
        {/* RIGHT SIDEBAR - Empty for now, matches reference */}
        <div style={{
          width: '280px',
          position: 'sticky',
          top: 0,
          height: '100vh',
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(20px)',
          borderLeft: '1px solid rgba(255,255,255,0.1)',
          padding: '24px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          {/* Trending section could go here */}
          <div>
            <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginBottom: '12px' }}>TRENDING</h4>
            <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px' }}>
              #GoldenHour
            </div>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '11px', marginTop: '4px' }}>
              24.5K posts
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForestLayout;