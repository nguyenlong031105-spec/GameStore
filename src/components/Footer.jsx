import React from 'react';

function Footer() {
  return (
    <footer style={{ 
      textAlign: 'center', 
      padding: '25px 20px', 
      backgroundColor: '#0f172a', // Màu nền tối đồng màu Header
      color: '#94a3b8', 
      borderTop: '2px solid #1e293b',
      fontFamily: "'Montserrat', 'Inter', sans-serif"
    }}>
      <p style={{ margin: 0, fontSize: '15px', letterSpacing: '0.5px', fontWeight: '500' }}>
        Hệ thống quản lý và phân phối trò chơi trực tuyến. Sản phẩm được thiết kế và phát triển bởi Đội ngũ thành viên.
      </p>
    </footer>
  );
}

export default Footer;