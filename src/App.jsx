import React, { useState } from 'react';
import Auth from './components/Auth';

function App() {
  const [user, setUser] = useState(null);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Chưa đăng nhập — hiển thị form Auth
  if (!user) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#0f172a' }}>
        <Auth onAuthSuccess={handleAuthSuccess} />
      </div>
    );
  }

  // Đã đăng nhập — màn hình chào mừng
  return (
    <div style={{
      backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.85), rgba(88, 28, 135, 0.8)), url("/assets/login/register.jpeg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      minHeight: '100vh',
      backgroundColor: '#0f172a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Montserrat', 'Inter', sans-serif",
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{
        backgroundColor: 'rgba(255,255,255,0.08)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '24px',
        padding: '50px 60px',
        textAlign: 'center',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        maxWidth: '500px',
        width: '100%'
      }}>
        <div style={{ fontSize: '70px', marginBottom: '20px' }}>🎮</div>

        <h1 style={{
          color: '#00f2fe',
          fontWeight: '900',
          fontSize: '32px',
          margin: '0 0 10px 0',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          textShadow: '0 4px 15px rgba(0, 242, 254, 0.5)'
        }}>
          CHÀO MỪNG!
        </h1>

        <p style={{ color: '#94a3b8', fontSize: '16px', margin: '0 0 30px 0' }}>
          Đăng nhập thành công vào hệ thống
        </p>

        <div style={{
          backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.85), rgba(88, 28, 135, 0.8)), url("/assets/login/register.jpeg")',
          backgroundColor: 'rgba(109, 40, 217, 0.15)', 
          border: '1px solid rgba(109, 40, 217, 0.3)',
          borderRadius: '14px',
          padding: '25px 30px',
          marginBottom: '30px',
          textAlign: 'left'
        }}>
          <p style={{ margin: '10px 0', fontSize: '16px', color: '#cbd5e1' }}>
            <b style={{ color: '#a78bfa' }}>👤 Tài khoản:</b> {user.username}
          </p>
          <p style={{ margin: '10px 0', fontSize: '16px', color: '#cbd5e1' }}>
            <b style={{ color: '#a78bfa' }}>✉️ Email:</b> {user.email || 'Chưa cập nhật'}
          </p>
          <p style={{ margin: '10px 0', fontSize: '16px', color: '#cbd5e1' }}>
            <b style={{ color: '#a78bfa' }}>📞 Số điện thoại:</b> {user.phone || 'Chưa cập nhật'}
          </p>
          <p style={{ margin: '10px 0', fontSize: '16px', color: '#cbd5e1' }}>
            <b style={{ color: '#a78bfa' }}>🆔 ID:</b> {user.id}
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontWeight: '800',
            fontSize: '16px',
            cursor: 'pointer',
            fontFamily: "'Montserrat', sans-serif",
            letterSpacing: '0.5px',
            boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)'
          }}
        >
          Đăng xuất
        </button>
      </div>
    </div>
  );
}

export default App;
