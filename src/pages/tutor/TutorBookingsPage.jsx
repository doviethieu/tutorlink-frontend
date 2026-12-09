import React, { useState, useEffect } from 'react';
import { bookingService } from '../../services/booking.service';

export default function LichDayGiaSu() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);

  // --- FETCH DANH SÁCH BOOKING CỦA GIA SƯ ---
  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('tutorlinkToken');
      
      if (!token) {
        setBookings([]);
        return;
      }

      const rows = await bookingService.listForTutor();
      setBookings(Array.isArray(rows) ? rows : []);
    } catch (error) {
      console.error("Lỗi tải danh sách lớp học:", error);
      setBookings([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // --- HÀM 1: CHẤP NHẬN ĐẶT LỊCH ---
  const handleAccept = async (id) => {
    try {
      setActionLoadingId(id);
      const updated = await bookingService.accept(id);
      
      setBookings(prev => prev.map(b => (b.id || b._id) === id ? { ...b, ...updated, status: 'confirmed', meetingUrl: updated.meetingUrl || `/room/${id}` } : b));
      alert("🎉 Đã tiếp nhận lớp học thành công! Hệ thống đã tự động cấp phòng học trực tuyến.");
    } catch (error) {
      alert("Không thể chấp nhận booking này, sếp vui lòng thử lại!");
    } finally {
      setActionLoadingId(null);
    }
  };

  // --- HÀM 2: TỪ CHỐI ĐẶT LỊCH ---
  const handleReject = async (id) => {
    if (!window.confirm("Sếp có chắc chắn muốn từ chối yêu cầu dạy buổi học này không?")) return;
    try {
      setActionLoadingId(id);
      await bookingService.reject(id, 'Gia sư bận lịch đột xuất');
      
      setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'rejected' } : b));
      alert("❌ Đã hủy bỏ và từ chối yêu cầu đặt lịch học.");
    } catch (error) {
      alert("Thao tác từ chối thất bại!");
    } finally {
      setActionLoadingId(null);
    }
  };

  // --- HÀM 3: HOÀN THÀNH LỚP HỌC ---
  const handleComplete = async (id) => {
    try {
      setActionLoadingId(id);
      const updated = await bookingService.complete(id);
      
      setBookings(prev => prev.map(b => (b.id || b._id) === id ? { ...b, ...updated, status: 'completion_pending' } : b));
      alert("Đã gửi xác nhận hoàn thành. Doanh thu vẫn giữ trong escrow cho tới khi học viên xác nhận hoặc hết thời gian phản hồi.");
    } catch (error) {
      alert("Lỗi xác nhận hoàn thành lớp học!");
    } finally {
      setActionLoadingId(null);
    }
  };

  // Định dạng hiển thị Badge trạng thái lớp học bán trong suốt mượt mà
  const renderStatusBadge = (status) => {
    switch(status) {
      case 'pending': 
        return <span style={{ ...styles.badge, backgroundColor: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24', border: '1px solid rgba(245, 158, 11, 0.25)' }}>⏳ Chờ xác nhận</span>;
      case 'confirmed': 
        return <span style={{ ...styles.badge, backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.25)' }}>✓ Đã xác nhận</span>;
      case 'completed': 
        return <span style={{ ...styles.badge, backgroundColor: 'rgba(var(--blue-rgb), 0.15)', color: 'var(--blue)', border: '1px solid rgba(var(--blue-rgb), 0.25)' }}>🏆 Đã hoàn thành</span>;
      case 'completion_pending':
        return <span style={{ ...styles.badge, backgroundColor: 'rgba(251, 191, 36, 0.16)', color: '#b45309', border: '1px solid rgba(251, 191, 36, 0.35)' }}>⏳ Chờ học viên xác nhận</span>;
      case 'disputed':
        return <span style={{ ...styles.badge, backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#dc2626', border: '1px solid rgba(239, 68, 68, 0.25)' }}>⚠️ Đang khiếu nại</span>;
      case 'rejected': 
        return <span style={{ ...styles.badge, backgroundColor: 'rgba(239, 68, 68, 0.15)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.25)' }}>✕ Đã từ chối</span>;
      default: 
        return <span style={{ ...styles.badge, backgroundColor: 'var(--line)', color: 'var(--ink)' }}>{status}</span>;
    }
  };

  return (
    <div style={styles.container}>
      {/* KHỐI TIÊU ĐỀ */}
      <div style={styles.headerArea}>
        <span style={styles.topBadge}>Quản lý lịch trình</span>
        <h1 style={styles.title}>Yêu cầu đặt lịch học</h1>
        <p style={styles.subtitle}>Cổng tương tác công việc của gia sư: Phê duyệt, điều phối lớp học trực tuyến và nghiệm thu bài dạy.</p>
      </div>

      {/* DANH SÁCH LỚP HỌC CARD LIST */}
      <div style={styles.listContainer}>
        {isLoading && <div style={styles.emptyCard}>🔄 Hệ thống đang tải danh sách lịch dạy...</div>}
        
        {!isLoading && bookings.length === 0 && (
          <div style={styles.emptyCard}>📭 Hiện tại sếp chưa có yêu cầu đặt lịch học nào từ học viên.</div>
        )}

        {!isLoading && bookings.map((booking) => (
          <div key={booking.id} style={styles.card}>
            <div style={styles.cardFlex}>
              
              {/* PHẦN TRÁI: AVATAR BO GÓC SANG XỊN */}
              <div style={styles.avatar}>
                {booking.studentName ? booking.studentName.charAt(0).toUpperCase() : 'S'}
              </div>

              {/* PHẦN GIỮA: THÔNG TIN CHI TIẾT LỚP HỌC */}
              <div style={styles.infoContent}>
                <div style={styles.badgeRow}>
                  <span style={styles.idLabel}>{booking.id}</span>
                  {renderStatusBadge(booking.status)}
                </div>
                
                <h3 style={styles.subjectTitle}>{booking.subject}</h3>
                <p style={styles.studentSub}>Học viên: <b style={{ color: 'var(--ink)' }}>{booking.studentName}</b> · Hình thức: {booking.format}</p>
                
                <div style={styles.metaGrid}>
                  <span style={styles.metaItem}>📅 {booking.date} &nbsp;·&nbsp; ⏰ {booking.time}</span>
                  <span style={styles.priceItem}>💰 {booking.amount?.toLocaleString('vi-VN')} ₫</span>
                </div>

                {booking.goal && (
                  <div style={styles.goalBox}>
                    <span style={{ color: 'var(--blue)', fontWeight: '700' }}>🎯 Tiêu điểm học viên:</span> {booking.goal}
                  </div>
                )}
              </div>

              {/* PHẦN PHẢI: CỤM NÚT ĐIỀU KHIỂN HÀNH ĐỘNG HỢP HỢP XU HƯỚNG */}
              <div style={styles.actionColumn}>
                {booking.status === 'pending' && (
                  <>
                    <button 
                      onClick={() => handleAccept(booking.id)} 
                      disabled={actionLoadingId !== null}
                      style={styles.btnAccept}
                    >
                      {actionLoadingId === booking.id ? '⏳' : '✓ Chấp nhận'}
                    </button>
                    <button 
                      onClick={() => handleReject(booking.id)} 
                      disabled={actionLoadingId !== null}
                      style={styles.btnReject}
                    >
                      {actionLoadingId === booking.id ? '⏳' : '✕ Từ chối'}
                    </button>
                  </>
                )}

                {booking.meetingUrl && booking.status === 'confirmed' && (
                  <a href={booking.meetingUrl} style={styles.btnVideoCall}>
                    📹 Vào lớp học trực tuyến
                  </a>
                )}

                {booking.status === 'confirmed' && (
                  <button 
                    onClick={() => handleComplete(booking.id)} 
                    disabled={actionLoadingId !== null}
                    style={styles.btnComplete}
                  >
                    🏆 Hoàn thành lớp dạy
                  </button>
                )}
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 🛠️ HỆ THỐNG CSS INLINE PRESET DARK SLATE PREMIUM ĐỒNG BỘ ---
const styles = {
  container: {
    backgroundColor: 'var(--surface)',
    minHeight: '100vh',
    padding: '40px 20px',
    fontFamily: "'Inter', sans-serif",
    color: 'var(--ink)'
  },
  headerArea: {
    maxWidth: '1000px',
    margin: '0 auto 35px auto'
  },
  topBadge: {
    backgroundColor: 'rgba(var(--blue-rgb), 0.12)',
    color: 'var(--blue)',
    fontSize: '12px',
    fontWeight: '700',
    padding: '6px 14px',
    borderRadius: '20px',
    display: 'inline-block',
    border: '1px solid rgba(var(--blue-rgb), 0.2)'
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    margin: '14px 0 8px 0',
    color: 'var(--ink)',
    letterSpacing: '-0.5px'
  },
  subtitle: {
    color: 'var(--muted)',
    fontSize: '14.5px',
    lineHeight: '1.6',
    margin: 0
  },
  listContainer: {
    maxWidth: '1000px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    border: '1px solid var(--line)',
    borderRadius: '16px',
    padding: '60px 20px',
    textAlign: 'center',
    color: 'var(--muted)',
    fontSize: '15px'
  },
  card: {
    backgroundColor: '#FFFFFF',
    border: '1px solid var(--line)',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s'
  },
  cardFlex: {
    display: 'flex',
    flexDirection: 'row',
    gap: '24px',
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  },
  avatar: {
    width: '52px',
    height: '52px',
    borderRadius: '12px', // Đồng bộ bo góc vuông mềm như avatar toàn hệ thống
    backgroundColor: 'var(--line)',
    color: 'var(--blue)',
    fontSize: '20px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid var(--muted)'
  },
  infoContent: {
    flex: 1,
    minWidth: '280px'
  },
  badgeRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px'
  },
  idLabel: {
    backgroundColor: 'var(--surface)',
    color: 'var(--muted)',
    fontSize: '11px',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '6px',
    border: '1px solid var(--line)'
  },
  badge: {
    fontSize: '11px',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '6px'
  },
  subjectTitle: {
    fontSize: '20px',
    fontWeight: '700',
    margin: '0 0 6px 0',
    color: 'var(--ink)',
    letterSpacing: '-0.3px'
  },
  studentSub: {
    fontSize: '14px',
    color: 'var(--muted)',
    margin: '0 0 14px 0'
  },
  metaGrid: {
    display: 'flex',
    gap: '24px',
    fontSize: '14px',
    color: 'var(--ink)',
    marginBottom: '14px',
    flexWrap: 'wrap'
  },
  metaItem: {
    display: 'inline-flex',
    alignItems: 'center',
    color: 'var(--muted)'
  },
  priceItem: {
    fontWeight: '700',
    color: '#10b981' // Đưa về Emerald thanh lịch
  },
  goalBox: {
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--line)',
    borderRadius: '10px',
    padding: '14px 18px',
    fontSize: '13.5px',
    color: 'var(--ink)',
    lineHeight: '1.6'
  },
  actionColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    width: '190px',
    justifyContent: 'center'
  },
  btnAccept: {
    backgroundColor: '#10b981', // Emerald hiện đại tương phản cao
    color: 'var(--surface)',
    border: 'none',
    padding: '11px 14px',
    borderRadius: '8px',
    fontSize: '13.5px',
    fontWeight: '700',
    cursor: 'pointer',
    width: '100%',
    transition: 'all 0.2s',
    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.15)'
  },
  btnReject: {
    backgroundColor: 'rgba(239, 68, 68, 0.06)',
    color: 'var(--danger)',
    border: '1px solid rgba(239, 68, 68, 0.25)',
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '13.5px',
    fontWeight: '700',
    cursor: 'pointer',
    width: '100%',
    transition: 'all 0.2s'
  },
  btnVideoCall: {
    backgroundColor: '#a855f7', // Nâng cấp lên Violet Neon công nghệ đỉnh cao
    color: 'var(--ink)',
    textDecoration: 'none',
    textAlign: 'center',
    padding: '11px 14px',
    borderRadius: '8px',
    fontSize: '13.5px',
    fontWeight: '700',
    display: 'block',
    width: '100%',
    boxShadow: '0 4px 12px rgba(168, 85, 247, 0.25)',
    transition: 'all 0.2s'
  },
  btnComplete: {
    backgroundColor: 'transparent',
    color: 'var(--ink)',
    border: '1px solid var(--muted)',
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '13.5px',
    fontWeight: '700',
    cursor: 'pointer',
    width: '100%',
    transition: 'all 0.2s'
  }
};
