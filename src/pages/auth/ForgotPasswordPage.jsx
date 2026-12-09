import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../../services/auth.service';

export default function QuenMatKhau() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Hàm validate email bằng Regex thuần tối ưu hiệu năng cho Client
  const validateEmail = (inputEmail) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(inputEmail);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError('Email không đúng định dạng rồi bạn ơi!');
      return;
    }

    setLoading(true);

    try {
      await authService.forgotPassword(email);
      setSubmitted(true);
    } catch (err) {
      // Kịch bản bảo mật đỉnh cao: Lỗi hay không vẫn báo thành công để tránh lộ Email người dùng
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  // -------------------------------------------------------------
  // GIAO DIỆN 1: KHI ĐÃ GỬI LINK THÀNH CÔNG
  // -------------------------------------------------------------
  if (submitted) {
    return (
      <div className="tl-auth-content">
        <div className="tl-auth-card">
          <div style={styles.iconContainer}>📬</div>
          <h1 style={styles.title}>Kiểm tra hộp thư!</h1>
          <p style={styles.subtitle}>
            Nếu địa chỉ email <span style={{ color: 'var(--blue)', fontWeight: '700' }}>{email}</span> tồn tại trên TutorLink, một liên kết đặt lại mật khẩu đã được gửi đi thành công.
          </p>
          
          <div style={styles.warningContainer}>
            <p style={styles.warningText}>
              ⚠️ Lưu ý: Vì lý do bảo mật, liên kết này sẽ tự động hết hạn sau 1 giờ.
            </p>
          </div>
          
          <div style={{ marginTop: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button style={styles.buttonSecondary}>← Quay lại trang đăng nhập</button>
            </Link>
            <button 
              onClick={() => { setSubmitted(false); setEmail(''); }} 
              style={styles.linkButton}
            >
              Chưa nhận được email? <span style={{ color: 'var(--blue)', fontWeight: '700' }}>Gửi lại yêu cầu</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // GIAO DIỆN 2: FORM NHẬP EMAIL BAN ĐẦU
  // -------------------------------------------------------------
  return (
    <div className="tl-auth-content">
      <div className="tl-auth-card">
        <div style={{ marginBottom: '28px' }}>
          <h1 style={styles.title}>Quên mật khẩu?</h1>
          <p style={styles.subtitle}>Nhập email tài khoản của bạn, hệ thống sẽ gửi một liên kết đặt lại mật khẩu bảo mật trong giây lát.</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={styles.inputWrapper}>
            <label style={styles.label}>Địa chỉ Email đăng ký *</label>
            <input 
              type="email" 
              placeholder="ten-tai-khoan@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              style={styles.input}
            />
            {error && <p style={styles.errorText}>{error}</p>}
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            style={{
              ...styles.buttonPrimary,
              backgroundColor: loading ? 'var(--line)' : 'var(--blue)',
              color: loading ? 'var(--muted)' : 'var(--surface)',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 4px 14px rgba(var(--blue-rgb), 0.2)'
            }}
          >
            {loading ? '⏳ Đang truyền tải dữ liệu...' : '🚀 Gửi liên kết đặt lại mật khẩu'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '28px', marginBottom: 0 }}>
          <Link to="/login" style={{ color: 'var(--muted)', textDecoration: 'none', fontWeight: '700', fontSize: '14px', transition: 'color 0.2s' }}>
            ← Quay lại đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 🛠️ HỆ THỐNG PRESET CSS INLINE LUXURY ĐỒNG BỘ SLATE PREMIUM 
// -------------------------------------------------------------
const styles = {
  iconContainer: {
    fontSize: '48px',
    textAlign: 'center',
    marginBottom: '20px',
    filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))'
  },
  title: {
    fontSize: '26px',
    fontWeight: '800',
    textAlign: 'center',
    margin: '0 0 10px 0',
    color: 'var(--ink)',
    letterSpacing: '-0.5px'
  },
  subtitle: {
    fontSize: '14px',
    color: 'var(--muted)',
    textAlign: 'center',
    lineHeight: '1.6',
    margin: 0
  },
  warningContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    border: '1px solid rgba(239, 68, 68, 0.15)',
    borderRadius: '8px',
    padding: '10px 14px',
    marginTop: '16px'
  },
  warningText: {
    color: 'var(--danger)',
    fontSize: '13px',
    margin: 0,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: '1.4'
  },
  inputWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    fontWeight: '700',
    fontSize: '13px',
    color: 'var(--ink)',
    letterSpacing: '0.3px'
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid var(--line)',
    backgroundColor: 'var(--surface)',
    color: 'var(--ink)',
    fontSize: '14.5px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s'
  },
  errorText: {
    color: 'var(--danger)',
    fontSize: '13px',
    margin: '4px 0 0 0',
    fontWeight: '600'
  },
  buttonPrimary: {
    width: '100%',
    padding: '13px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14.5px',
    fontWeight: '700',
    transition: 'all 0.2s',
    outline: 'none'
  },
  buttonSecondary: {
    width: '100%',
    padding: '12px',
    backgroundColor: 'transparent',
    color: 'var(--ink)',
    border: '1px solid var(--muted)',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  linkButton: {
    background: 'none',
    border: 'none',
    color: 'var(--muted)',
    cursor: 'pointer',
    fontSize: '13.5px',
    fontWeight: '500',
    padding: 0,
    marginTop: '6px'
  }
};
