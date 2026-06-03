import React from 'react';

function Header({ user, onLogout, cartCount, setView }) {
  return (
    <header style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '20px 40px', 
      backgroundColor: '#0f172a', // Màu slate tối đồng bộ background đăng nhập
      color: 'white', 
      alignItems: 'center',
      borderBottom: '2px solid #1e293b',
      fontFamily: "'Montserrat', 'Inter', sans-serif"
    }}>
      <h2 
        style={{ 
          cursor: 'pointer', 
          margin: 0, 
          fontWeight: '900', 
          letterSpacing: '1.5px',
          color: '#00f2fe',
          textShadow: '0 2px 10px rgba(0, 242, 254, 0.4)'
        }} 
        onClick={() => setView('home')}
      >
        🎮 GAME STORE
      </h2>
      
      <div>
        {user && (
          <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
            <span style={{ fontSize: '16px', color: '#cbd5e1' }}>
              Xin chào, <b style={{ color: '#ffffff' }}>{user.username}</b>
            </span>
            <button 
              onClick={() => setView('cart')} 
              style={{ 
                background: 'rgba(255, 255, 255, 0.08)', 
                border: '1px solid rgba(255, 255, 255, 0.15)', 
                color: 'white', 
                padding: '8px 16px',
                borderRadius: '8px',
                cursor: 'pointer', 
                fontSize: '15px',
                fontWeight: '600',
                transition: 'all 0.2s'
              }}
            >
              🛒 Giỏ hàng (<span style={{ color: '#00f2fe', fontWeight: '800' }}>{cartCount}</span>)
            </button>
            <button 
              onClick={onLogout} 
              style={{ 
                padding: '8px 16px', 
                backgroundColor: '#ef4444', 
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer' 
              }}
            >
              Đăng xuất
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;