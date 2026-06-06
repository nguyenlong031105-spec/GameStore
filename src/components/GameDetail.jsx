import React, { useState } from 'react';

function GameDetail({ game, onClose, onAddToCart, onCheckout }) {
  const [activeTab, setActiveTab] = useState('chitiet');
  const [reviews, setReviews] = useState([
    { id: 1, user: 'admin', star: 5, content: 'Game hay tuyệt vời, đồ họa đỉnh cao!', date: '2025-01-10' },
    { id: 2, user: 'longnguyen', star: 4, content: 'Khá ổn, chơi được. Hơi tốn máy một chút.', date: '2025-02-15' },
  ]);
  const [newComment, setNewComment] = useState('');
  const [newStar, setNewStar] = useState(5);
  const [commentUser, setCommentUser] = useState('');

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !commentUser.trim()) {
      alert('Vui lòng nhập tên và nội dung bình luận!');
      return;
    }
    const newReview = {
      id: Date.now(),
      user: commentUser,
      star: newStar,
      content: newComment,
      date: new Date().toISOString().split('T')[0],
    };
    setReviews([...reviews, newReview]);
    setNewComment('');
    setCommentUser('');
    setNewStar(5);
    alert('Đã gửi bình luận thành công!');
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.star, 0) / reviews.length).toFixed(1)
    : 0;

  const starCounts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.star === star).length,
    percent: reviews.length > 0
      ? Math.round((reviews.filter(r => r.star === star).length / reviews.length) * 100)
      : 0,
  }));

  const tabStyle = (tab) => ({
    padding: '12px 28px',
    border: 'none',
    borderRadius: '10px 10px 0 0',
    cursor: 'pointer',
    fontWeight: '800',
    fontSize: '15px',
    fontFamily: "'Montserrat', sans-serif",
    transition: 'all 0.2s',
    backgroundColor: activeTab === tab ? '#6d28d9' : 'rgba(255,255,255,0.08)',
    color: activeTab === tab ? 'white' : '#94a3b8',
    borderBottom: activeTab === tab ? '3px solid #00f2fe' : '3px solid transparent',
  });

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(15, 23, 42, 0.5)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000,
      backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)'
    }}>
      <div style={{
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        color: '#ffffff',
        borderRadius: '24px',
        maxWidth: '680px',
        width: '92%',
        position: 'relative',
        boxShadow: '0 25px 60px rgba(0,0,0,0.7)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxSizing: 'border-box',
        fontFamily: "'Montserrat', 'Inter', sans-serif"
      }}>

        {/* HEADER POPUP */}
        <div style={{ padding: '30px 35px 0 35px' }}>
          <h3 style={{
            fontSize: '24px', fontWeight: '900', color: '#00f2fe',
            textTransform: 'uppercase', textAlign: 'center',
            margin: '0 0 20px 0', letterSpacing: '1px'
          }}>
            🎮 {game.name}
          </h3>

          {/* TABS */}
          <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: '0' }}>
            <button style={tabStyle('chitiet')} onClick={() => setActiveTab('chitiet')}>
              📋 Chi tiết
            </button>
            <button style={tabStyle('danhgia')} onClick={() => setActiveTab('danhgia')}>
              ⭐ Đánh giá
            </button>
            <button style={tabStyle('binhluan')} onClick={() => setActiveTab('binhluan')}>
              💬 Bình luận
            </button>
          </div>
        </div>

        {/* NỘI DUNG TAB */}
        <div style={{ padding: '25px 35px 35px 35px' }}>

          {/* ===== TAB 1: CHI TIẾT ===== */}
          {activeTab === 'chitiet' && (
            <div>
              <img
                src={game.image} alt={game.name}
                style={{ width: '100%', height: '230px', objectFit: 'cover', borderRadius: '14px', marginBottom: '22px', border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '13px', fontSize: '16px', color: '#cbd5e1', lineHeight: '1.7' }}>
                <p style={{ margin: 0 }}><b style={{ color: '#a78bfa' }}>📝 Mô tả:</b> {game.description}</p>
                <p style={{ margin: 0 }}><b style={{ color: '#a78bfa' }}>🏢 Nhà phát triển:</b> <span style={{ color: '#ffffff', fontWeight: '600' }}>{game.developer || 'Đang cập nhật'}</span></p>
                <p style={{ margin: 0 }}><b style={{ color: '#a78bfa' }}>🏷️ Thể loại:</b> <span style={{ color: '#ffffff', fontWeight: '600', textTransform: 'capitalize' }}>{game.category}</span></p>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '14px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <span style={{ color: '#a78bfa', fontWeight: '800', display: 'block', marginBottom: '6px' }}>🖥️ CẤU HÌNH YÊU CẦU:</span>
                  <span style={{ fontSize: '15px', color: '#e2e8f0' }}>{game.requirement}</span>
                </div>
              </div>
              <p style={{ color: '#ef4444', fontSize: '26px', fontWeight: '900', margin: '22px 0 18px 0', textAlign: 'center' }}>
                Giá: {game.isFree ? 'MIỄN PHÍ' : `${game.price.toLocaleString()} đ`}
              </p>
              <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
                <button
                  onClick={() => { onAddToCart(game); onClose(); }}
                  style={{ backgroundColor: '#ffb703', color: '#023047', padding: '14px 30px', border: 'none', borderRadius: '10px', fontSize: '16px', fontWeight: '800', cursor: 'pointer' }}
                >🛒 Thêm vào giỏ</button>
                <button
                  onClick={() => { onCheckout(game); onClose(); }}
                  style={{ backgroundColor: '#28a745', color: 'white', padding: '14px 30px', border: 'none', borderRadius: '10px', fontSize: '16px', fontWeight: '800', cursor: 'pointer' }}
                >💳 Mua ngay</button>
              </div>
            </div>
          )}

          {/* ===== TAB 2: ĐÁNH GIÁ ===== */}
          {activeTab === 'danhgia' && (
            <div>
              {/* Tổng quan đánh giá */}
              <div style={{
                display: 'flex', gap: '30px', alignItems: 'center',
                backgroundColor: 'rgba(255,255,255,0.05)', padding: '25px',
                borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '25px'
              }}>
                <div style={{ textAlign: 'center', minWidth: '100px' }}>
                  <div style={{ fontSize: '52px', fontWeight: '900', color: '#ffb703', lineHeight: 1 }}>{avgRating}</div>
                  <div style={{ fontSize: '22px', marginTop: '6px' }}>{'⭐'.repeat(Math.round(avgRating))}</div>
                  <div style={{ fontSize: '13px', color: '#94a3b8', marginTop: '6px' }}>{reviews.length} đánh giá</div>
                </div>
                <div style={{ flex: 1 }}>
                  {starCounts.map(({ star, count, percent }) => (
                    <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '13px', color: '#94a3b8', minWidth: '40px' }}>{star} ⭐</span>
                      <div style={{ flex: 1, height: '10px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden' }}>
                        <div style={{ width: `${percent}%`, height: '100%', backgroundColor: '#ffb703', borderRadius: '5px', transition: 'width 0.4s' }} />
                      </div>
                      <span style={{ fontSize: '13px', color: '#94a3b8', minWidth: '25px' }}>{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Danh sách đánh giá */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {reviews.map(review => (
                  <div key={review.id} style={{
                    backgroundColor: 'rgba(255,255,255,0.05)', padding: '18px 20px',
                    borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontWeight: '800', color: '#00f2fe', fontSize: '15px' }}>👤 {review.user}</span>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>{review.date}</span>
                    </div>
                    <div style={{ marginBottom: '8px' }}>{'⭐'.repeat(review.star)}</div>
                    <p style={{ margin: 0, color: '#e2e8f0', fontSize: '15px', lineHeight: '1.6' }}>{review.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===== TAB 3: BÌNH LUẬN ===== */}
          {activeTab === 'binhluan' && (
            <div>
              {/* Form gửi bình luận */}
              <div style={{
                backgroundColor: 'rgba(109, 40, 217, 0.15)', padding: '25px',
                borderRadius: '16px', border: '1px solid rgba(109, 40, 217, 0.3)', marginBottom: '25px'
              }}>
                <h4 style={{ color: '#a78bfa', fontWeight: '800', margin: '0 0 18px 0', fontSize: '16px' }}>✍️ VIẾT BÌNH LUẬN CỦA BẠN</h4>
                <form onSubmit={handleSubmitComment} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <input
                    type="text"
                    placeholder="Tên của bạn"
                    value={commentUser}
                    onChange={e => setCommentUser(e.target.value)}
                    style={{
                      padding: '12px 16px', borderRadius: '10px',
                      border: '1px solid rgba(255,255,255,0.2)', backgroundColor: '#0f172a',
                      color: '#ffffff', fontSize: '15px', outline: 'none',
                      fontFamily: "'Montserrat', sans-serif", fontWeight: '500'
                    }}
                  />
                  {/* Chọn số sao */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ color: '#94a3b8', fontSize: '14px', fontWeight: '600' }}>Đánh giá:</span>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {[1, 2, 3, 4, 5].map(star => (
                        <span
                          key={star}
                          onClick={() => setNewStar(star)}
                          style={{ fontSize: '26px', cursor: 'pointer', opacity: star <= newStar ? 1 : 0.3, transition: 'opacity 0.15s' }}
                        >⭐</span>
                      ))}
                    </div>
                    <span style={{ color: '#ffb703', fontWeight: '800', fontSize: '14px' }}>{newStar}/5</span>
                  </div>
                  <textarea
                    placeholder="Nhập nội dung bình luận của bạn về game này..."
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    rows={3}
                    style={{
                      padding: '12px 16px', borderRadius: '10px',
                      border: '1px solid rgba(255,255,255,0.2)', backgroundColor: '#0f172a',
                      color: '#ffffff', fontSize: '15px', outline: 'none', resize: 'vertical',
                      fontFamily: "'Montserrat', sans-serif", fontWeight: '500', lineHeight: '1.6'
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      backgroundColor: '#6d28d9', color: 'white', border: 'none',
                      padding: '13px', borderRadius: '10px', fontSize: '15px',
                      fontWeight: '800', cursor: 'pointer', letterSpacing: '0.5px',
                      fontFamily: "'Montserrat', sans-serif",
                      boxShadow: '0 4px 15px rgba(109, 40, 217, 0.4)'
                    }}
                  >
                    GỬI BÌNH LUẬN
                  </button>
                </form>
              </div>

              {/* Danh sách bình luận */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {reviews.length === 0 && (
                  <p style={{ textAlign: 'center', color: '#64748b', fontSize: '15px', padding: '20px 0' }}>
                    Chưa có bình luận nào. Hãy là người đầu tiên!
                  </p>
                )}
                {reviews.map(review => (
                  <div key={review.id} style={{
                    backgroundColor: 'rgba(255,255,255,0.05)', padding: '18px 20px',
                    borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontWeight: '800', color: '#00f2fe', fontSize: '15px' }}>👤 {review.user}</span>
                      <span style={{ fontSize: '13px', color: '#64748b' }}>{review.date}</span>
                    </div>
                    <div style={{ fontSize: '14px', marginBottom: '8px' }}>{'⭐'.repeat(review.star)}</div>
                    <p style={{ margin: 0, color: '#e2e8f0', fontSize: '15px', lineHeight: '1.6' }}>{review.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* NÚT ĐÓNG */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '18px', right: '18px',
            cursor: 'pointer', background: 'rgba(255,255,255,0.1)',
            border: 'none', width: '38px', height: '38px',
            borderRadius: '50%', fontSize: '16px', fontWeight: '800', color: 'white'
          }}
        >✕</button>
      </div>
    </div>
  );
}

export default GameDetail;
