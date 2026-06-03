import React, { useState } from 'react';

function GameList({ games, onAddToCart, setView, cartCount }) {
  const [selectedGame, setSelectedGame] = useState(null); 
  const [checkoutGame, setCheckoutGame] = useState(null); 
  const [email, setEmail] = useState('');
  const [bankName, setBankName] = useState('');

  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!email || !bankName) {
      alert("Vui lòng điền đầy đủ thông tin thanh toán!");
      return;
    }
    alert("thanh toán thành công");
    setCheckoutGame(null);
    setEmail('');
    setBankName('');
  };

  const filteredGames = games.filter(game => {
    const matchCategory = filterCategory === 'all' || game.category === filterCategory;
    let matchType = true;
    if (filterType === 'free') matchType = game.isFree === true;
    if (filterType === 'sale') matchType = game.isSale === true;
    return matchCategory && matchType;
  });

  return (
    <div style={{ 
      padding: '40px 20px 100px 20px', 
      fontFamily: "'Montserrat', 'Inter', 'Segoe UI', sans-serif",
      backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 27, 75, 0.85)), url("/assets/2.jpeg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      minHeight: 'calc(100vh - 160px)',
      color: '#f8fafc',
      boxSizing: 'border-box'
    }}>
      
      {/* THANH BỘ LỌC ĐỒNG BỘ */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto 50px auto',
        backgroundColor: 'rgba(255, 255, 255, 0.08)', 
        padding: '25px 35px',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '25px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ fontWeight: '800', fontSize: '18px', color: '#00f2fe', letterSpacing: '0.5px' }}>📁 THỂ LOẠI:</span>
          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{ 
              padding: '12px 15px', 
              borderRadius: '10px', 
              border: '1px solid rgba(255,255,255,0.2)', 
              backgroundColor: '#0f172a', 
              color: 'white', 
              fontWeight: '700', 
              fontSize: '16px', 
              outline: 'none', 
              cursor: 'pointer',
              fontFamily: "'Montserrat', 'Inter', sans-serif",
              textAlign: 'left',
              textIndent: '5px'
            }}
          >
            <option value="all">🎮 Tất Cả Các Game</option>
            <option value="hanhdong">💥 Game Hành Động</option>
            <option value="chienthuat">🧠 Game Chiến Thuật</option>
            <option value="thethao">⚽ Game Thể Thao</option>
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button 
            onClick={() => setFilterType('all')}
            style={{ padding: '12px 24px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontWeight: '800', fontSize: '15px', fontFamily: "'Montserrat', sans-serif", backgroundColor: filterType === 'all' ? '#6d28d9' : 'rgba(255,255,255,0.1)', color: 'white' }}
          >
            Tất cả game
          </button>
          <button 
            onClick={() => setFilterType('free')}
            style={{ padding: '12px 24px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontWeight: '800', fontSize: '15px', fontFamily: "'Montserrat', sans-serif", backgroundColor: filterType === 'free' ? '#28a745' : 'white', color: filterType === 'free' ? 'white' : '#1e1b4b' }}
          >
            🎁 Game Miễn Phí
          </button>
          <button 
            onClick={() => setFilterType('sale')}
            style={{ padding: '12px 24px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontWeight: '800', fontSize: '15px', fontFamily: "'Montserrat', sans-serif", backgroundColor: filterType === 'sale' ? '#ef4444' : 'white', color: filterType === 'sale' ? 'white' : '#1e1b4b' }}
          >
            🔥 Đang Giảm Giá
          </button>
        </div>
      </div>

      {/* DANH SÁCH GAME */}
      <h3 style={{ textAlign: 'center', fontSize: '38px', fontWeight: '900', marginBottom: '45px', textTransform: 'uppercase', letterSpacing: '2px' }}>
        🎯 DANH SÁCH SẢN PHẨM ({filteredGames.length})
      </h3>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', 
        gap: '40px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {filteredGames.map(game => (
          <div key={game.id} style={{ 
            border: '1px solid rgba(255, 255, 255, 0.12)', 
            padding: '25px', 
            borderRadius: '20px', 
            textAlign: 'center', 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {game.isFree ? (
              <span style={{ position: 'absolute', top: '35px', left: '35px', backgroundColor: '#28a745', color: 'white', padding: '6px 14px', borderRadius: '8px', fontSize: '13px', fontWeight: '800', zIndex: 2 }}>MIỄN PHÍ</span>
            ) : game.isSale ? (
              <span style={{ position: 'absolute', top: '35px', left: '35px', backgroundColor: '#ef4444', color: 'white', padding: '6px 14px', borderRadius: '8px', fontSize: '13px', fontWeight: '800', zIndex: 2 }}>GIẢM GIÁ</span>
            ) : null}

            <img src={game.image} alt={game.name} style={{ width: '100%', height: '210px', objectFit: 'cover', borderRadius: '14px', backgroundColor: '#0f172a' }} />
            <h4 style={{ fontSize: '24px', margin: '22px 0 12px 0', fontWeight: '800' }}>{game.name}</h4>
            
            <div style={{ marginBottom: '25px' }}>
              {game.isFree ? (
                <p style={{ color: '#28a745', fontSize: '24px', fontWeight: '900', margin: 0 }}>FREE (Miễn phí)</p>
              ) : game.isSale ? (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#94a3b8', textDecoration: 'line-through', fontSize: '18px' }}>{game.originalPrice.toLocaleString()}đ</span>
                  <span style={{ color: '#00f2fe', fontSize: '24px', fontWeight: '900' }}>{game.price.toLocaleString()} đ</span>
                </div>
              ) : (
                <p style={{ color: '#00f2fe', fontSize: '24px', fontWeight: '900', margin: 0 }}>{game.price.toLocaleString()} đ</p>
              )}
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: 'auto' }}>
              <button onClick={() => setSelectedGame(game)} style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', color: 'white', border: '1px solid rgba(255, 255, 255, 0.2)', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}>🔍 Chi tiết sản phẩm</button>
              <button onClick={() => onAddToCart(game)} style={{ backgroundColor: '#ffb703', color: '#023047', border: 'none', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: '800', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}><span>🛒</span> Thêm vào giỏ hàng</button>
              <button onClick={() => setCheckoutGame(game)} style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: '800', cursor: 'pointer' }}>💳 Mua ngay lập tức</button>
            </div>
          </div>
        ))}
      </div>

      {/* POPUP CHI TIẾT GAME (BLUR KÍNH) */}
      {selectedGame && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
          backgroundColor: 'rgba(15, 23, 42, 0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000,
          backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)'
        }}>
          <div style={{ 
            backgroundColor: 'rgba(15, 23, 42, 0.75)', color: '#ffffff', padding: '40px', borderRadius: '24px', 
            maxWidth: '600px', width: '90%', position: 'relative', textAlign: 'left', 
            boxShadow: '0 25px 50px rgba(0,0,0,0.6)', border: '1px solid rgba(255, 255, 255, 0.15)',
            maxHeight: '90vh', overflowY: 'auto', boxSizing: 'border-box'
          }}>
            <h3 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '20px', color: '#00f2fe', textTransform: 'uppercase', textAlign: 'center' }}>⚙️ CHI TIẾT SẢN PHẨM</h3>
            <img src={selectedGame.image} alt={selectedGame.name} style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '14px', marginBottom: '25px', border: '1px solid rgba(255,255,255,0.1)' }} />
            <h4 style={{ fontSize: '28px', fontWeight: '900', margin: '0 0 15px 0' }}>{selectedGame.name}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '16px', color: '#cbd5e1', lineHeight: '1.6' }}>
              <p style={{ margin: 0 }}><b>📝 Mô tả game:</b> {selectedGame.description}</p>
              <p style={{ margin: 0 }}><b>🏢 Nhà phát triển:</b> <span style={{ color: '#ffffff', fontWeight: '600' }}>{selectedGame.developer || 'Đang cập nhật'}</span></p>
              <p style={{ margin: 0 }}><b>⭐ Đánh giá hệ thống:</b> <span style={{ color: '#ffb703', fontWeight: '700' }}>{selectedGame.rating || '4.5 / 5 ⭐'}</span></p>
              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '15px', borderRadius: '10px', marginTop: '10px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <span style={{ color: '#a78bfa', fontWeight: '800', display: 'block', marginBottom: '5px', fontSize: '15px' }}>🖥️ CẤU HÌNH YÊU CẦU:</span>
                <span style={{ fontSize: '15px', color: '#e2e8f0' }}>{selectedGame.requirement}</span>
              </div>
            </div>
            <p style={{ color: '#ef4444', fontSize: '28px', fontWeight: '900', margin: '25px 0 15px 0', textAlign: 'center' }}>
              Giá bán: {selectedGame.isFree ? "MIỄN PHÍ" : `${selectedGame.price.toLocaleString()} đ`}
            </p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              <button onClick={() => { onAddToCart(selectedGame); setSelectedGame(null); }} style={{ backgroundColor: '#ffb703', color: '#023047', padding: '14px 30px', border: 'none', borderRadius: '10px', fontSize: '16px', fontWeight: '800', cursor: 'pointer' }}>🛒 Thêm vào giỏ</button>
              <button onClick={() => { setCheckoutGame(selectedGame); setSelectedGame(null); }} style={{ backgroundColor: '#28a745', color: 'white', padding: '14px 30px', border: 'none', borderRadius: '10px', fontSize: '16px', fontWeight: '800', cursor: 'pointer' }}>Mua ngay</button>
            </div>
            <button onClick={() => setSelectedGame(null)} style={{ position: 'absolute', top: '20px', right: '20px', cursor: 'pointer', background: 'rgba(255,255,255,0.1)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', fontSize: '18px', fontWeight: '800', color: 'white' }}>X</button>
          </div>
        </div>
      )}

      {/* ================= POPUP FORM THANH TOÁN (ĐÃ ĐỔI SANG PHONG CÁCH BLUR KÍNH TRONG SUỐT) ================= */}
      {checkoutGame && (
        <div style={{ 
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
          backgroundColor: 'rgba(15, 23, 42, 0.4)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000,
          backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)' // Hiệu ứng mờ nền kính
        }}>
          <div style={{ 
            backgroundColor: 'rgba(15, 23, 42, 0.75)', // Nền tối mờ kính tương tự trang đăng nhập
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
            <h3 style={{ textAlign: 'center', fontSize: '28px', fontWeight: '900', color: '#00f2fe', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>💳 THANH TOÁN ĐƠN HÀNG</h3>
            <p style={{ textAlign: 'center', fontSize: '17px', color: '#cbd5e1', marginBottom: '30px', fontWeight: '500' }}>
              Sản phẩm đặt mua: <b style={{ color: '#ffb703', fontSize: '19px' }}>{checkoutGame.name}</b>
            </p>
            
            <form onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Ô nhập Email */}
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontSize: '20px' }}>✉️</span>
                <input 
                  type="email" 
                  placeholder="Nhập Email để nhận mã kích hoạt game" 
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

              {/* Ô nhập Tên ngân hàng */}
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', fontSize: '20px' }}>🏛️</span>
                <input 
                  type="text" 
                  placeholder="Tên ngân hàng thanh toán (MB, VCB...)" 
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

              <p style={{ textAlign: 'center', color: '#ef4444', fontSize: '24px', fontWeight: '900', margin: '10px 0 0 0' }}>
                Tổng tiền: {checkoutGame.isFree ? "FREE" : `${checkoutGame.price.toLocaleString()} đ`}
              </p>

              {/* Nút thanh toán rực rỡ */}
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
                XÁC NHẬN MUA NGAY
              </button>
            </form>
            
            {/* Nút đóng X mờ kính */}
            <button onClick={() => setCheckoutGame(null)} style={{ position: 'absolute', top: '20px', right: '20px', cursor: 'pointer', background: 'rgba(255,255,255,0.1)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', fontSize: '18px', fontWeight: '800', color: 'white' }}>X</button>
          </div>
        </div>
      )}

      {/* NÚT GIỎ HÀNG NỔI */}
      <button 
        onClick={() => setView('cart')}
        style={{
          position: 'fixed', bottom: '40px', right: '40px', width: '75px', height: '75px', borderRadius: '50%',
          backgroundColor: '#ffb703', border: 'none', boxShadow: '0 8px 30px rgba(255, 183, 3, 0.6)',
          cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 999, fontSize: '32px',
          transition: 'transform 0.1s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        🛒
        {cartCount > 0 && (
          <span style={{
            position: 'absolute', top: '-5px', right: '-5px', backgroundColor: '#ef4444', color: 'white',
            borderRadius: '50%', padding: '4px 10px', fontSize: '14px', fontWeight: '900', boxShadow: '0 2px 5px rgba(0,0,0,0.3)'
          }}>
            {cartCount}
          </span>
        )}
      </button>

    </div>
  );
}

export default GameList;