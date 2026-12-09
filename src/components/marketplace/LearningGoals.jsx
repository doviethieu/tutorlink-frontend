import { Link } from 'react-router-dom';
import { BookOpen, Clock, Compass, MessagesSquare, Timer } from 'lucide-react';

const goals = [
  {
    icon: Timer, title: 'Ôn lại trước ngày kiểm tra', duration: '1–2 buổi',
    detail: 'Mang theo đề cương và một bài kiểm tra gần đây. Gia sư sẽ cùng bạn chữa những câu mất điểm, rồi chọn vài bài tương tự để bạn tự làm lại.',
    subjects: ['Toán', 'Vật lý', 'Hóa học'],
  },
  {
    icon: BookOpen, title: 'Hiểu lại một chương còn vướng', duration: '2–4 buổi',
    detail: 'Nếu đọc lời giải thì hiểu nhưng tự làm lại bí, hãy bắt đầu từ dòng đầu tiên bạn chưa giải thích được. Cùng gia sư tháo gỡ bước đó trước khi chuyển sang bài khó hơn.',
    subjects: ['Toán', 'Lập trình', 'Ngữ văn'],
  },
  {
    icon: MessagesSquare, title: 'Luyện một kỹ năng qua thực hành', duration: 'Từng buổi theo nhu cầu',
    detail: 'Thử trình bày một bài nói IELTS, viết hàm Python hoặc lập bảng tính Excel. Bạn thực hành ngay trong buổi học và nhận góp ý trên chính bài vừa làm.',
    subjects: ['IELTS', 'Python', 'Excel'],
  },
  {
    icon: Compass, title: 'Làm quen với một gia sư mới', duration: '1 buổi đầu',
    detail: 'Chọn một chủ đề nhỏ và học cùng gia sư trong một buổi. Sau buổi đó, bạn có thể cân nhắc cách giải thích, tốc độ học và lịch dạy có hợp với mình không.',
    subjects: ['Tiếng Anh', 'Tiếng Nhật', 'Tin học'],
  },
];

export function LearningGoals() {
  return <section className="tl-goals-band" id="nhu-cau-hoc" aria-labelledby="tl-goals-title">
    <div className="tl-section tl-guide-section">
      <h2 className="tl-guide-title" id="tl-goals-title">Bạn muốn dành buổi học tới <em>cho việc gì?</em></h2>
      <p className="tl-guide-lead">Bắt đầu từ việc bạn muốn tự làm được sau buổi học. Dưới đây là bốn tình huống cùng số buổi tham khảo. Chọn tên môn trong từng thẻ để xem gia sư phù hợp.</p>
      <div className="tl-goals-grid">{goals.map(({ icon: Icon, title, duration, detail, subjects }) =>
        <article className="tl-goal" key={title}>
          <header>
            <span className="tl-goal-icon"><Icon size={23} aria-hidden="true" /></span>
            <div><h3>{title}</h3><span className="tl-duration"><Clock size={14} aria-hidden="true" />{duration}</span></div>
          </header>
          <p>{detail}</p>
          <div className="tl-goal-subjects">{subjects.map(subject =>
            <Link to={'/tutors?' + new URLSearchParams({ q: subject })} key={subject}>{subject}</Link>
          )}</div>
        </article>
      )}</div>
    </div>
  </section>;
}
