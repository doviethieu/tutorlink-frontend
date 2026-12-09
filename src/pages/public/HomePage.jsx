import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarDays, Search, Wallet } from 'lucide-react';
import { LearningGoals } from '../../components/marketplace/LearningGoals';
import { ExamplePanel } from '../../components/marketplace/TutorExamples';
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
    [BookOpen, 'Tìm gia sư', 'Tìm theo tên môn hoặc kỹ năng. Đọc phần giới thiệu của gia sư và so sánh mức học phí theo giờ với ngân sách của bạn.'],
    [CalendarDays, 'Chọn buổi học', 'Mở hồ sơ của người bạn muốn học cùng, xem ngày còn lịch và chọn thời lượng phù hợp với phần bài cần học.'],
    [Wallet, 'Gửi yêu cầu đặt lịch', 'Kiểm tra lại thời gian và tổng học phí trước khi gửi yêu cầu. Sau đó, vào mục lịch học của bạn để theo dõi trạng thái.'],
  ];

  return <main className="tl-home">
    <section className="tl-hero">
      <div className="tl-hero-inner">
        <div>
          <h1>Bạn muốn học gì <em>tuần này?</em></h1>
          <p className="tl-intro">Bạn đang vướng một bài Toán, muốn có người sửa bài nói IELTS hay cần gỡ lỗi đoạn code đầu tiên? Tìm một gia sư để cùng giải quyết đúng phần bạn đang học.</p>
          <p className="tl-intro-detail">Xem cách dạy và học phí ngay trên hồ sơ. Khi tìm được người phù hợp, chọn một khung giờ rảnh để gửi yêu cầu học 1–1.</p>
          <form className="tl-search" onSubmit={e => {
            e.preventDefault();
            navigate('/tutors?' + new URLSearchParams({ q: query.trim() }));
          }}>
            <Search size={20} aria-hidden="true" />
            <input aria-label="Tìm theo môn hoặc tên gia sư" placeholder="Môn học hoặc tên gia sư" value={query} onChange={e => setQuery(e.target.value)} />
            <button className="tl-primary">Tìm gia sư</button>
          </form>
          <nav className="tl-subject-links" aria-label="Tìm nhanh theo môn">
            {['Toán', 'IELTS', 'Lập trình', 'Ngữ văn'].map(subject =>
              <Link key={subject} to={'/tutors?' + new URLSearchParams({ q: subject })}>{subject}</Link>
            )}
          </nav>
        </div>
        <ExamplePanel />
      </div>
    </section>
    <LearningGoals />
    <section className="tl-section tl-guide-section" aria-labelledby="tl-how-title">
      <h2 id="tl-how-title" className="tl-guide-title">Cách TutorLink <em>hoạt động</em></h2>
      <div className="tl-steps">{steps.map(([Icon, title, detail]) => <article key={title}>
        <Icon aria-hidden="true" /><h3>{title}</h3><p>{detail}</p>
      </article>)}</div>
    </section>
    <section className="tl-prep-band" aria-labelledby="tl-prep-title">
      <div className="tl-section tl-guide-section tl-prep-layout">
        <div>
          <h2 id="tl-prep-title" className="tl-guide-title">Chuẩn bị cho <em>buổi đầu tiên</em></h2>
          <p className="tl-guide-lead">Hãy chọn một bài bạn đã thử và giữ lại cả phần làm dở. Nhìn thấy chỗ bạn dừng lại giúp gia sư biết nên giải thích từ đâu.</p>
          <Link className="tl-more" to="/tutors">Xem hồ sơ gia sư <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <aside className="tl-study-note" aria-labelledby="tl-note-title">
          <h3 id="tl-note-title">Ví dụ cho một buổi luyện nói IELTS</h3>
          <dl>
            <dt>Mang theo</dt><dd>Một đề Speaking Part 2 và bản ghi âm lần nói thử.</dd>
            <dt>Muốn cải thiện</dt><dd>“Mình hay ngừng sau vài câu vì chưa biết kể tiếp chi tiết nào.”</dd>
            <dt>Cuối buổi</dt><dd>Thử kể lại cùng câu chuyện, nghe lại và chọn hai điểm để luyện tiếp.</dd>
          </dl>
        </aside>
      </div>
    </section>
    {status === 'error' && <p className="tl-section" role="status">Chưa tải được danh sách gia sư. <Link className="tl-more" to="/tutors">Mở trang tìm gia sư <ArrowRight size={16} /></Link></p>}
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
