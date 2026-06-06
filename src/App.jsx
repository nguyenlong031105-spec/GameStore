import React, { useState } from "react";
import GameDetail from "./components/GameDetail";

const sampleGames = [
  {
    id: "1",
    name: "Liên Quân Mobile",
    price: 100000,
    originalPrice: 100000,
    isFree: false,
    isSale: false,
    category: "chienthuat",
    image: "/assets/game/lienquan.png",
    description: "Trận chiến MOBA 5v5 kịch tính di động cực hot hiện nay với hàng trăm vị tướng.",
    developer: "Garena / Timi Studio",
    rating: "4.5 / 5 ⭐",
    requirement: "Android 5.0 trở lên / iOS 10.0 trở lên, RAM tối thiểu 3GB",
  },
  {
    id: "2",
    name: "PUBG Mobile",
    price: 120000,
    originalPrice: 150000,
    isFree: false,
    isSale: true,
    category: "hanhdong",
    image: "/assets/game/PUBGmobile.avif",
    description: "Game bắn súng sinh tồn đỉnh cao, nhảy dù, nhặt súng và trở thành người sống sót cuối cùng.",
    developer: "Tencent Games / LightSpeed",
    rating: "4.6 / 5 ⭐",
    requirement: "RAM tối thiểu 4GB, Bộ nhớ trống ít nhất 5GB",
  },
  {
    id: "3",
    name: "Liên Minh Huyền Thoại",
    price: 0,
    originalPrice: 0,
    isFree: true,
    isSale: false,
    category: "chienthuat",
    image: "/assets/game/lol.jpg",
    description: "Huyền thoại MOBA trên máy tính cá nhân, chiến thuật đồng đội và kỹ năng thượng thừa.",
    developer: "Riot Games / VNG Games",
    rating: "4.8 / 5 ⭐",
    requirement: "Windows 10 64-bit, CPU Intel i3, RAM 8GB, Card đồ họa GTX 660",
  },
  {
    id: "4",
    name: "Grand Theft Auto V",
    price: 220000,
    originalPrice: 450000,
    isFree: false,
    isSale: true,
    category: "hanhdong",
    image: "/assets/game/GTAV.jpg",
    description: "Khám phá thế giới mở rộng lớn Los Santos cùng những phi vụ tội phạm thế kỷ đầy kịch tính.",
    developer: "Rockstar Games",
    rating: "4.9 / 5 ⭐",
    requirement: "Intel Core i5 3470, RAM 8GB, Card đồ họa GTX 660 2GB, Ổ cứng trống 100GB",
  },
  {
    id: "5",
    name: "Valorant",
    price: 0,
    originalPrice: 0,
    isFree: true,
    isSale: false,
    category: "hanhdong",
    image: "/assets/game/valorant.png",
    description: "Game bắn súng tactical góc nhìn thứ nhất kết hợp kỹ năng đặc vụ đặc sắc độc nhất vô nhị.",
    developer: "Riot Games",
    rating: "4.7 / 5 ⭐",
    requirement: "Intel i3-4150, RAM 4GB, Card đồ họa GeForce GT 730",
  },
];

function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [log, setLog] = useState([]);

  const handleAddToCart = (game) => {
    setLog((prev) => [`🛒 Đã thêm "${game.name}" vào giỏ hàng`, ...prev]);
    setSelectedGame(null);
  };

  const handleCheckout = (game) => {
    setLog((prev) => [`💳 Đã bấm Mua ngay "${game.name}"`, ...prev]);
    setSelectedGame(null);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        backgroundImage: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 27, 75, 0.85)), url("/assets/background.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        fontFamily: "'Montserrat', 'Inter', sans-serif",
        padding: '40px 20px',
        boxSizing: 'border-box',
      }}
    >
      <h1
        style={{
          color: '#00f2fe',
          fontWeight: '900',
          textAlign: 'center',
          fontSize: '28px',
          letterSpacing: '1.5px',
          marginBottom: '10px',
          textTransform: 'uppercase',
        }}
      >
        🎮 DEMO — GameDetail.jsx
      </h1>
      <p
        style={{
          color: '#64748b',
          textAlign: 'center',
          marginBottom: '40px',
          fontSize: '14px',
        }}
      >
        Phần của Nguyễn Văn Long — Bấm vào game để xem chi tiết
      </p>

      {/* DANH SÁCH GAME */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '20px',
          maxWidth: '1100px',
          margin: '0 auto 40px auto',
        }}
      >
        {sampleGames.map((game) => (
          <div
            key={game.id}
            onClick={() => setSelectedGame(game)}
            style={{
              backgroundColor: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '16px',
              padding: '20px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              textAlign: 'center',
              position: 'relative',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.border = '1px solid #6d28d9')}
            onMouseLeave={(e) => (e.currentTarget.style.border = '1px solid rgba(255,255,255,0.12)')}
          >
            {game.isFree && (
              <span style={{ position: 'absolute', top: '14px', left: '14px', backgroundColor: '#28a745', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '800' }}>
                MIỄN PHÍ
              </span>
            )}
            {game.isSale && (
              <span style={{ position: 'absolute', top: '14px', left: '14px', backgroundColor: '#ef4444', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '800' }}>
                GIẢM GIÁ
              </span>
            )}
            <img
              src={game.image}
              alt={game.name}
              style={{ width: '100%', height: '130px', objectFit: 'cover', borderRadius: '10px', backgroundColor: '#1e293b', marginBottom: '14px' }}
            />
            <h4 style={{ color: '#f8fafc', fontWeight: '800', fontSize: '15px', margin: '0 0 8px 0' }}>
              {game.name}
            </h4>
            <p style={{ color: '#00f2fe', fontWeight: '900', fontSize: '16px', margin: 0 }}>
              {game.isFree ? 'FREE' : `${game.price.toLocaleString()} đ`}
            </p>
          </div>
        ))}
      </div>

      {/* LOG HÀNH ĐỘNG */}
      {log.length > 0 && (
        <div
          style={{
            maxWidth: '600px',
            margin: '0 auto 40px auto',
            backgroundColor: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            padding: '20px 25px',
          }}
        >
          <p style={{ color: '#a78bfa', fontWeight: '800', margin: '0 0 12px 0', fontSize: '13px' }}>
            📋 LOG HÀNH ĐỘNG:
          </p>
          {log.map((entry, i) => (
            <p key={i} style={{ color: '#e2e8f0', margin: '6px 0', fontSize: '14px' }}>
              {entry}
            </p>
          ))}
        </div>
      )}

      {/* GAMEDETAIL POPUP */}
      {selectedGame && (
        <GameDetail
          game={selectedGame}
          onClose={() => setSelectedGame(null)}
          onAddToCart={handleAddToCart}
          onCheckout={handleCheckout}
        />
      )}
    </div>
  );
}

export default App;