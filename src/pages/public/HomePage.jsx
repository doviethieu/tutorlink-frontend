import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarDays, Search, Wallet } from 'lucide-react';
import { tutorService } from '../../services/tutor.service';

export default function TrangChu() {
  const [tutors, setTutors] = useState([]);
  const [status, setStatus] = useState('loading');
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const signedIn = Boolean(localStorage.getItem('tutorlinkToken'));

  useEffect(() => {
    let active = true;
    tutorService.list({ limit: 12 }).then(rows => {
      if (active) {
        setTutors(Array.isArray(rows) ? rows : []);
        setStatus('ready');
      }
    }).catch(() => { if (active) setStatus('error'); });
    return () => { active = false; };
  }, []);

  const steps = [
    [BookOpen, 'Tìm gia sư', 'Xem môn dạy, học phí và kinh nghiệm trên từng hồ sơ.'],
    [CalendarDays, 'Chọn buổi học', 'Chọn ngày, khung giờ và thời lượng phù hợp.'],
    [Wallet, 'Gửi yêu cầu đặt lịch', 'Kiểm tra tổng học phí, thanh toán và theo dõi lịch học.'],
  ];

  return <main className="tl-home">
    <section className="tl-hero">
      <div className="tl-hero-inner">
        <div>
          <h1>Bạn muốn học gì <em>tuần này?</em></h1>
          <p className="tl-intro">Tìm người dạy đúng môn, xem học phí và chọn khung giờ cho buổi học 1–1 của bạn.</p>
          <form className="tl-search" onSubmit={e => {
            e.preventDefault();
            navigate('/tutors?' + new URLSearchParams({ q: query.trim() }));
          }}>
            <Search size={20} aria-hidden="true" />
            <input aria-label="Tìm theo môn hoặc tên gia sư" placeholder="Môn học hoặc tên gia sư" value={query} onChange={e => setQuery(e.target.value)} />
            <button className="tl-primary">Tìm gia sư</button>
          </form>
        </div>
        <section className="tl-panel" aria-labelledby="tl-discover">
          <h2 id="tl-discover">Khám phá gia sư</h2>
          {tutors.slice(0, 3).map(tutor => {
            const id = tutor._id || tutor.id;
            return <Link to={'/giasu/' + id} key={id} className="tl-row">
              {tutor.image || tutor.avatarUrl
                ? <img src={tutor.avatarUrl || tutor.image} alt="" />
                : <span className="tl-avatar">{tutor.name?.slice(0, 1)}</span>}
              <span><strong>{tutor.name}</strong><small>{tutor.subject || tutor.subjects?.join(', ')}</small></span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>;
          })}
          {!tutors.length && <p role="status">{status === 'loading' ? 'Đang tải hồ sơ…' : status === 'error' ? 'Chưa tải được danh sách gia sư.' : 'Chưa có hồ sơ gia sư để hiển thị.'}</p>}
          <Link className="tl-more" to="/tutors">Xem danh sách gia sư <ArrowRight size={16} /></Link>
        </section>
      </div>
    </section>
    <section className="tl-section">
      <h2>Cách TutorLink hoạt động</h2>
      <div className="tl-steps">{steps.map(([Icon, title, detail]) => <article key={title}>
        <Icon aria-hidden="true" /><h3>{title}</h3><p>{detail}</p>
      </article>)}</div>
    </section>
    {tutors.length > 0 && <section className="tl-section">
      <h2>Gia sư trên TutorLink</h2>
      <div className="tl-cards">{tutors.map(tutor => {
        const id = tutor._id || tutor.id;
        return <article key={id}><h3><Link to={'/giasu/' + id}>{tutor.name}</Link></h3>
          <p>{tutor.subject || tutor.subjects?.join(', ')}</p>
          <p>{Number(tutor.price) > 0 ? Number(tutor.price).toLocaleString('vi-VN') + ' ₫/giờ' : 'Chưa cập nhật học phí'}</p>
          <Link className="tl-more" to={signedIn ? '/giasu/' + id + '/book' : '/login'}>Đặt khung giờ học <ArrowRight size={16} /></Link>
        </article>;
      })}</div>
    </section>}
  </main>;
}
