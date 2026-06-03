import React, { useState } from 'react';

function Cart({ cartItems, onRemoveFromCart, onClearCart, setView }) {
  const [isCheckout, setIsCheckout] = useState(false);
  const [email, setEmail] = useState('');
  const [bankName, setBankName] = useState('');

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleCartCheckout = (e) => {
    e.preventDefault();
    if (!email || !bankName) {
      alert("Vui lòng điền thông tin thanh toán!");
      return;
    }
    alert("thanh toán thành công");
    onClearCart();
    setIsCheckout(false);
    setView('home'); 
  };

  // Giao diện khi giỏ hàng trống (cũng được áp ảnh nền đồng bộ)
  if (cartItems.length === 0) {
    return (
      <div style={{ 
        padding: '80px 20px', 
        textAlign: 'center', 
        backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 27, 75, 0.85)), url("/assets/Giohang.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: 'calc(100vh - 160px)', 
        color: 'white', 
        fontFamily: "'Montserrat', 'Inter', sans-serif",
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <h3 style={{ fontSize: '30px', fontWeight: '800', marginBottom: '20px' }}>GIỎ HÀNG CỦA BẠN ĐANG TRỐNG!</h3>
        <button 
          onClick={() => setView('home')} 
          style={{ padding: '14px 35px', backgroundColor: '#00f2fe', color: '#1e1b4b', border: 'none', borderRadius: '10px', fontWeight: '800', fontSize: '16px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0, 242, 254, 0.4)' }}
        >
          QUAY LẠI TRANG CHỦ MUA SẮM
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '60px 20px', 
      // 1. ĐÃ THAY ẢNH BACKGROUND CHO TOÀN BỘ PHẦN GIỎ HÀNG ĐỒNG BỘ TRANG CHỦ
      backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 27, 75, 0.85)), url("/assets/Giohang.jpeg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: 'calc(100vh - 160px)', 
      color: 'white', 
      fontFamily: "'Montserrat', 'Inter', 'Segoe UI', sans-serif",
      boxSizing: 'border-box'
    }}>
      
      {/* Khung chứa danh sách giỏ hàng màu kính mờ */}
      <div style={{ 
        maxWidth: '850px', 
        margin: '0 auto', 
        backgroundColor: 'rgba(255, 255, 255, 0.06)', 
        padding: '45px', 
        borderRadius: '20px', 
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: '0 15px 35px rgba(0,0,0,0.4)'
      }}>
        <h3 style={{ fontSize: '32px', fontWeight: '900', marginBottom: '35px', borderBottom: '2px solid rgba(255, 255, 255, 0.1)', paddingBottom: '20px', letterSpacing: '1px' }}>
          🛒 GIỎ HÀNG CỦA BẠN
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {cartItems.map((item, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', paddingBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                <img src={item.image} alt={item.name} style={{ width: '100px', height: '65px', objectFit: 'cover', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }} />
                <span style={{ fontSize: '21px', fontWeight: '700', letterSpacing: '0.5px' }}>{item.name}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                <span style={{ color: '#00f2fe', fontSize: '21px', fontWeight: '800' }}>
                  {item.price === 0 ? "FREE" : `${item.price.toLocaleString()} đ`}
                </span>
                <button 
                  onClick={() => onRemoveFromCart(index)} 
                  style={{ color: 'white', backgroundColor: '#ef4444', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: '700', fontSize: '15px', cursor: 'pointer', boxShadow: '0 4px 10px rgba(239, 68, 68, 0.2)' }}
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '45px', textAlign: 'right' }}>
          <h4 style={{ fontSize: '24px', fontWeight: '700', margin: 0 }}>
            Tổng chi phí: <span style={{ color: '#ef4444', fontSize: '32px', fontWeight: '900', marginLeft: '15px' }}>{totalPrice.toLocaleString()} đ</span>
          </h4>
          <button 
            onClick={() => setIsCheckout(true)} 
            style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '16px 40px', borderRadius: '10px', fontSize: '18px', fontWeight: '800', cursor: 'pointer', marginTop: '25px', boxShadow: '0 6px 20px rgba(40, 167, 69, 0.4)', letterSpacing: '0.5px' }}
          >
            TIẾN HÀNH THANH TOÁN
          </button>
        </div>
      </div>

      {/* ================= 2. POPUP FORM THANH TOÁN GIỎ HÀNG ĐÃ ĐƯỢC LÀM BLUR MỜ KÍNH XỊN SÒ ================= */}
      {isCheckout && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
          backgroundColor: 'rgba(15, 23, 42, 0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000,
          backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)' // Kích hoạt hiệu ứng Blur nền kính trong suốt
        }}>
          <div style={{ 
            backgroundColor: 'rgba(15, 23, 42, 0.75)', // Chuyển sang nền tối mờ kính
            color: '#ffffff', 
            padding: '40px 45px', 
            borderRadius: '24px', 
            maxWidth: '480px', 
            width: '90%', 
            position: 'relative',
            boxShadow: '0 25px 50px rgba(0,0,0,0.6)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxSizing: 'border-box'
          }}>
            <h3 style={{ textAlign: 'center', fontSize: '28px', fontWeight: '900', color: '#00f2fe', marginBottom: '25px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              📋 THANH TOÁN GIỎ HÀNG
            </h3>
            
            <form onSubmit={handleCartCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Trường Email kèm Icon */}
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontSize: '20px' }}>✉️</span>
                <input 
                  type="email" 
                  placeholder="Nhập Email nhận code các tựa game" 
                  required 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  style={{ 
                    width: '100%', 
                    padding: '16px 14px 16px 54px', 
                    borderRadius: '10px', 
                    border: '1px solid rgba(255,255,255,0.2)', 
                    fontSize: '16px', 
                    outline: 'none',
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    fontWeight: '500',
                    boxSizing: 'border-box',
                    fontFamily: "'Montserrat', sans-serif"
                  }} 
                />
              </div>

              {/* Trường Tên ngân hàng kèm Icon */}
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontSize: '20px' }}>🏛️</span>
                <input 
                  type="text" 
                  placeholder="Tên ngân hàng thực hiện chuyển khoản" 
                  required 
                  value={bankName} 
                  onChange={e => setBankName(e.target.value)} 
                  style={{ 
                    width: '100%', 
                    padding: '16px 14px 16px 54px', 
                    borderRadius: '10px', 
                    border: '1px solid rgba(255,255,255,0.2)', 
                    fontSize: '16px', 
                    outline: 'none',
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    fontWeight: '500',
                    boxSizing: 'border-box',
                    fontFamily: "'Montserrat', sans-serif"
                  }} 
                />
              </div>

              {/* Tổng chi phí hiển thị to rõ giữa bảng */}
              <p style={{ textAlign: 'center', color: '#ef4444', fontSize: '26px', fontWeight: '900', margin: '10px 0 0 0' }}>
                Tổng thanh toán: {totalPrice.toLocaleString()} đ
              </p>

              <button 
                type="submit" 
                style={{ 
                  backgroundColor: '#28a745', 
                  color: 'white', 
                  border: 'none', 
                  padding: '16px', 
                  borderRadius: '10px', 
                  cursor: 'pointer', 
                  fontSize: '18px', 
                  fontWeight: '800', 
                  marginTop: '10px',
                  boxShadow: '0 4px 15px rgba(40, 167, 69, 0.4)',
                  letterSpacing: '0.5px',
                  fontFamily: "'Montserrat', sans-serif"
                }}
              >
                XÁC NHẬN MUA TẤT CẢ
              </button>
            </form>
            
            {/* Nút đóng X phong cách kính mờ */}
            <button onClick={() => setIsCheckout(false)} style={{ position: 'absolute', top: '20px', right: '20px', cursor: 'pointer', background: 'rgba(255,255,255,0.1)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', fontSize: '18px', fontWeight: '800', color: 'white' }}>X</button>
          </div>
        </div>
      )}
      
    </div>
  );
}

export default Cart;