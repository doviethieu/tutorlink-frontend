import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const signedIn = Boolean(localStorage.getItem('tutorlinkToken'));
  const user = JSON.parse(localStorage.getItem('tutorlinkUser') || 'null');
  const logout = () => {
    localStorage.removeItem('tutorlinkToken');
    localStorage.removeItem('tutorlinkUser');
    navigate('/login');
  };

  return <header className="tl-header">
    <nav className="tl-nav" aria-label="Điều hướng chính">
      <Link className="tl-brand" to="/"><GraduationCap aria-hidden="true" /><span>Tutor<b>Link</b></span></Link>
      <div className="tl-links">
        <Link to="/tutors">Tìm gia sư</Link>
        {user?.role !== 'admin' && <Link to="/tutor/register">Trở thành gia sư</Link>}
        <Link to="/support">Trợ giúp</Link>
      </div>
      <div className="tl-account">
        {signedIn ? <>
          <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'}>{user?.role === 'admin' ? 'Quản trị' : (user?.name || 'Tài khoản')}</Link>
          <button type="button" onClick={logout}>Đăng xuất</button>
        </> : <><Link to="/login">Đăng nhập</Link><Link className="tl-primary" to="/register">Đăng ký</Link></>}
      </div>
    </nav>
  </header>;
}
