import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AuthLayout({ children }) {
  return (
    <main className="tl-auth">
      <div className="tl-auth-shell">
        <Link className="tl-back" to="/"><ArrowLeft size={16} aria-hidden="true" /> Trang chủ</Link>
        {children}
      </div>
    </main>
  );
}
