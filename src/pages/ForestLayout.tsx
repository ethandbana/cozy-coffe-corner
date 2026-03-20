import React from 'react';

const ForestLayout: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Background Image */}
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
      
      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        padding: '20px 40px',
        maxWidth: '1400px',
        margin: '0 auto',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '48px', textAlign: 'center', marginBottom: '20px' }}>
          🌲 Inkoria Forest 🌙
        </h1>
        <p style={{ textAlign: 'center', fontSize: '18px', marginBottom: '40px' }}>
          Where stories come to life
        </p>
        
        {/* Simple Story Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '20px',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <h3>The Whispering Woods</h3>
            <p>Deep within the ancient forest, trees speak secrets...</p>
            <button style={{
              background: 'rgba(100,150,255,0.3)',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '20px',
              color: 'white',
              cursor: 'pointer',
              marginTop: '12px'
            }}>Read Story →</button>
          </div>
          
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '20px',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <h3>Starlight's Promise</h3>
            <p>A fallen star chooses a young girl to restore balance...</p>
            <button style={{
              background: 'rgba(100,150,255,0.3)',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '20px',
              color: 'white',
              cursor: 'pointer',
              marginTop: '12px'
            }}>Read Story →</button>
          </div>
          
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '20px',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <h3>The Crystal Hollow</h3>
            <p>Beneath the roots of the World Tree, a forgotten kingdom awakens...</p>
            <button style={{
              background: 'rgba(100,150,255,0.3)',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '20px',
              color: 'white',
              cursor: 'pointer',
              marginTop: '12px'
            }}>Read Story →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForestLayout;