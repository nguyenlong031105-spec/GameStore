import React, { useState } from 'react';
import Cart from './components/Cart';

// Dữ liệu game giả lập để thêm vào giỏ
const sampleGames = [
  {
    id: '1',
    name: 'Liên Quân Mobile',
    price: 100000,
    image: '/assets/game/lienquan.png',
  },
  {
    id: '2',
    name: 'PUBG Mobile',
    price: 120000,
    image: '/assets/game/PUBGmobile.avif',
  },
  {
    id: '3',
    name: 'Liên Minh Huyền Thoại',
    price: 0,
    image: '/assets/game/lol.jpg',
  },
  {
    id: '4',
    name: 'Grand Theft Auto V',
    price: 220000,
    image: '/assets/game/GTAV.jpg',
  },
  {
    id: '5',
    name: 'Valorant',
    price: 0,
    image: '/assets/game/valorant.png',
  },
];

function App() {
  const [view, setView] = useState('home');
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (game) => {
    setCartItems((prev) => [...prev, game]);
  };

  const handleRemoveFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Màn hình chọn game để thêm vào giỏ
  if (view === 'home') {
    return (
      <div style={{
        minHeight: '100vh',
        width: '100%',
        backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 27, 75, 0.85)), url("/assets/Giohang.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        fontFamily: "'Montserrat', 'Inter', sans-serif",
        padding: '40px 20px',
        boxSizing: 'border-box',
        color: 'white'
      }}>
        <h1 style={{
          color: '#00f2fe', fontWeight: '900', textAlign: 'center',
          fontSize: '28px', letterSpacing: '1.5px', marginBottom: '10px',
          textTransform: 'uppercase'
        }}>
          🛒 DEMO — Cart.jsx
        </h1>
        <p style={{ color: '#64748b', textAlign: 'center', marginBottom: '10px', fontSize: '14px' }}>
          Phần của Nguyễn Đức Vỹ — Thêm game vào giỏ rồi bấm xem giỏ hàng
        </p>

        {/* Nút xem giỏ hàng */}
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <button
            onClick={() => setView('cart')}
            style={{
              backgroundColor: '#6d28d9', color: 'white', border: 'none',
              padding: '12px 30px', borderRadius: '10px', fontWeight: '800',
              fontSize: '15px', cursor: 'pointer', fontFamily: "'Montserrat', sans-serif",
              boxShadow: '0 4px 15px rgba(109, 40, 217, 0.4)'
            }}
          >
            🛒 Xem giỏ hàng ({cartItems.length})
          </button>
        </div>

        {/* Danh sách game */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '20px',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {sampleGames.map((game) => (
            <div key={game.id} style={{
              backgroundColor: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '16px', padding: '20px',
              textAlign: 'center'
            }}>
              <img
                src={game.image} alt={game.name}
                style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '10px', backgroundColor: '#1e293b', marginBottom: '14px' }}
              />
              <h4 style={{ color: '#f8fafc', fontWeight: '800', fontSize: '14px', margin: '0 0 8px 0' }}>{game.name}</h4>
              <p style={{ color: '#00f2fe', fontWeight: '900', fontSize: '15px', margin: '0 0 14px 0' }}>
                {game.price === 0 ? 'FREE' : `${game.price.toLocaleString()} đ`}
              </p>
              <button
                onClick={() => handleAddToCart(game)}
                style={{
                  width: '100%', padding: '10px', backgroundColor: '#ffb703',
                  color: '#023047', border: 'none', borderRadius: '8px',
                  fontWeight: '800', fontSize: '13px', cursor: 'pointer',
                  fontFamily: "'Montserrat', sans-serif"
                }}
              >
                + Thêm vào giỏ
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Màn hình giỏ hàng
  return (
    <Cart
      cartItems={cartItems}
      onRemoveFromCart={handleRemoveFromCart}
      onClearCart={handleClearCart}
      setView={setView}
    />
  );
}

export default App;
