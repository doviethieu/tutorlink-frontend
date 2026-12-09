import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { tutorExamples } from '../../data/tutorExamples';
import { formatVnd } from '../../lib/format';

function ExampleProfile({ tutor }) {
  return <details className="tl-example">
    <summary>
      <span className="tl-example-avatar" aria-hidden="true"><Avatar name={tutor.name} /></span>
      <span className="tl-example-info">
        <strong>{tutor.name}</strong>
        <span>{tutor.title}</span>
        <b>{formatVnd(tutor.price)}/giờ</b>
      </span>
      <ChevronRight className="tl-example-chevron" size={17} aria-hidden="true" />
    </summary>
    <div className="tl-example-detail">
      <p>{tutor.bio}</p>
      <ul aria-label="Khung giờ minh họa">{tutor.availability.map(({ day, slots }) =>
        <li key={day}><Clock size={14} aria-hidden="true" /> {day} · {slots.join(', ')}</li>
      )}</ul>
    </div>
  </details>;
}

export function ExamplePanel() {
  const [page, setPage] = useState(0);
  const pageSize = 3;
  const pages = Math.ceil(tutorExamples.length / pageSize);
  return <section className="tl-panel tl-example-panel" aria-labelledby="tl-discover">
    <div className="tl-panel-head"><h2 id="tl-discover">Khám phá gia sư</h2><span>Hồ sơ mẫu</span></div>
    <p>Chọn một gia sư để xem cách dạy và lịch minh họa.</p>
    <div className="tl-example-list">{tutorExamples.slice(page * pageSize, (page + 1) * pageSize).map(tutor =>
      <ExampleProfile key={tutor.id} tutor={tutor} />
    )}</div>
    <div className="tl-panel-foot">
      <Link to="/tutors" className="tl-more">Tất cả gia sư <ArrowRight size={16} /></Link>
      <div className="tl-pager">
        <button type="button" aria-label="Nhóm gia sư trước" disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft size={16} /></button>
        <span aria-live="polite">{page + 1} / {pages}</span>
        <button type="button" aria-label="Nhóm gia sư tiếp theo" disabled={page === pages - 1} onClick={() => setPage(page + 1)}><ChevronRight size={16} /></button>
      </div>
    </div>
  </section>;
}

export function ExampleDirectory({ tutors }) {
  if (!tutors.length) return null;
  return <section className="tl-example-directory" aria-labelledby="tl-example-heading">
    <h2 id="tl-example-heading">Hồ sơ gia sư mẫu</h2>
    <p>Mở từng hồ sơ để tham khảo môn dạy, học phí và khung giờ. Hồ sơ mẫu chỉ dùng để xem thử.</p>
    <div className="tl-example-grid">{tutors.map(tutor => <ExampleProfile key={tutor.id} tutor={tutor} />)}</div>
  </section>;
}
