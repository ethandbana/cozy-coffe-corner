import React from 'react';

const ForestLayout: React.FC = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1a472a, #0a2a1a)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '32px',
      textAlign: 'center'
    }}>
      <div>
        <h1>🌲 INKORIA FOREST 🌲</h1>
        <p>If you see this, the update WORKED!</p>
        <p style={{ fontSize: '18px', marginTop: '20px' }}>Now we can add the full app</p>
      </div>
    </div>
  );
};

export default ForestLayout;