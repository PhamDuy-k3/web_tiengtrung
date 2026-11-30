import { Topic } from "@/types";

export const mockTopics: Topic[] = [
  // --- Cơ bản (HSK 1-2) ---
  {
    id: "basic-chao-hoi",
    levelId: "basic",
    name: "HSK 1–2 · Giao tiếp & Nhân vật",
    icon: "👋",
    description: "Chào hỏi, xưng hô, nghề nghiệp, năng lực ngôn ngữ (会/能) và đối đáp chuẩn H10000 & H20901.",
    examCount: 4,
  },
  {
    id: "basic-gia-dinh",
    levelId: "basic",
    name: "HSK 1–2 · Gia đình, Trường học & Tuổi tác",
    icon: "👨‍👩‍👧‍👦",
    description: "Người thân, trường lớp, số đếm lớn, cấu trúc nhấn mạnh 是……的 và so sánh 比.",
    examCount: 4,
  },
  {
    id: "basic-mua-sam",
    levelId: "basic",
    name: "HSK 1–2 · Mua sắm, Ẩm thực & Đồ vật",
    icon: "🥟",
    description: "Hỏi giá (块钱), mua hoa quả/đồ dùng, gọi món ăn và nhận xét mức độ 太……了.",
    examCount: 4,
  },
  {
    id: "basic-thoi-gian",
    levelId: "basic",
    name: "HSK 1–2 · Thời gian, Thời tiết & Đi lại",
    icon: "⏰",
    description: "Ngày tháng, thứ trong tuần, thời tiết (阴天/下雨), lịch trình và di chuyển bằng xe/tàu.",
    examCount: 4,
  },

  // --- Trung cấp (HSK 3-4) ---
  {
    id: "inter-giao-thong",
    levelId: "intermediate",
    name: "HSK 3–4 · Du lịch, Giao thông & Đô thị",
    icon: "🚅",
    description: "Hành lý, hộ chiếu, tàu cao tốc, môi trường đô thị và sắp xếp đoạn văn chuẩn H31001 & H41001.",
    examCount: 4,
  },
  {
    id: "inter-cong-viec",
    levelId: "intermediate",
    name: "HSK 3–4 · Công việc, Học tập & Kinh doanh",
    icon: "💼",
    description: "Hội họp, email, khảo sát thị trường, tinh thần trách nhiệm (责任感) và cấu trúc 不仅……而且…….",
    examCount: 4,
  },
  {
    id: "inter-suc-khoe",
    levelId: "intermediate",
    name: "HSK 3–4 · Sức khỏe, Tâm lý & Sinh hoạt",
    icon: "🩺",
    description: "Khám bệnh, đơn thuốc, giấc ngủ, kiểm soát cảm xúc và câu bị động 被 / câu hai tân ngữ.",
    examCount: 4,
  },
  {
    id: "inter-giai-tri",
    levelId: "intermediate",
    name: "HSK 3–4 · Giải trí, Thể thao & Nghệ thuật",
    icon: "🎨",
    description: "Bóng đá, biểu diễn, Kinh kịch, phim câm, tiểu thuyết và bổ ngữ trình độ 得.",
    examCount: 4,
  },

  // --- Nâng cao (HSK 5-6) ---
  {
    id: "adv-xa-hoi",
    levelId: "advanced",
    name: "HSK 5–6 · Xã hội, Sinh thái & Công nghệ",
    icon: "🌍",
    description: "Phát triển bền vững, đô thị hóa, chuyển đổi số và liên từ nghị luận khung mới (从而, 除非, 凡是).",
    examCount: 4,
  },
  {
    id: "adv-kinh-te",
    levelId: "advanced",
    name: "HSK 5–6 · Kinh tế, Quản trị & Đổi mới",
    icon: "📈",
    description: "Tăng trưởng kinh tế, hợp đồng, cạnh tranh thị trường, hiệu suất và cấu trúc 一旦, 以便, 由……组成.",
    examCount: 4,
  },
  {
    id: "adv-van-hoa",
    levelId: "advanced",
    name: "HSK 5–6 · Văn hóa, Triết lý & Kinh điển",
    icon: "📜",
    description: "Tác phẩm kinh điển, dịch thuật, giao lưu văn minh, thành ngữ và ngữ pháp văn viết HSK 5–6 khung mới.",
    examCount: 4,
  },
];
