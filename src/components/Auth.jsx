import React, { useState } from 'react';
import axios from 'axios';

function Auth({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      if (isRegister) {
        const response = await axios.post('http://localhost:9999/users', { 
          username, 
          email, 
          phone, 
          password 
        });
        if (response.status === 201 || response.status === 200) {
          alert('đăng kí thành công'); 
          setIsRegister(false); 
          setUsername(''); setEmail(''); setPhone(''); setPassword('');
        }
      } else {
        const response = await axios.get(`http://localhost:9999/users?username=${username}&password=${password}`);
        if (response.data.length > 0) {
          alert('đăng nhập thành công'); 
          onAuthSuccess(response.data[0]); 
        } else {
          alert('Tài khoản hoặc mật khẩu không chính xác!');
        }
      }
    } catch (error) {
      console.error("Lỗi kết nối server fake:", error);
      alert("Không thể kết nối đến server fake! Vui lòng kiểm tra lại port 9999.");
    }
  };

  const members = [
    "Phan Hội Anh",
    "Lê Gia Huy",
    "Lương Văn Tâm",
    "Nguyễn Văn Long",
    "Nguyễn Đức Vỹ"
  ];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between', // Đẩy phần footer xuống sát đáy màn hình một cách tự động
      alignItems: 'center',
      width: '100vw',
      height: '100vh',
      position: 'fixed',
      top: 0,
      left: 0,
      margin: 0,
      padding: '40px 0 20px 0', // Tạo khoảng đệm trên dưới
      backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.85), rgba(88, 28, 135, 0.8)), url("/assets/login.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      // Thay đổi bộ font chữ Gaming chuyên nghiệp và dày dặn hơn
      fontFamily: "'Montserrat', 'Inter', 'Segoe UI', sans-serif",
      boxSizing: 'border-box'
    }}>
      
      {/* ================= 1. TIÊU ĐỀ SHOP CHÍNH GIỮA TRÊN CÙNG ================= */}
      <div style={{ textAlign: 'center', width: '100%' }}>
        <h1 style={{ 
          fontSize: '54px', // Tăng kích thước tên shop lớn hơn
          fontWeight: '900', // Font chữ siêu đậm
          color: '#00f2fe', 
          textShadow: '0 4px 20px rgba(0, 242, 254, 0.7)',
          margin: 0,
          textTransform: 'uppercase',
          letterSpacing: '3px'
        }}>
          🎮 GAME STORE PROJECT
        </h1>
      </div>

      {/* ================= 2. KHUNG LAYOUT TRUNG TÂM (TĂNG MẠNH CHIỀU DÀI & CỠ CHỮ) ================= */}
      <div style={{ 
        display: 'flex', 
        gap: '50px', 
        width: '100%',
        maxWidth: '1200px', // Mở rộng không gian bề ngang
        justifyContent: 'center',
        alignItems: 'stretch', // Khóa hai bên cao bằng khít nhau
        padding: '0 30px',
        boxSizing: 'border-box'
      }}>
        
        {/* KHUNG BÊN TRÁI: THÀNH VIÊN NHÓM */}
        <div style={{
          flex: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.08)', 
          padding: '50px 45px', 
          borderRadius: '20px', 
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: '460px' // Đặt chiều dài (chiều cao) tối thiểu lớn hơn rất nhiều so với trước
        }}>
          <h4 style={{ color: '#a78bfa', marginTop: 0, marginBottom: '30px', fontSize: '24px', letterSpacing: '1.5px', fontWeight: '800' }}>
            📋 THÀNH VIÊN NHÓM
          </h4>
          <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
            {members.map((member, index) => (
              <li key={index} style={{ 
                padding: '18px 0', // Tăng giãn cách dòng
                borderBottom: index !== members.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                fontSize: '21px', // Phóng to cỡ chữ tên thành viên
                fontWeight: '600',
                color: '#f8fafc',
                display: 'block'
              }}>
                <span style={{ color: '#00f2fe', marginRight: '18px', fontWeight: '800' }}>0{index + 1}.</span> {member}
              </li>
            ))}
          </ul>
        </div>

        {/* KHUNG BÊN PHẢI: ĐĂNG NHẬP / ĐĂNG KÝ */}
        <div style={{
          flex: 1,
          backgroundColor: '#ffffff', 
          padding: '50px 50px', 
          borderRadius: '20px', 
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: '460px' // Đảm bảo độ dài đồng nhất khớp với khung trái
        }}>
          <h2 style={{ 
            textAlign: 'center', 
            marginTop: 0,
            marginBottom: '10px', 
            color: '#1e1b4b', 
            fontSize: '36px', // Tăng cỡ chữ ĐĂNG NHẬP
            fontWeight: '800' 
          }}>
            {isRegister ? 'TẠO TÀI KHOẢN' : 'ĐĂNG NHẬP'}
          </h2>
          <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '16px', marginBottom: '35px', marginTop: 0, fontWeight: '500' }}>
            {isRegister ? 'Vui lòng điền thông tin để đăng ký' : 'Chào mừng bạn quay trở lại!'}
          </p>
          
          <form onSubmit={handleSubmit} style={{ display: 'block' }}>
            {/* Ô nhập tài khoản */}
            <div style={{ marginBottom: '20px', position: 'relative' }}>
              <span style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '24px' }}>👤</span>
              <input 
                type="text" 
                placeholder="Tên tài khoản" 
                value={username} 
                onChange={e => setUsername(e.target.value)} 
                style={{ 
                  width: '100%', 
                  padding: '16px 14px 16px 54px', // Tăng độ rộng ô nhập liệu
                  borderRadius: '10px', 
                  border: '1px solid #cbd5e1', 
                  fontSize: '18px', // Tăng cỡ chữ nhập vào
                  outline: 'none',
                  boxSizing: 'border-box',
                  backgroundColor: '#f8fafc',
                  fontWeight: '500'
                }}
              />
            </div>
            
            {/* Các trường đăng ký */}
            {isRegister && (
              <div style={{ display: 'block' }}>
                <div style={{ marginBottom: '20px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '24px' }}>✉️</span>
                  <input 
                    type="email" 
                    placeholder="Địa chỉ Email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    style={{ 
                      width: '100%', 
                      padding: '16px 14px 16px 54px', 
                      borderRadius: '10px', 
                      border: '1px solid #cbd5e1', 
                      fontSize: '18px', 
                      outline: 'none',
                      boxSizing: 'border-box',
                      backgroundColor: '#f8fafc',
                      fontWeight: '500'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '20px', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '24px' }}>📞</span>
                  <input 
                    type="text" 
                    placeholder="Số điện thoại" 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)} 
                    style={{ 
                      width: '100%', 
                      padding: '16px 14px 16px 54px', 
                      borderRadius: '10px', 
                      border: '1px solid #cbd5e1', 
                      fontSize: '18px', 
                      outline: 'none',
                      boxSizing: 'border-box',
                      backgroundColor: '#f8fafc',
                      fontWeight: '500'
                    }}
                  />
                </div>
              </div>
            )}
            
            {/* Ô nhập mật khẩu */}
            <div style={{ marginBottom: '30px', position: 'relative' }}>
              <span style={{ position: 'absolute', left: '18px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '24px' }}>🔒</span>
              <input 
                type="password" 
                placeholder="Mật khẩu" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                style={{ 
                  width: '100%', 
                  padding: '16px 14px 16px 54px', 
                  borderRadius: '10px', 
                  border: '1px solid #cbd5e1', 
                  fontSize: '18px', 
                  outline: 'none',
                  boxSizing: 'border-box',
                  backgroundColor: '#f8fafc',
                  fontWeight: '500'
                }}
              />
            </div>
            
            <button type="submit" style={{ 
              width: '100%', 
              padding: '16px', // Nút bấm dày dặn, to rõ ràng
              backgroundColor: '#6d28d9', 
              color: 'white', 
              border: 'none', 
              borderRadius: '10px', 
              cursor: 'pointer', 
              fontWeight: '700',
              fontSize: '18px', // Tăng kích cỡ chữ nút bấm
              letterSpacing: '0.5px',
              boxShadow: '0 6px 16px rgba(109, 40, 217, 0.4)'
            }}>
              {isRegister ? 'ĐĂNG KÝ NGAY' : 'ĐĂNG NHẬP HỆ THỐNG'}
            </button>
          </form>
          
          <p style={{ 
            textAlign: 'center', 
            marginTop: '25px', 
            marginBottom: 0,
            fontSize: '16px', 
            color: '#4b5563',
            fontWeight: '500'
          }}>
            {isRegister ? 'Đã có tài khoản rồi?' : 'Chưa có tài khoản hệ thống?'} {' '}
            <span 
              style={{ color: '#2563eb', cursor: 'pointer', fontWeight: '700', textDecoration: 'underline' }} 
              onClick={() => {
                setIsRegister(!isRegister);
                setUsername(''); setEmail(''); setPhone(''); setPassword('');
              }}
            >
              {isRegister ? 'Đăng nhập' : 'Đăng ký ngay'}
            </span>
          </p>
        </div>

      </div>

      {/* ================= 3. ĐOẠN FOOTER MÀU XÁM DƯỚI CÙNG MÀN HÌNH ================= */}
      <div style={{ width: '100%', textAlign: 'center', padding: '10px 0' }}>
        <p style={{ 
          color: '#94a3b8', // Màu xám nhạt tinh tế hơn trên nền tối
          fontSize: '15px', 
          margin: '0 auto',
          maxWidth: '850px',
          lineHeight: '1.6',
          letterSpacing: '0.5px',
          fontWeight: '500'
        }}>
          Hệ thống quản lý và phân phối trò chơi trực tuyến. Sản phẩm được thiết kế và phát triển bởi Đội ngũ thành viên.
        </p>
      </div>

    </div>
  );
}

export default Auth;