import { tutors } from './mockData';

const extra = [
  {
    id: 'bao-tram', name: 'Vũ Bảo Trâm', subjects: ['Ngữ văn'], price: 190000,
    title: 'Viết bài nghị luận THPT', bio: 'Mang theo một đề văn bạn đang bí ý. Hai cô trò sẽ lập dàn bài, sửa một đoạn thân bài và luyện cách dẫn chứng.',
    availability: [{ day: 'Thứ 5', slots: ['19:30'] }],
  },
  {
    id: 'gia-bach', name: 'Đào Gia Bách', subjects: ['Vật lý'], price: 200000,
    title: 'Điện học và bài tập mạch điện', bio: 'Bắt đầu từ sơ đồ mạch bạn vẽ rồi lần lượt giải thích cách chọn công thức và kiểm tra đơn vị.',
    availability: [{ day: 'Thứ 3', slots: ['18:30'] }],
  },
  {
    id: 'ha-my', name: 'Lưu Hà My', subjects: ['Tiếng Nhật'], price: 240000,
    title: 'Hội thoại tiếng Nhật trình độ N5', bio: 'Luyện một tình huống gần gũi trong mỗi buổi, từ giới thiệu bản thân đến gọi món hoặc hỏi đường.',
    availability: [{ day: 'Thứ 7', slots: ['09:30'] }],
  },
  {
    id: 'anh-khoa', name: 'Đặng Anh Khoa', subjects: ['Tin học', 'Excel'], price: 170000,
    title: 'Excel cho đồ án và báo cáo', bio: 'Thực hành làm sạch bảng dữ liệu, viết hàm tra cứu và dựng bảng tổng hợp trên một ví dụ xuyên suốt.',
    availability: [{ day: 'Thứ 6', slots: ['20:00'] }],
  },
  {
    id: 'thao-nguyen', name: 'Bùi Thảo Nguyên', subjects: ['Toán'], price: 160000,
    title: 'Toán nền tảng lớp 6–9', bio: 'Cùng giải lại một bài kiểm tra gần đây để tìm bước còn vướng trước khi luyện một dạng bài tương tự.',
    availability: [{ day: 'Chủ nhật', slots: ['08:30'] }],
  },
];

export const tutorExamples = [...tutors, ...extra];
