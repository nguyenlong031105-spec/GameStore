import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';
import Auth from './components/Auth';
import GameList from './components/GameList';
import Cart from './components/Cart';
import './App.css';

function App() {
  const [view, setView] = useState('home'); // Quản lý xem trang: 'home' hoặc 'cart'
  const [user, setUser] = useState(null); // Trạng thái đăng nhập của người dùng
  const [games, setGames] = useState([]); // Danh sách game từ server fake
  const [cartItems, setCartItems] = useState([]); // Giỏ hàng

  // Lấy dữ liệu game từ server fake
  useEffect(() => {
    if (user) {
      axios.get('http://localhost:9999/games')
        .then(response => setGames(response.data))
        .catch(error => console.error("Lỗi lấy danh sách game:", error));
    }
  }, [user]); // Chỉ lấy dữ liệu khi user đã đăng nhập thành công

  // Xử lý khi Đăng nhập thành công
  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setView('home'); // Mở khóa và chuyển thẳng vào trang chủ hiển thị game
  };

  // Xử lý Đăng xuất
  const handleLogout = () => {
    setUser(null);
    setCartItems([]);
  };

  // Thêm sản phẩm vào giỏ hàng
  const handleAddToCart = (game) => {
    setCartItems([...cartItems, game]);
    alert("Đã thêm vào giỏ hàng thành công");
  };

  // Xóa sản phẩm khỏi giỏ hàng
  const handleRemoveFromCart = (indexToRemove) => {
    const updatedCart = cartItems.filter((_, index) => index !== indexToRemove);
    setCartItems(updatedCart);
  };

  // Xóa sạch giỏ hàng sau khi thanh toán
  const handleClearCart = () => {
    setCartItems([]);
  };

  // --- KIỂM TRA ĐĂNG NHẬP (BẢO MẬT) ---
  // Nếu chưa có user đăng nhập, CHỈ hiển thị duy nhất form Auth (Đăng nhập / Đăng ký)
  if (!user) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
        <Auth onAuthSuccess={handleAuthSuccess} />
      </div>
    );
  }

  // --- GIAO DIỆN SAU KHI ĐÃ ĐĂNG NHẬP THÀNH CÔNG ---
  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header chỉ xuất hiện khi đã đăng nhập */}
      <Header 
        user={user} 
        onLogout={handleLogout} 
        cartCount={cartItems.length} 
        setView={setView} 
      />

      <main style={{ flex: 1 }}>
        {view === 'home' && (
          <GameList 
            games={games} 
            onAddToCart={handleAddToCart} 
            setView={setView}
            cartCount={cartItems.length}
          />
        )}
        
        {view === 'cart' && (
          <Cart 
            cartItems={cartItems} 
            onRemoveFromCart={handleRemoveFromCart} 
            onClearCart={handleClearCart}
            setView={setView}
          />
        )}
      </main>

      {/* Footer chỉ xuất hiện khi đã đăng nhập */}
      <Footer />
    </div>
  );
}

export default App;