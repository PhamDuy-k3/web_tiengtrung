import type { GrammarLessonSource } from "@/types/grammar";

export const grammarLessons: GrammarLessonSource[] = [
  {
    id: "so-sanh-bi",
    title: "So sánh với 比",
    hskLevel: 2,
    structure: "A + 比 + B + tính từ",
    explanation: "Đặt 比 giữa hai đối tượng; tính từ nêu điểm khác biệt đứng sau đối tượng được so sánh.",
    commonMistakes: [
      "Người học tiếng Việt thường đặt từ chỉ ‘hơn’ sau tính từ; trong cấu trúc này 比 đứng trước đối tượng so sánh.",
      "Không thêm 很 trước tính từ trong mẫu câu so sánh cơ bản này.",
    ],
    sourceQuestionIds: ["b-gd-3-10"],
    externalExamples: [{
      chinese: "我觉得数学比历史难多了",
      pinyin: "Wǒ juéde shùxué bǐ lìshǐ nánduō le",
      vietnamese: "Tôi thấy môn Toán khó hơn môn Lịch sử nhiều.",
      sourceTitle: "HSK Standard Course 3 Workbook, Lesson 10, dialogue 2",
      sourceUrl: "https://cdn.baulchino.com/hsk-books/HSK-3-Workbook.pdf",
    }],
  },
  {
    id: "hoi-tuoi-duo-da-le",
    title: "Hỏi tuổi với 多大 và 了",
    hskLevel: 1,
    structure: "Chủ ngữ + 今年 + 多大 + 了？",
    explanation: "多大 dùng để hỏi tuổi; 了 ở cuối câu là thành phần của mẫu câu hỏi tuổi trong ví dụ này.",
    commonMistakes: [
      "Không chuyển 了 lên trước cụm hỏi 多大.",
      "多大 thường dùng khi hỏi người lớn hoặc bạn bè; với trẻ nhỏ, kho dữ liệu có ghi chú dùng 几岁.",
    ],
    sourceQuestionIds: ["b-gd-2-2", "b-gd-2-9", "b-gd-2-5"],
    exampleTranslations: {
      "b-gd-2-2": "Bạn năm nay bao nhiêu tuổi?",
      "b-gd-2-9": "Cách hỏi tuổi người lớn tuổi một cách kính trọng.",
      "b-gd-2-5": "Con trai tôi năm nay năm tuổi.",
    },
  },
  {
    id: "so-sanh-meiyou-tai-le",
    title: "So sánh kém hơn với 没有 và mức độ 太……了 (HSK 2)",
    hskLevel: 2,
    structure: "A + 没有 + B + tính từ | 太 + tính từ + 了",
    explanation: "Dùng 没有 để biểu thị A không bằng B ở một tính chất nào đó; dùng 太……了 để nhấn mạnh mức độ cao hoặc quá mức.",
    commonMistakes: [
      "Không dùng 不 trong mẫu câu so sánh 'A 没有 B + tính từ'.",
      "Trong mẫu câu cảm thán '太 + tính từ + 了', đừng quên trợ từ ngữ khí 了 ở cuối câu.",
    ],
    sourceQuestionIds: ["b-gd-3-8", "b-ms-4-8"],
    exampleTranslations: {
      "b-gd-3-8": "Em trai không cao bằng anh ấy.",
      "b-ms-4-8": "Chiếc ghế này cao quá rồi.",
    },
  },
  {
    id: "ngay-cang-yuelaiyue-hsk3",
    title: "Biến đổi tăng tiến với 越来越 (HSK 3)",
    hskLevel: 3,
    structure: "Chủ ngữ + 越来越 + tính từ / động từ tâm lý",
    explanation: "Diễn tả sự thay đổi mức độ tăng dần theo thời gian ('ngày càng...').",
    commonMistakes: [
      "Không thêm phó từ mức độ như 很, 非常 vào sau 越来越.",
      "Đứng sau 越来越 thường là tính từ hoặc động từ chỉ tâm lý (喜欢, 了解, 关心).",
    ],
    sourceQuestionIds: ["i-gt-4-8", "i-cv-3-8"],
    exampleTranslations: {
      "i-gt-4-8": "Môi trường của thành phố này trở nên ngày càng tốt hơn rồi.",
      "i-cv-3-8": "Thành tích của các lớp khác cũng có sự nâng cao rất lớn.",
    },
  },
  {
    id: "bo-ngu-trinh-do-hsk4",
    title: "Bổ ngữ trình độ 得 và nhấn mạnh 是……的 (HSK 4)",
    hskLevel: 4,
    structure: "Động từ + 得 + cụm tính từ | Chủ thể + 是（专为）……的",
    explanation: "Dùng 得 sau động từ để đánh giá mức độ/trạng thái của hành động; dùng 是……的 để nhấn mạnh đối tượng hoặc mục đích được thiết lập sẵn.",
    commonMistakes: [
      "Khi động từ mang tân ngữ (ví dụ 说中文), phải lặp lại động từ hoặc đưa tân ngữ lên trước: 我的中文说得很流利.",
      "Phân biệt trợ từ kết cấu 得 (sau động từ) với 的 (sau định ngữ) và 地 (sau trạng ngữ).",
    ],
    sourceQuestionIds: ["i-gtri-4-10", "i-sk-4-10"],
    exampleTranslations: {
      "i-gtri-4-10": "Tiếng Trung của anh ấy nói rất lưu loát.",
      "i-sk-4-10": "Chiếc ghế này được cung cấp dành riêng cho người cao tuổi.",
    },
  },
  {
    id: "cau-phuc-nghi-luan-hsk5-6",
    title: "Câu phức nghị luận khung mới HSK 5–6 (凡是, 哪怕, 虽说)",
    hskLevel: 5,
    structure: "凡是……都…… | 哪怕……也…… | 虽说……但……却……",
    explanation: "Các cặp liên từ nòng cốt trong Đề cương ngữ pháp HSK 5–6 (2025-11) giúp diễn đạt điều kiện bao quát, nhượng bộ giả thiết và chuyển ngoặt trang trọng.",
    commonMistakes: [
      "Sau 凡是 phải đi kèm 都 ở vế kết luận để khái quát toàn bộ đối tượng.",
      "Trong tiếng Trung có thể dùng cặp 虽（说）……但/却…… cùng lúc (khác tiếng Việt chỉ dùng 'Tuy... nhưng...').",
    ],
    sourceQuestionIds: ["a-xh-4-10", "a-kt-4-10", "a-vh-4-10"],
    exampleTranslations: {
      "a-xh-4-10": "Phàm là biện pháp có lợi cho bảo vệ sinh thái, chúng ta đều nên ủng hộ.",
      "a-kt-4-10": "Cho dù gặp khó khăn lớn đến đâu, người khởi nghiệp cũng không nên dễ dàng bỏ cuộc.",
      "a-vh-4-10": "Tuy bối cảnh văn hóa khác nhau, nhưng khát vọng về cuộc sống tốt đẹp của con người lại giống nhau.",
    },
  },
];
