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
        {/* Navigation Bar with Auth Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '60px',
          background: 'rgba(20,30,45,0.4)',
          backdropFilter: 'blur(12px)',
          borderRadius: '60px',
          padding: '12px 24px',
          border: '1px solid rgba(120,180,255,0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '24px', fontWeight: 'bold' }}>
            <span>🌙✨</span>
            <span>Inkoria</span>
          </div>
          
          <div style={{ display: 'flex', gap: '32px' }}>
            <a href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</a>
            <a href="/explore" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Explore</a>
            <a href="/write" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Write</a>
            <a href="/messages" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Messages</a>
          </div>
          
          {/* AUTH BUTTONS - THESE WORK */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="/auth">
              <button style={{
                background: 'rgba(30,40,60,0.6)',
                border: '1px solid rgba(100,150,255,0.4)',
                padding: '8px 20px',
                borderRadius: '40px',
                color: 'white',
                cursor: 'pointer',
                fontSize: '14px'
              }}>Sign In</button>
            </a>
            <a href="/auth">
              <button style={{
                background: 'linear-gradient(135deg, rgba(80,100,160,0.7), rgba(50,70,120,0.8))',
                border: '1px solid rgba(120,170,255,0.6)',
                padding: '8px 20px',
                borderRadius: '40px',
                color: 'white',
                cursor: 'pointer',
                fontSize: '14px'
              }}>Join Now</button>
            </a>
          </div>
        </div>
        
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{
            fontSize: '56px',
            fontWeight: 'bold',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #f0e6ff, #b8c8ff, #7c9cff)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent'
          }}>
            🌙 Stories Born from Magic ✨
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'rgba(220,230,255,0.9)',
            maxWidth: '600px',
            margin: '0 auto 32px',
            lineHeight: '1.6'
          }}>
            Step into a realm where imagination takes flight and every tale unfolds like 
            a whispered secret in the enchanted forest.
          </p>
          
          {/* Hero Buttons - These go to working pages */}
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <a href="/write">
              <button style={{
                background: 'rgba(60,100,150,0.5)',
                border: '1px solid rgba(100,150,255,0.5)',
                padding: '12px 32px',
                borderRadius: '40px',
                color: 'white',
                fontSize: '16px',
                cursor: 'pointer'
              }}>Start Writing →</button>
            </a>
            <a href="/explore">
              <button style={{
                background: 'transparent',
                border: '1px solid rgba(120,180,255,0.5)',
                padding: '12px 32px',
                borderRadius: '40px',
                color: 'white',
                fontSize: '16px',
                cursor: 'pointer'
              }}>Explore Stories</button>
            </a>
          </div>
        </div>
        
        {/* Story Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '30px',
          marginTop: '40px'
        }}>
          {/* Card 1 */}
          <div style={{
            background: 'rgba(20,30,45,0.4)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(120,180,255,0.3)',
            padding: '24px',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
            e.currentTarget.style.borderColor = 'rgba(150,200,255,0.6)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.3), 0 0 20px rgba(100,150,255,0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0px) scale(1)';
            e.currentTarget.style.borderColor = 'rgba(120,180,255,0.3)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            <h3 style={{ fontSize: '22px', color: '#e8f0ff', marginBottom: '12px' }}>The Whispering Woods</h3>
            <p style={{ color: 'rgba(200,210,240,0.9)', lineHeight: '1.5', marginBottom: '16px' }}>
              Deep within the ancient forest, trees speak secrets only the brave can hear...
            </p>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', fontSize: '12px', color: 'rgba(160,190,240,0.8)' }}>
              <span>📖 Elena Moonwhisper</span>
              <span>👁️ 1.2k reads</span>
            </div>
            <a href="/read/1">
              <button style={{
                background: 'rgba(60,100,150,0.5)',
                border: '1px solid rgba(100,150,255,0.5)',
                padding: '8px 20px',
                borderRadius: '30px',
                color: '#e0f0ff',
                cursor: 'pointer'
              }}>Read Story →</button>
            </a>
          </div>
          
          {/* Card 2 */}
          <div style={{
            background: 'rgba(20,30,45,0.4)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(120,180,255,0.3)',
            padding: '24px',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
            e.currentTarget.style.borderColor = 'rgba(150,200,255,0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0px) scale(1)';
            e.currentTarget.style.borderColor = 'rgba(120,180,255,0.3)';
          }}>
            <h3 style={{ fontSize: '22px', color: '#e8f0ff', marginBottom: '12px' }}>Starlight's Promise</h3>
            <p style={{ color: 'rgba(200,210,240,0.9)', lineHeight: '1.5', marginBottom: '16px' }}>
              A fallen star chooses a young girl to restore the balance between light and shadow...
            </p>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', fontSize: '12px', color: 'rgba(160,190,240,0.8)' }}>
              <span>📖 Orion Nightvale</span>
              <span>👁️ 892 reads</span>
            </div>
            <a href="/read/2">
              <button style={{
                background: 'rgba(60,100,150,0.5)',
                border: '1px solid rgba(100,150,255,0.5)',
                padding: '8px 20px',
                borderRadius: '30px',
                color: '#e0f0ff',
                cursor: 'pointer'
              }}>Read Story →</button>
            </a>
          </div>
          
          {/* Card 3 */}
          <div style={{
            background: 'rgba(20,30,45,0.4)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            border: '1px solid rgba(120,180,255,0.3)',
            padding: '24px',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
            e.currentTarget.style.borderColor = 'rgba(150,200,255,0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0px) scale(1)';
            e.currentTarget.style.borderColor = 'rgba(120,180,255,0.3)';
          }}>
            <h3 style={{ fontSize: '22px', color: '#e8f0ff', marginBottom: '12px' }}>The Crystal Hollow</h3>
            <p style={{ color: 'rgba(200,210,240,0.9)', lineHeight: '1.5', marginBottom: '16px' }}>
              Beneath the roots of the World Tree, a forgotten kingdom awakens...
            </p>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', fontSize: '12px', color: 'rgba(160,190,240,0.8)' }}>
              <span>📖 Lyra Crystalborne</span>
              <span>👁️ 2.1k reads</span>
            </div>
            <a href="/read/3">
              <button style={{
                background: 'rgba(60,100,150,0.5)',
                border: '1px solid rgba(100,150,255,0.5)',
                padding: '8px 20px',
                borderRadius: '30px',
                color: '#e0f0ff',
                cursor: 'pointer'
              }}>Read Story →</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForestLayout;