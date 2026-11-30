import { Exam, Question } from "@/types";

// Helper to create basic exam items
export const basicExams: Exam[] = [
  // ==================== TOPIC: CHÀO HỎI & LÀM QUEN ====================
  {
    id: "basic-chao-hoi-1",
    topicId: "basic-chao-hoi",
    levelId: "basic",
    title: "Chào hỏi căn bản & Hỏi tên",
    description: "Làm quen với các câu chào hỏi thường ngày: 你好, 叫, 名字, 是.",
    questions: [
      {
        id: "b-ch-1-1",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["câu_nghi_vấn", "chào_hỏi"],
        prompt: "Sắp xếp các từ tiếng Trung thành câu hoàn chỉnh nghĩa: 'Bạn tên là gì?'",
        tiles: ["你", "叫", "什么", "名字", "？"],
        distractors: ["是", "谁", "吗", "我"],
        correctAnswer: ["你", "叫", "什么", "名字", "？"],
        explanation: "Trong tiếng Trung, đại từ nghi vấn '什么' (gì/cái gì) đứng trước danh từ '名字' (tên). Cấu trúc: Chủ ngữ + 叫 + 什么 + 名字？ (Tránh nhầm với '是' hay thêm '吗').",
        pinyin: "Nǐ jiào shénme míngzì?",
        vietnamese: "Bạn tên là gì?",
      },
      {
        id: "b-ch-1-2",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["từ_vựng", "chào_hỏi"],
        prompt: "两人见面打招呼时，通常会说：",
        options: ["你好", "不客气", "再见", "谢谢"],
        correctAnswer: "你好",
        explanation: "'你好' (nǐ hǎo) là câu chào phổ biến nhất trong tiếng Trung, ghép từ '你' (bạn) và '好' (tốt/khỏe).",
      },
      {
        id: "b-ch-1-3",
        type: "pinyin_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["phiên_âm", "thanh_điệu"],
        prompt: "Chọn pinyin đúng cho chữ Hán '谢谢' (Cảm ơn):",
        options: ["xiěxie", "xièxie", "xiēxiē", "xīexie"],
        correctAnswer: "xièxie",
        explanation: "Từ '谢谢' gồm âm tiết đầu mang thanh 4 (xiè) và âm tiết sau là thanh nhẹ (xie).",
      },
      {
        id: "b-ch-1-4",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["đại_từ", "hỏi_người"],
        prompt: "Điền từ thích hợp vào chỗ trống: '他 ___ 老师。' (Anh ấy là giáo viên.)",
        options: ["在", "有", "是", "很"],
        correctAnswer: "是",
        explanation: "'是' (shì) là động từ phán đoán mang nghĩa 'là' (tương đương to be trong tiếng Anh).",
      },
      {
        id: "b-ch-1-5",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["ghép_từ", "chào_hỏi"],
        prompt: "Nối các từ tiếng Trung sau với nghĩa tiếng Việt tương ứng (cột phải có đáp án gây nhiễu):",
        pairs: [
          { id: "m1", left: "老师 (lǎoshī)", right: "Thầy/Cô giáo" },
          { id: "m2", left: "学生 (xuésheng)", right: "Học sinh" },
          { id: "m3", left: "再见 (zàijiàn)", right: "Tạm biệt" },
          { id: "m4", left: "朋友 (péngyou)", right: "Bạn bè" },
        ],
        distractors: ["Bác sĩ", "Gia đình", "Trường học", "Xin chào"],
        correctAnswer: { m1: "Thầy/Cô giáo", m2: "Học sinh", m3: "Tạm biệt", m4: "Bạn bè" },
        explanation: "Các danh từ xưng hô và chào hỏi cơ bản trong HSK 1.",
      },
      {
        id: "b-ch-1-6",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe", "chào_hỏi"],
        prompt: "听录音，选出说话人所说的句子：",
        chineseText: "很高兴认识你。",
        pinyin: "Hěn gāoxìng rènshi nǐ.",
        options: ["非常感谢你", "你今天好吗", "你明天去学校吗", "很高兴认识你"],
        correctAnswer: "很高兴认识你",
        explanation: "'很高兴认识你' là câu xã giao lịch sự khi lần đầu gặp mặt: 高兴 (vui vẻ), 认识 (quen biết).",
      },
      {
        id: "b-ch-1-7",
        type: "listen_word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe", "xếp_câu"],
        prompt: "Nghe câu phát âm tiếng Trung rồi xếp lại các từ theo đúng thứ tự (chú ý lọc từ nhiễu):",
        chineseText: "我是越南人。",
        pinyin: "Wǒ shì Yuènán rén.",
        tiles: ["人", "我", "越南", "是"],
        distractors: ["的", "在", "不", "很"],
        correctAnswer: ["我", "是", "越南", "人"],
        explanation: "Cấu trúc xưng quốc tịch: Chủ ngữ + 是 + [Tên nước] + 人 (người).",
      },
      {
        id: "b-ch-1-8",
        type: "short_translate",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["dịch_câu", "chào_hỏi"],
        prompt: "Dịch câu sau sang tiếng Trung: 'Tôi là học sinh.'",
        correctAnswer: ["我是学生", "我是学生。"],
        explanation: "Đại từ '我' (tôi), động từ '是' (là), danh từ '学生' (học sinh). Pinyin: Wǒ shì xuésheng.",
      },
      {
        id: "b-ch-1-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["trợ_từ_nghi_vấn"],
        prompt: "在陈述句末尾加上助词 '吗'，句子会变成：",
        options: ["疑问句", "感叹句", "祈使句", "否定句"],
        correctAnswer: "疑问句",
        explanation: "Trợ từ nghi vấn '吗' (ma) đặt cuối câu trần thuật để biến câu đó thành câu hỏi Có/Không.",
      },
      {
        id: "b-ch-1-10",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["xếp_câu", "chữ_bất_cử"],
        prompt: "Sắp xếp thành câu phủ định đúng: 'Tôi không phải là giáo viên.'",
        tiles: ["我", "不是", "老师", "。"],
        correctAnswer: ["我", "不是", "老师", "。"],
        explanation: "Phủ định của '是' là '不是' (bú shì). Lưu ý: '不' (thanh 4) khi đứng trước âm tiết thanh 4 sẽ biến điệu thành thanh 2 'bú'.",
        pinyin: "Wǒ bú shì lǎoshī.",
        vietnamese: "Tôi không phải là giáo viên.",
      },
    ],
  },
  {
    id: "basic-chao-hoi-2",
    topicId: "basic-chao-hoi",
    levelId: "basic",
    title: "Hỏi quốc tịch & Nghề nghiệp",
    description: "Mở rộng mẫu câu hỏi quê quán, công việc: 哪国人, 做什么工作, 医生.",
    questions: [
      {
        id: "b-ch-2-1",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["ngữ_pháp_câu_hỏi", "quốc_tịch"],
        prompt: "Sắp xếp thành câu hỏi: 'Bạn là người nước nào?'",
        tiles: ["你", "是", "哪", "国", "人", "？"],
        correctAnswer: ["你", "是", "哪", "国", "人", "？"],
        explanation: "Cấu trúc hỏi quốc tịch: 你是哪国人？ (Nǐ shì nǎ guó rén?). '哪' = nào, '国' = nước.",
        pinyin: "Nǐ shì nǎ guó rén?",
      },
      {
        id: "b-ch-2-2",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["từ_vựng", "nghề_nghiệp"],
        prompt: "生病去医院看病时，为你诊断治疗的人是：",
        options: ["护士", "医生", "老师", "司机"],
        correctAnswer: "医生",
        explanation: "'医生' (yīshēng) mang nghĩa là bác sĩ/thầy thuốc.",
      },
      {
        id: "b-ch-2-3",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["trợ_từ", "hỏi_lại"],
        prompt: "Chọn từ thích hợp: '我是越南人，你___？' (Tôi là người Việt Nam, còn bạn thì sao?)",
        options: ["啊", "吗", "呢", "吧"],
        correctAnswer: "呢",
        explanation: "Trợ từ ngữ khí '呢' (ne) dùng sau đại từ/danh từ tạo câu hỏi tỉnh lược: 'Còn ... thì sao?'.",
      },
      {
        id: "b-ch-2-4",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["quốc_gia", "từ_vựng"],
        prompt: "Nối tên các quốc gia sau với nghĩa tiếng Việt:",
        pairs: [
          { id: "q1", left: "中国 (Zhōngguó)", right: "Trung Quốc" },
          { id: "q2", left: "越南 (Yuènán)", right: "Việt Nam" },
          { id: "q3", left: "美国 (Měiguó)", right: "Nước Mỹ" },
          { id: "q4", left: "日本 (Rìběn)", right: "Nhật Bản" },
        ],
        correctAnswer: { q1: "Trung Quốc", q2: "Việt Nam", q3: "Nước Mỹ", q4: "Nhật Bản" },
        explanation: "Tên các quốc gia phổ biến trong HSK 1 - 2.",
      },
      {
        id: "b-ch-2-5",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe"],
        prompt: "听录音，选出符合句意的陈述：",
        chineseText: "他爸爸也是医生。",
        pinyin: "Tā bàba yě shì yīshēng.",
        options: ["我爸爸在医院", "他想当医生", "他爸爸是汉语老师", "他爸爸也是医生"],
        correctAnswer: "他爸爸也是医生",
        explanation: "Phó từ '也' (yě) nghĩa là 'cũng', đứng trước động từ '是'.",
      },
      {
        id: "b-ch-2-6",
        type: "pinyin_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["phiên_âm"],
        prompt: "Chọn pinyin đúng của từ '工作' (công việc / làm việc):",
        options: ["gōngzuò", "góngzuò", "gōngzhuò", "gǒngzuò"],
        correctAnswer: "gōngzuò",
        explanation: "Chữ '工' phiên âm là gōng (thanh 1), '作' là zuò (thanh 4).",
      },
      {
        id: "b-ch-2-7",
        type: "short_translate",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["dịch_câu"],
        prompt: "Dịch câu sau sang tiếng Trung: 'Tôi cũng là người Việt Nam.'",
        correctAnswer: ["我也是越南人", "我也是越南人。"],
        explanation: "Cấu trúc: 我 (tôi) + 也 (cũng) + 是 (là) + 越南人 (người Việt Nam).",
      },
      {
        id: "b-ch-2-8",
        type: "listen_word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe", "xếp_câu"],
        prompt: "Nghe và sắp xếp lại câu tiếng Trung:",
        chineseText: "请问，您贵姓？",
        pinyin: "Qǐngwèn, nín guìxìng?",
        tiles: ["您", "请问", "贵姓", "？", "，"],
        correctAnswer: ["请问", "，", "您", "贵姓", "？"],
        explanation: "'请问，您贵姓？' là cách hỏi họ lịch sự trang trọng trong tiếng Trung.",
      },
      {
        id: "b-ch-2-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["ngữ_pháp"],
        prompt: "关于代词 '您' 的用法，下列哪项正确？",
        options: ["与 '你' 没有区别", "表示尊敬，用于长辈或初次见面的人", "用于平辈或好朋友之间", "是阴性第三人称代词"],
        correctAnswer: "表示尊敬，用于长辈或初次见面的人",
        explanation: "Chữ '您' phía dưới có bộ 'Tâm' (心), biểu thị sự tôn trọng từ đáy lòng đối với người nghe.",
      },
      {
        id: "b-ch-2-10",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp các từ: 'Thầy Vương dạy chúng tôi tiếng Trung.'",
        tiles: ["王老师", "教", "我们", "汉语", "。"],
        correctAnswer: ["王老师", "教", "我们", "汉语", "。"],
        explanation: "Cấu trúc câu vị ngữ song tân ngữ: Chủ ngữ (王老师) + 教 (dạy) + Tân ngữ 1 (我们) + Tân ngữ 2 (汉语).",
        pinyin: "Wáng lǎoshī jiāo wǒmen Hànyǔ.",
      },
    ],
  },
  {
    "id": "basic-chao-hoi-3",
    "topicId": "basic-chao-hoi",
    "levelId": "basic",
    "title": "HSK 1–2 chuẩn: Đối đáp, Danh xưng & Năng lực",
    "description": "Câu hỏi luyện tập chuẩn HSK 1–2 (H20901 & Đề cương khung mới) về giao tiếp, học tập và hỏi thăm.",
    "questions": [
      {
        "id": "b-ch-3-1",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h20901",
          "luyện_nghe"
        ],
        "prompt": "Nghe (H20901 · Đọc/Nghe) — Hai người nói chuyện về điều gì?",
        "chineseText": "大家好！我姓王，今天很高兴认识大家。",
        "pinyin": "Dàjiā hǎo! Wǒ xìng Wáng, jīntiān hěn gāoxìng rènshi dàjiā.",
        "options": [
          "Chào hỏi và giới thiệu họ của mình",
          "Hỏi đường đến ga tàu",
          "Mua vé xem phim",
          "Hẹn giờ ăn cơm tối"
        ],
        "correctAnswer": "Chào hỏi và giới thiệu họ của mình",
        "explanation": "大家好 (chào mọi người), 我姓王 (tôi họ Vương), 很高兴认识大家 (rất vui được làm quen với mọi người)."
      },
      {
        "id": "b-ch-3-2",
        "type": "fill_in_blank",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "hsk2_khung_mới",
          "ngữ_pháp"
        ],
        "prompt": "Hoàn thành câu chuẩn HSK 2: \"她______我以前的学生，现在也是医生了。\"",
        "options": [
          "是",
          "有",
          "在",
          "去"
        ],
        "correctAnswer": "是",
        "explanation": "是 dùng để nối chủ ngữ và danh từ định danh: 她是我以前的学生 (Cô ấy là học sinh trước đây của tôi)."
      },
      {
        "id": "b-ch-3-3",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h20901",
          "đọc_hiểu"
        ],
        "prompt": "Trích H20901: \"A: 喂，请问张老师在吗？ B: 他去北京了，下星期才回来。\" — Thầy Trương đang ở đâu?",
        "options": [
          "Đang ở văn phòng",
          "Đã đi Bắc Kinh rồi",
          "Đang ở nhà",
          "Đang dạy trên lớp"
        ],
        "correctAnswer": "Đã đi Bắc Kinh rồi",
        "explanation": "他去北京了，下星期才回来 = Thầy ấy đi Bắc Kinh rồi, tuần sau mới về."
      },
      {
        "id": "b-ch-3-4",
        "type": "matching",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "hsk1_2_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng xưng hô & giao tiếp chuẩn HSK 1–2:",
        "pairs": [
          {
            "id": "p1",
            "left": "同学",
            "right": "Bạn học"
          },
          {
            "id": "p2",
            "left": "同事",
            "right": "Đồng nghiệp"
          },
          {
            "id": "p3",
            "left": "介绍",
            "right": "Giới thiệu"
          },
          {
            "id": "p4",
            "left": "欢迎",
            "right": "Hoan nghênh / Chào đón"
          }
        ],
        "correctAnswer": {
          "p1": "Bạn học",
          "p2": "Đồng nghiệp",
          "p3": "Giới thiệu",
          "p4": "Hoan nghênh / Chào đón"
        },
        "explanation": "同学 (tóngxué), 同事 (tóngshì - HSK 2), 介绍 (jièshào), 欢迎 (huānyíng)."
      },
      {
        "id": "b-ch-3-5",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h20901",
          "luyện_nghe"
        ],
        "prompt": "Nghe và chọn câu trả lời phù hợp nhất:",
        "chineseText": "谢谢您帮了我这么多忙！",
        "pinyin": "Xièxie nín bāng le wǒ zhème duō máng!",
        "options": [
          "不客气，这是我应该做的。",
          "对不起，我不知道。",
          "没关系，请坐。",
          "再见，明天见。"
        ],
        "correctAnswer": "不客气，这是我应该做的。",
        "explanation": "Đáp lại lời cảm ơn \"谢谢\" bằng \"不客气\" (Đừng khách sáo)."
      },
      {
        "id": "b-ch-3-6",
        "type": "pinyin_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "hsk2_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"帮助\" (giúp đỡ):",
        "options": [
          "bāngzhù",
          "bǎngzhù",
          "bāngzhǔ",
          "bàngzhù"
        ],
        "correctAnswer": "bāngzhù",
        "explanation": "帮 (bāng, thanh 1) + 助 (zhù, thanh 4)."
      },
      {
        "id": "b-ch-3-7",
        "type": "short_translate",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-chao-hoi",
        "tags": [
          "hsk1_khung_mới",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Tôi rất vui được quen biết bạn.\"",
        "correctAnswer": [
          "认识你很高兴",
          "我认识你很高兴",
          "认识你我很高兴",
          "很高兴认识你",
          "很高兴认识你。"
        ],
        "explanation": "Mẫu câu kinh điển HSK 1: 认识你很高兴 / 很高兴认识你 (Hěn gāoxìng rènshi nǐ)."
      },
      {
        "id": "b-ch-3-8",
        "type": "listen_word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "hsk2_khung_mới",
          "xếp_câu"
        ],
        "chineseText": "请问，您贵姓？",
        "pinyin": "Qǐngwèn, nín guìxìng?",
        "prompt": "Nghe và sắp xếp lại câu hỏi lịch sự:",
        "tiles": [
          "贵姓",
          "请问，",
          "您",
          "？"
        ],
        "correctAnswer": [
          "请问，",
          "您",
          "贵姓",
          "？"
        ],
        "explanation": "您贵姓 (Nín guìxìng) là cách hỏi họ trang trọng trong tiếng Trung."
      },
      {
        "id": "b-ch-3-9",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "hsk2_khung_mới",
          "ngữ_pháp"
        ],
        "prompt": "Chọn câu hỏi ĐÚNG khi muốn hỏi quê quán của người khác:",
        "options": [
          "你是哪国人？",
          "你是谁国人？",
          "你去哪国人？",
          "你有哪国人？"
        ],
        "correctAnswer": "你是哪国人？",
        "explanation": "哪 (nǎ) = nào; 你是哪国人？ = Bạn là người nước nào?"
      },
      {
        "id": "b-ch-3-10",
        "type": "word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h20901",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp thành câu hoàn chỉnh: \"Chúng tôi đều là đồng nghiệp.\"",
        "tiles": [
          "我们",
          "都是",
          "同事",
          "。"
        ],
        "correctAnswer": [
          "我们",
          "都是",
          "同事",
          "。"
        ],
        "explanation": "都 (dōu) đứng trước động từ 是: 我们都是同事。",
        "pinyin": "Wǒmen dōu shì tóngshì."
      }
    ]
  },
  {
    "id": "basic-chao-hoi-4",
    "topicId": "basic-chao-hoi",
    "levelId": "basic",
    "title": "Tổng hợp chuẩn HSK 1–2: Chào hỏi & Giao tiếp",
    "description": "Câu hỏi trích xuất từ đề thi thật HSK 1 (H10000) & HSK 2 (H20901) về chào hỏi, giới thiệu và hội thoại cơ bản.",
    "questions": [
      {
        "id": "b-ch-4-1",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h10000",
          "luyện_nghe",
          "nghề_nghiệp"
        ],
        "prompt": "Nghe (Câu 8 · H10000) và chọn nghề nghiệp của người bạn:",
        "chineseText": "我朋友是老师。",
        "pinyin": "Wǒ péngyou shì lǎoshī.",
        "options": [
          "学生 (Học sinh)",
          "医生 (Bác sĩ)",
          "老师 (Giáo viên)",
          "司机 (Tài xế)"
        ],
        "correctAnswer": "老师 (Giáo viên)",
        "explanation": "Câu gốc H10000: 我朋友是老师 (Bạn tôi là giáo viên)."
      },
      {
        "id": "b-ch-4-2",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h10000",
          "luyện_nghe",
          "xưng_hô"
        ],
        "prompt": "Nghe (Câu 9 · H10000) và chọn lời mời đúng:",
        "chineseText": "李小姐，请坐。",
        "pinyin": "Lǐ xiǎojiě, qǐng zuò.",
        "options": [
          "王先生，请进",
          "李小姐，请坐",
          "张老师，再见",
          "谢谢你，不客气"
        ],
        "correctAnswer": "李小姐，请坐",
        "explanation": "Câu gốc H10000: 李小姐，请坐 (Cô Lý, mời ngồi). 小姐 (xiǎojiě) dùng để xưng hô lịch sự với phụ nữ trẻ."
      },
      {
        "id": "b-ch-4-3",
        "type": "multiple_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h10000",
          "đọc_hiểu",
          "xưng_hô"
        ],
        "prompt": "Đọc đoạn hội thoại (Câu 15 · H10000): \"A: 他们是谁？ B: 他们三个都是我的学生。\" — Ba người đó là ai?",
        "options": [
          "Bạn của A",
          "Thầy giáo của B",
          "Học sinh của B",
          "Đồng nghiệp của B"
        ],
        "correctAnswer": "Học sinh của B",
        "explanation": "他们三个都是我的学生 = Cả ba người họ đều là học sinh của tôi."
      },
      {
        "id": "b-ch-4-4",
        "type": "matching",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h20901",
          "đối_đáp"
        ],
        "prompt": "Nối câu giao tiếp chuẩn HSK 2 (H20901) với lời đáp phù hợp:",
        "pairs": [
          {
            "id": "p1",
            "left": "大家好！我姓王。",
            "right": "欢迎您！"
          },
          {
            "id": "p2",
            "left": "我们要向您学习！",
            "right": "不客气！"
          },
          {
            "id": "p3",
            "left": "你们认识？",
            "right": "对，我们是同学。"
          },
          {
            "id": "p4",
            "left": "请坐，喝杯茶吧。",
            "right": "谢谢！"
          }
        ],
        "correctAnswer": {
          "p1": "欢迎您！",
          "p2": "不客气！",
          "p3": "对，我们是同学。",
          "p4": "谢谢！"
        },
        "explanation": "Các cặp hội thoại trích từ phần Đọc hiểu HSK 2 (H20901): 向您学习 (học hỏi anh/chị), 认识 (quen biết)."
      },
      {
        "id": "b-ch-4-5",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h10000",
          "luyện_nghe",
          "ngôn_ngữ"
        ],
        "prompt": "Nghe (Câu 17 · H10000) và chọn nội dung đúng:",
        "chineseText": "我会说汉语，我能写一些汉字。",
        "pinyin": "Wǒ huì shuō Hànyǔ, wǒ néng xiě yìxiē Hànzì.",
        "options": [
          "Tôi không biết nói tiếng Trung",
          "Tôi biết nói tiếng Trung và viết được một ít chữ Hán",
          "Tôi chỉ biết đọc sách tiếng Anh",
          "Tôi viết chữ Hán rất nhanh"
        ],
        "correctAnswer": "Tôi biết nói tiếng Trung và viết được một ít chữ Hán",
        "explanation": "会说汉语 (biết nói tiếng Hán), 能写一些汉字 (có thể viết một ít chữ Hán)."
      },
      {
        "id": "b-ch-4-6",
        "type": "pinyin_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "hsk2_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng cho từ HSK 2 \"介绍\" (giới thiệu):",
        "options": [
          "jièshào",
          "jiěshāo",
          "jiēshǎo",
          "jièshǎo"
        ],
        "correctAnswer": "jièshào",
        "explanation": "介绍 đọc là jièshào (cả hai âm tiết đều mang thanh 4)."
      },
      {
        "id": "b-ch-4-7",
        "type": "fill_in_blank",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h20901",
          "ngữ_pháp_hsk2"
        ],
        "prompt": "Hoàn thành câu chuẩn HSK 2 (H20901): \"我们______向您学习！\" (Chúng tôi muốn học hỏi từ ngài!)",
        "options": [
          "要",
          "会",
          "能",
          "在"
        ],
        "correctAnswer": "要",
        "explanation": "我们要向您学习！(Trích câu 51, H20901). 向 + đối tượng + 学习 = học hỏi ai đó."
      },
      {
        "id": "b-ch-4-8",
        "type": "listen_word_order",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h10000",
          "xếp_câu"
        ],
        "chineseText": "我会说汉语。",
        "pinyin": "Wǒ huì shuō Hànyǔ.",
        "prompt": "Nghe và sắp xếp lại câu:",
        "tiles": [
          "汉语",
          "会",
          "说",
          "我",
          "。"
        ],
        "correctAnswer": [
          "我",
          "会",
          "说",
          "汉语",
          "。"
        ],
        "explanation": "Cấu trúc: Chủ ngữ (我) + Động từ năng nguyện (会) + Động từ (说) + Tân ngữ (汉语)."
      },
      {
        "id": "b-ch-4-9",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h20901",
          "đọc_hiểu"
        ],
        "prompt": "Trích H20901 (Câu 31): \"A: 你的汉语真不错！ B: 哪里，听说还可以，读和写不好。\" — Trình độ tiếng Trung của B thế nào?",
        "options": [
          "Nghe nói đọc viết đều rất giỏi",
          "Nghe nói tạm được, đọc và viết chưa tốt",
          "Chỉ biết viết chữ Hán",
          "Hoàn toàn không biết nói"
        ],
        "correctAnswer": "Nghe nói tạm được, đọc và viết chưa tốt",
        "explanation": "听说还可以 (nghe nói cũng tạm được), 读和写不好 (đọc và viết không tốt)."
      },
      {
        "id": "b-ch-4-10",
        "type": "word_order",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-chao-hoi",
        "tags": [
          "h10000",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp thành câu hoàn chỉnh (H10000): \"Cả ba người họ đều là học sinh của tôi.\"",
        "tiles": [
          "他们三个",
          "都是",
          "我的",
          "学生",
          "。"
        ],
        "correctAnswer": [
          "他们三个",
          "都是",
          "我的",
          "学生",
          "。"
        ],
        "explanation": "他们三个 (ba người họ) + 都是 (đều là) + 我的学生 (học sinh của tôi).",
        "pinyin": "Tāmen sān gè dōu shì wǒ de xuésheng."
      }
    ]
  },

  // ==================== TOPIC: GIA ĐÌNH & SỐ ĐẾM ====================
  {
    id: "basic-gia-dinh-1",
    topicId: "basic-gia-dinh",
    levelId: "basic",
    title: "Thành viên gia đình & Lượng từ 口",
    description: "Học các từ chỉ người nhà: 爸爸, 妈妈, 哥哥, 妹妹 và lượng từ đếm nhân khẩu '口'.",
    questions: [
      {
        id: "b-gd-1-1",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["lượng_từ", "hỏi_số_lượng"],
        prompt: "Sắp xếp thành câu: 'Nhà bạn có mấy người?'",
        tiles: ["你家", "有", "几", "口", "人", "？"],
        correctAnswer: ["你家", "有", "几", "口", "人", "？"],
        explanation: "'口' (kǒu) là lượng từ chuyên dùng để đếm nhân khẩu trong gia đình. Cấu trúc: 有 + 几 + 口 + 人？",
        pinyin: "Nǐ jiā yǒu jǐ kǒu rén?",
      },
      {
        id: "b-gd-1-2",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["từ_vựng_gia_đình"],
        prompt: "家中年龄比自己小的女性同辈称作：",
        options: ["妹妹", "姐姐", "妈妈", "女儿"],
        correctAnswer: "妹妹",
        explanation: "妹妹 (mèimei) = em gái, 姐姐 (jiějie) = chị gái, 哥哥 (gēge) = anh trai, 弟弟 (dìdi) = em trai.",
      },
      {
        id: "b-gd-1-3",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["gia_đình"],
        prompt: "Ghép các thành viên gia đình sau với nghĩa tương ứng:",
        pairs: [
          { id: "gd1", left: "爸爸 (bàba)", right: "Bố" },
          { id: "gd2", left: "妈妈 (māma)", right: "Mẹ" },
          { id: "gd3", left: "哥哥 (gēge)", right: "Anh trai" },
          { id: "gd4", left: "弟弟 (dìdi)", right: "Em trai" },
        ],
        correctAnswer: { gd1: "Bố", gd2: "Mẹ", gd3: "Anh trai", gd4: "Em trai" },
        explanation: "Bốn từ chỉ quan hệ ruột thịt thường gặp nhất.",
      },
      {
        id: "b-gd-1-4",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["động_từ_sở_hữu"],
        prompt: "Chọn động từ thích hợp: '我___一个姐姐。' (Tôi có một người chị gái.)",
        options: ["个", "有", "是", "在"],
        correctAnswer: "有",
        explanation: "'有' (yǒu) biểu thị sự sở hữu (có). Phủ định của nó là '没有' (méiyǒu - không có).",
      },
      {
        id: "b-gd-1-5",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["luyện_nghe"],
        prompt: "听录音，说话人家里有几口人？",
        chineseText: "我家有四口人。",
        pinyin: "Wǒ jiā yǒu sì kǒu rén.",
        options: ["五口人", "六口人", "四口人", "三口人"],
        correctAnswer: "四口人",
        explanation: "'四' (sì) là số 4. '四口人' = 4 người.",
      },
      {
        id: "b-gd-1-6",
        type: "pinyin_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["phiên_âm"],
        prompt: "Chọn pinyin đúng của số 4 (四) và số 10 (十):",
        options: ["shì và sì", "shí và sì", "sī và shí", "sì và shí"],
        correctAnswer: "sì và shí",
        explanation: "Số 4 là âm đầu lưỡi trước 'sì' (thanh 4). Số 10 là âm uốn lưỡi 'shí' (thanh 2).",
      },
      {
        id: "b-gd-1-7",
        type: "short_translate",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Tôi không có anh trai.'",
        correctAnswer: ["我没有哥哥", "我没有哥哥。"],
        explanation: "Phủ định của '有' bắt buộc dùng '没有', không được dùng '不有'.",
      },
      {
        id: "b-gd-1-8",
        type: "listen_word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["luyện_nghe"],
        chineseText: "我爱我的家。",
        pinyin: "Wǒ ài wǒ de jiā.",
        prompt: "Nghe và sắp xếp lại câu:",
        tiles: ["的", "家", "我", "爱", "我", "。"],
        correctAnswer: ["我", "爱", "我", "的", "家", "。"],
        explanation: "爱 (yêu), 家 (nhà/gia đình). Cả câu: Tôi yêu gia đình của tôi.",
      },
      {
        id: "b-gd-1-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["lượng_từ"],
        prompt: "Lượng từ thông dụng nhất trong tiếng Trung dùng cho người và đồ vật là:",
        options: ["个 (ge)", "只 (zhī)", "本 (běn)", "张 (zhāng)"],
        correctAnswer: "个 (ge)",
        explanation: "'个' là lượng từ vạn năng và phổ biến nhất trong tiếng Trung.",
      },
      {
        id: "b-gd-1-10",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp câu: 'Anh trai tôi năm nay 20 tuổi.'",
        tiles: ["我哥哥", "今年", "二十", "岁", "。"],
        correctAnswer: ["我哥哥", "今年", "二十", "岁", "。"],
        explanation: "Câu vị ngữ danh từ biểu thị tuổi tác không cần dùng '是': Chủ ngữ + [Số đếm] + 岁.",
        pinyin: "Wǒ gēge jīnnián èrshí suì.",
      },
    ],
  },
  {
    id: "basic-gia-dinh-2",
    topicId: "basic-gia-dinh",
    levelId: "basic",
    title: "Số đếm từ 1 đến 100 & Tuổi tác",
    description: "Nắm vững quy tắc số đếm: 一, 二, 两, 十, 百 và cách hỏi tuổi 几岁, 多大.",
    questions: [
      {
        id: "b-gd-2-1",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["số_đếm"],
        prompt: "Số '28' viết bằng chữ Hán là:",
        options: ["两十八", "二十八", "二十两", "八十二"],
        correctAnswer: "二十八",
        explanation: "Quy tắc số chục: 2 (二) + 10 (十) + 8 (八) = 二十八 (èrshíbā).",
      },
      {
        id: "b-gd-2-2",
        grammarPointId: "hoi-tuoi-duo-da-le",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["hỏi_tuổi"],
        prompt: "Sắp xếp câu hỏi tuổi cho người cùng trang lứa: 'Bạn năm nay bao nhiêu tuổi?'",
        tiles: ["你", "今年", "多大", "了", "？"],
        correctAnswer: ["你", "今年", "多大", "了", "？"],
        explanation: "'多大' (duō dà) dùng hỏi tuổi người lớn/bạn bè. '几岁' (jǐ suì) thường hỏi trẻ em dưới 10 tuổi.",
        pinyin: "Nǐ jīnnián duō dà le?",
      },
      {
        id: "b-gd-2-3",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["phân_biệt_er_liang"],
        prompt: "Điền chữ số thích hợp trước lượng từ '个': '我有___个弟弟。' (Tôi có hai đứa em trai.)",
        options: ["二", "双", "两", "两二"],
        correctAnswer: "两",
        explanation: "Khi đứng trước lượng từ, số 2 bắt buộc dùng '两' (liǎng), không dùng '二' (èr).",
      },
      {
        id: "b-gd-2-4",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["số_đếm"],
        prompt: "Nối số tiếng Trung với giá trị tương ứng:",
        pairs: [
          { id: "num1", left: "五 (wǔ)", right: "5" },
          { id: "num2", left: "七 (qī)", right: "7" },
          { id: "num3", left: "九 (jiǔ)", right: "9" },
          { id: "num4", left: "一百 (yī bǎi)", right: "100" },
        ],
        correctAnswer: { num1: "5", num2: "7", num3: "9", num4: "100" },
        explanation: "Số đếm cơ bản trong tiếng Trung.",
      },
      {
        id: "b-gd-2-5",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["luyện_nghe"],
        prompt: "听录音，说话人的儿子今年几岁？",
        chineseText: "我儿子今年五岁了。",
        pinyin: "Wǒ érzi jīnnián wǔ suì le.",
        options: ["四岁", "十五岁", "五十岁", "五岁"],
        correctAnswer: "五岁",
        explanation: "'儿子' (con trai) + '五岁' (5 tuổi).",
      },
      {
        id: "b-gd-2-6",
        type: "pinyin_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["phiên_âm"],
        prompt: "Chọn pinyin đúng của từ '女儿' (con gái):",
        options: ["nǚ'ér", "nǚ'ěr", "nú'ěr", "nǔ'ér"],
        correctAnswer: "nǚ'ér",
        explanation: "Chữ 女 mang nguyên âm ü có dấu hai chấm: nǚ.",
      },
      {
        id: "b-gd-2-7",
        type: "short_translate",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Tôi có hai người bạn.'",
        correctAnswer: ["我有两个朋友", "我有两个朋友。"],
        explanation: "Lưu ý dùng '两' trước lượng từ '个': 两 (liǎng) + 个 (ge) + 朋友 (péngyou).",
      },
      {
        id: "b-gd-2-8",
        type: "listen_word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["luyện_nghe"],
        chineseText: "她女儿非常漂亮。",
        pinyin: "Tā nǚ'ér fēicháng piàoliang.",
        prompt: "Nghe và sắp xếp lại các từ:",
        tiles: ["漂亮", "非常", "她女儿", "。"],
        correctAnswer: ["她女儿", "非常", "漂亮", "。"],
        explanation: "非常 (vô cùng/rất), 漂亮 (xinh đẹp). Cả câu: Con gái cô ấy vô cùng xinh đẹp.",
      },
      {
        id: "b-gd-2-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["ngữ_pháp"],
        prompt: "Để hỏi tuổi người lớn tuổi một cách kính trọng, ta dùng cụm nào?",
        options: [
          "你几岁？",
          "您多大年纪了？",
          "你多大？",
          "你多少岁？",
        ],
        correctAnswer: "您多大年纪了？",
        explanation: "Với người lớn tuổi, dùng '您多大年纪了？' hoặc '您高寿？' để thể hiện sự lễ độ.",
      },
      {
        id: "b-gd-2-10",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-gia-dinh",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp câu: 'Ông nội tôi năm nay 70 tuổi.'",
        tiles: ["我爷爷", "今年", "七十", "岁", "。"],
        correctAnswer: ["我爷爷", "今年", "七十", "岁", "。"],
        explanation: "爷爷 (yéye) = ông nội. Cả câu: Wǒ yéye jīnnián qīshí suì.",
      },
    ],
  },
  {
    "id": "basic-gia-dinh-3",
    "topicId": "basic-gia-dinh",
    "levelId": "basic",
    "title": "HSK 1–2 chuẩn: Gia đình, Thú cưng & So sánh 比",
    "description": "Câu hỏi luyện tập chuẩn HSK 1–2 (H20901 & Đề cương khung mới) về gia đình, thú cưng và cấu trúc so sánh.",
    "questions": [
      {
        "id": "b-gd-3-1",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 54 · H20901) — Người nói hỏi về con vật nào?",
        "chineseText": "小狗怎么了？它今天怎么不吃东西？",
        "pinyin": "Xiǎogǒu zěnme le? Tā jīntiān zěnme bù chī dōngxi?",
        "options": [
          "Con mèo (小猫)",
          "Con chó nhỏ (小狗)",
          "Con chim (小鸟)",
          "Con cá (小鱼)"
        ],
        "correctAnswer": "Con chó nhỏ (小狗)",
        "explanation": "小狗怎么了 = Chú chó nhỏ bị làm sao thế?"
      },
      {
        "id": "b-gd-3-2",
        "type": "fill_in_blank",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "lượng_từ"
        ],
        "prompt": "Chọn lượng từ đúng: \"我家有四______人：爸爸、妈妈、弟弟和我。\"",
        "options": [
          "口",
          "本",
          "件",
          "张"
        ],
        "correctAnswer": "口",
        "explanation": "Lượng từ \"口\" (kǒu) dùng để đếm thành viên trong gia đình."
      },
      {
        "id": "b-gd-3-3",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "đọc_hiểu"
        ],
        "prompt": "Trích H20901 (Câu 55): \"弟弟没有他高。\" — Câu nào sau đây diễn đạt đúng ý này?",
        "options": [
          "Em trai cao hơn anh ấy",
          "Em trai không cao bằng anh ấy",
          "Hai người cao bằng nhau",
          "Em trai rất thấp"
        ],
        "correctAnswer": "Em trai không cao bằng anh ấy",
        "explanation": "Cấu trúc so sánh phủ định \"A 没有 B + Tính từ\" = A không bằng B."
      },
      {
        "id": "b-gd-3-4",
        "type": "matching",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "hsk1_2_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng gia đình & trường học HSK 1–2:",
        "pairs": [
          {
            "id": "p1",
            "left": "哥哥",
            "right": "Anh trai"
          },
          {
            "id": "p2",
            "left": "妻子",
            "right": "Vợ"
          },
          {
            "id": "p3",
            "left": "教室",
            "right": "Phòng học"
          },
          {
            "id": "p4",
            "left": "孩子",
            "right": "Con cái / Trẻ con"
          }
        ],
        "correctAnswer": {
          "p1": "Anh trai",
          "p2": "Vợ",
          "p3": "Phòng học",
          "p4": "Con cái / Trẻ con"
        },
        "explanation": "哥哥 (gēge), 妻子 (qīzi), 教室 (jiàoshì), 孩子 (háizi)."
      },
      {
        "id": "b-gd-3-5",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "hsk2_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe và chọn thông tin đúng về gia đình:",
        "chineseText": "姐姐每天早上七点去医院上班。",
        "pinyin": "Jiějie měitiān zǎoshang qī diǎn qù yīyuàn shàngbān.",
        "options": [
          "Chị gái đi học lúc 7 giờ",
          "Chị gái đi làm ở bệnh viện lúc 7 giờ sáng",
          "Chị gái đi làm lúc 8 giờ tối",
          "Chị gái làm việc ở trường học"
        ],
        "correctAnswer": "Chị gái đi làm ở bệnh viện lúc 7 giờ sáng",
        "explanation": "去医院上班 = đi bệnh viện làm việc."
      },
      {
        "id": "b-gd-3-6",
        "type": "pinyin_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "hsk2_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"妻子\" (người vợ):",
        "options": [
          "qīzi",
          "qìzǐ",
          "xīzi",
          "qǐzì"
        ],
        "correctAnswer": "qīzi",
        "explanation": "妻 đọc là qī (thanh 1), 子 đọc thanh nhẹ (zi)."
      },
      {
        "id": "b-gd-3-7",
        "type": "short_translate",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "hsk2_khung_mới",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Bố tôi năm nay 50 tuổi.\"",
        "correctAnswer": [
          "我爸爸今年五十岁",
          "我爸爸今年五十岁。",
          "我爸爸今年50岁",
          "我爸爸今年50岁。"
        ],
        "explanation": "我爸爸今年五十岁 (Wǒ bàba jīnnián wǔshí suì)."
      },
      {
        "id": "b-gd-3-8",
        "type": "listen_word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "xếp_câu"
        ],
        "chineseText": "弟弟没有他高。",
        "pinyin": "Dìdi méiyǒu tā gāo.",
        "prompt": "Nghe (Câu 55 · H20901) và sắp xếp câu:",
        "tiles": [
          "没有",
          "高",
          "弟弟",
          "他",
          "。"
        ],
        "correctAnswer": [
          "弟弟",
          "没有",
          "他",
          "高",
          "。"
        ],
        "explanation": "A + 没有 + B + Tính từ (Em trai không cao bằng anh ấy)."
      },
      {
        "id": "b-gd-3-9",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "hsk2_khung_mới",
          "ngữ_pháp"
        ],
        "prompt": "Trong câu \"妈妈正在做饭呢\", từ \"正在……呢\" diễn tả điều gì?",
        "options": [
          "Hành động đã kết thúc",
          "Hành động đang diễn ra ở hiện tại",
          "Hành động sẽ xảy ra tuần sau",
          "Hành động không bao giờ xảy ra"
        ],
        "correctAnswer": "Hành động đang diễn ra ở hiện tại",
        "explanation": "正在 + Động từ + 呢 biểu thị hành động đang tiếp diễn (Mẹ đang nấu cơm)."
      },
      {
        "id": "b-gd-3-10",
        "grammarPointId": "so-sanh-bi",
        "type": "word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu: 'Anh trai tôi cao hơn tôi.'",
        "tiles": [
          "我哥哥",
          "比",
          "我",
          "高",
          "。"
        ],
        "correctAnswer": [
          "我哥哥",
          "比",
          "我",
          "高",
          "。"
        ],
        "explanation": "Cấu trúc câu so sánh chữ '比': A + 比 + B + Tính từ (我哥哥比我高).",
        "pinyin": "Wǒ gēge bǐ wǒ gāo."
      }
    ]
  },
  {
    "id": "basic-gia-dinh-4",
    "topicId": "basic-gia-dinh",
    "levelId": "basic",
    "title": "Tổng hợp chuẩn HSK 1–2: Gia đình, Trường học & Tuổi tác",
    "description": "Câu hỏi trích xuất từ đề thi thật HSK 1 (H10000) & HSK 2 (H20901) về người thân, trường học và số đếm.",
    "questions": [
      {
        "id": "b-gd-4-1",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h10000",
          "luyện_nghe",
          "gia_đình"
        ],
        "prompt": "Nghe (Câu 10 · H10000) và chọn thông tin đúng:",
        "chineseText": "我儿子在大学读书。",
        "pinyin": "Wǒ érzi zài dàxué dúshū.",
        "options": [
          "Con trai tôi đang học đại học",
          "Con gái tôi là bác sĩ",
          "Em trai tôi đang làm việc",
          "Con trai tôi đang học tiểu học"
        ],
        "correctAnswer": "Con trai tôi đang học đại học",
        "explanation": "我儿子 (con trai tôi) + 在大学 (ở trường đại học) + 读书 (học tập/đọc sách)."
      },
      {
        "id": "b-gd-4-2",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h10000",
          "luyện_nghe",
          "tuổi_tác"
        ],
        "prompt": "Nghe (Câu 19 · H10000) — Con gái của người nói năm nay bao nhiêu tuổi?",
        "chineseText": "我有一个女儿，今年四岁了。",
        "pinyin": "Wǒ yǒu yí gè nǚ’ér, jīnnián sì suì le.",
        "options": [
          "3 tuổi",
          "4 tuổi",
          "5 tuổi",
          "6 tuổi"
        ],
        "correctAnswer": "4 tuổi",
        "explanation": "今年四岁了 = năm nay 4 tuổi rồi."
      },
      {
        "id": "b-gd-4-3",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "đọc_hiểu"
        ],
        "prompt": "Trích H20901 (Câu 47): \"我女儿已经5岁多了，她很喜欢唱歌。\" — Câu nào sau đây ĐÚNG?",
        "options": [
          "Con gái năm nay mới 2 tuổi",
          "Con gái hơn 5 tuổi và rất thích hát",
          "Con gái không thích hát",
          "Con trai hơn 5 tuổi"
        ],
        "correctAnswer": "Con gái hơn 5 tuổi và rất thích hát",
        "explanation": "已经5岁多了 (đã hơn 5 tuổi rồi), 很喜欢唱歌 (rất thích hát)."
      },
      {
        "id": "b-gd-4-4",
        "type": "matching",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "hsk2_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng gia đình chuẩn HSK 1–2 với nghĩa tiếng Việt:",
        "pairs": [
          {
            "id": "p1",
            "left": "儿子",
            "right": "Con trai"
          },
          {
            "id": "p2",
            "left": "女儿",
            "right": "Con gái"
          },
          {
            "id": "p3",
            "left": "妹妹",
            "right": "Em gái"
          },
          {
            "id": "p4",
            "left": "丈夫",
            "right": "Chồng"
          }
        ],
        "correctAnswer": {
          "p1": "Con trai",
          "p2": "Con gái",
          "p3": "Em gái",
          "p4": "Chồng"
        },
        "explanation": "儿子 (érzi), 女儿 (nǚ’ér), 妹妹 (mèimei), 丈夫 (zhàngfu - từ vựng HSK 2)."
      },
      {
        "id": "b-gd-4-5",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 23 · H20901) — Em gái sống ở đâu?",
        "chineseText": "妹妹不在家住，她住学校里。",
        "pinyin": "Mèimei bú zài jiā zhù, tā zhù xuéxiào lǐ.",
        "options": [
          "Ở nhà",
          "Ở bệnh viện",
          "Trong trường học",
          "Ở khách sạn"
        ],
        "correctAnswer": "Trong trường học",
        "explanation": "她住学校里 = Cô ấy sống trong trường học (ký túc xá)."
      },
      {
        "id": "b-gd-4-6",
        "type": "pinyin_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "hsk2_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn phiên âm đúng của từ \"丈夫\" (người chồng):",
        "options": [
          "zhàngfu",
          "zhāngfū",
          "zhǎngfu",
          "zhàngfǔ"
        ],
        "correctAnswer": "zhàngfu",
        "explanation": "丈夫 đọc là zhàngfu (âm tiết sau đọc thanh nhẹ)."
      },
      {
        "id": "b-gd-4-7",
        "type": "fill_in_blank",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "ngữ_pháp_hsk2"
        ],
        "prompt": "Trích H20901 (Câu 25): \"刚才______儿子打的电话。\" (Vừa nãy là điện thoại con trai gọi đấy.)",
        "options": [
          "是",
          "有",
          "在",
          "去"
        ],
        "correctAnswer": "是",
        "explanation": "Cấu trúc nhấn mạnh \"是……的\" dùng để nhấn mạnh chủ thể/thời gian/địa điểm của hành động đã xảy ra."
      },
      {
        "id": "b-gd-4-8",
        "type": "listen_word_order",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h10000",
          "xếp_câu"
        ],
        "chineseText": "我儿子在大学读书。",
        "pinyin": "Wǒ érzi zài dàxué dúshū.",
        "prompt": "Nghe và sắp xếp lại câu (H10000):",
        "tiles": [
          "读书",
          "在",
          "我儿子",
          "大学",
          "。"
        ],
        "correctAnswer": [
          "我儿子",
          "在",
          "大学",
          "读书",
          "。"
        ],
        "explanation": "在 + địa điểm (大学) + động từ (读书) là trật tự chuẩn chỉ hành động diễn ra ở đâu."
      },
      {
        "id": "b-gd-4-9",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "số_đếm"
        ],
        "prompt": "Trích H20901 (Câu 33): \"我们学校有两千多学生。\" — Trường đó có bao nhiêu học sinh?",
        "options": [
          "Hơn 200 học sinh",
          "Hơn 2.000 học sinh",
          "Hơn 20.000 học sinh",
          "Đúng 1.200 học sinh"
        ],
        "correctAnswer": "Hơn 2.000 học sinh",
        "explanation": "两千 (liǎng qiān) = 2.000; 两千多 = hơn 2.000."
      },
      {
        "id": "b-gd-4-10",
        "type": "word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-gia-dinh",
        "tags": [
          "h20901",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp thành câu hoàn chỉnh (H20901): \"Hôm nay là sinh nhật của bố.\"",
        "tiles": [
          "今天",
          "是",
          "爸爸",
          "的",
          "生日",
          "。"
        ],
        "correctAnswer": [
          "今天",
          "是",
          "爸爸",
          "的",
          "生日",
          "。"
        ],
        "explanation": "爸爸的生日 (sinh nhật của bố).",
        "pinyin": "Jīntiān shì bàba de shēngrì."
      }
    ]
  },

  // ==================== TOPIC: MUA SẮM & ĂN UỐNG ====================
  {
    id: "basic-mua-sam-1",
    topicId: "basic-mua-sam",
    levelId: "basic",
    title: "Hỏi giá & Tiền tệ Trung Quốc",
    description: "Hỏi giá cả: 多少钱, 太贵了, 块, 元, 角, 分.",
    questions: [
      {
        id: "b-ms-1-1",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["hỏi_giá"],
        prompt: "Sắp xếp thành câu: 'Cái này bao nhiêu tiền?'",
        tiles: ["这个", "多少", "钱", "？"],
        correctAnswer: ["这个", "多少", "钱", "？"],
        explanation: "Cấu trúc hỏi giá kinh điển: [Đồ vật] + 多少钱？ (duōshao qián).",
        pinyin: "Zhè ge duōshao qián?",
      },
      {
        id: "b-ms-1-2",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["mặc_cả"],
        prompt: "Khi muốn nói 'Đắt quá rồi, rẻ một chút đi', bạn nói:",
        options: [
          "太贵了，便宜一点儿吧。",
          "不买了，太便宜了。",
          "我要买两件。",
          "太好吃了，多来一点儿吧。",
        ],
        correctAnswer: "太贵了，便宜一点儿吧。",
        explanation: "太贵了 (đắt quá), 便宜一点儿吧 (rẻ một chút đi). '便宜' (piányi) = rẻ.",
      },
      {
        id: "b-ms-1-3",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["tiền_tệ"],
        prompt: "Trong khẩu ngữ, đơn vị tiền tệ '元' (tệ) thường được gọi là:",
        options: ["毛 (máo)", "块 (kuài)", "分 (fēn)", "斤 (jīn)"],
        correctAnswer: "块 (kuài)",
        explanation: "Trong văn nói, '元' được gọi là '块', '角' được gọi là '毛'.",
      },
      {
        id: "b-ms-1-4",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["đồ_uống"],
        prompt: "Ghép tên đồ uống tiếng Trung với nghĩa tiếng Việt:",
        pairs: [
          { id: "dr1", left: "水 (shuǐ)", right: "Nước lọc" },
          { id: "dr2", left: "茶 (chá)", right: "Trà" },
          { id: "dr3", left: "咖啡 (kāfēi)", right: "Cà phê" },
          { id: "dr4", left: "牛奶 (niúnǎi)", right: "Sữa bò" },
        ],
        correctAnswer: { dr1: "Nước lọc", dr2: "Trà", dr3: "Cà phê", dr4: "Sữa bò" },
        explanation: "Tên các loại đồ uống thông dụng bậc sơ cấp.",
      },
      {
        id: "b-ms-1-5",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe"],
        prompt: "听录音，这个苹果多少钱一个？",
        chineseText: "这个苹果三块钱一个。",
        pinyin: "Zhè ge píngguǒ sān kuài qián yí gè.",
        options: ["三十块钱", "五块钱", "三块钱", "十三块钱"],
        correctAnswer: "三块钱",
        explanation: "三块钱 (3 đồng/tệ).",
      },
      {
        id: "b-ms-1-6",
        type: "pinyin_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["phiên_âm"],
        prompt: "Chọn pinyin đúng của từ '苹果' (quả táo):",
        options: ["pínggǔo", "pínggūo", "pīngguǒ", "píngguǒ"],
        correctAnswer: "píngguǒ",
        explanation: "苹 (píng, thanh 2) + 果 (guǒ, thanh 3).",
      },
      {
        id: "b-ms-1-7",
        type: "short_translate",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Tôi muốn mua một cốc cà phê.'",
        correctAnswer: ["我想买一杯咖啡", "我想买一杯咖啡。", "我要买一杯咖啡"],
        explanation: "一杯 (yì bēi) là lượng từ cho đồ đựng trong cốc/ly. Cả câu: Wǒ xiǎng mǎi yì bēi kāfēi.",
      },
      {
        id: "b-ms-1-8",
        type: "listen_word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe"],
        chineseText: "一共五十块钱。",
        pinyin: "Yígòng wǔshí kuài qián.",
        prompt: "Nghe và sắp xếp:",
        tiles: ["五十块钱", "一共", "。"],
        correctAnswer: ["一共", "五十块钱", "。"],
        explanation: "'一共' (yígòng) có nghĩa là tổng cộng. '一共五十块钱' = Tổng cộng 50 tệ.",
      },
      {
        id: "b-ms-1-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["từ_nghị_nghịch"],
        prompt: "Từ trái nghĩa với '贵' (guì - đắt) là:",
        options: ["便宜 (piányi)", "多 (duō)", "少 (shǎo)", "大 (dà)"],
        correctAnswer: "便宜 (piányi)",
        explanation: "贵 (đắt) đối lập với 便宜 (rẻ).",
      },
      {
        id: "b-ms-1-10",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Bạn muốn mua gì?'",
        tiles: ["你", "想买", "什么", "？"],
        correctAnswer: ["你", "想买", "什么", "？"],
        explanation: "想 (muốn), 买 (mua), 什么 (cái gì). Cả câu: Nǐ xiǎng mǎi shénme?",
      },
    ],
  },
  {
    id: "basic-mua-sam-2",
    topicId: "basic-mua-sam",
    levelId: "basic",
    title: "Gọi món ăn tại nhà hàng",
    description: "Các món ăn quen thuộc: 米饭, 面条, 包子, 饺子 và cách gọi món.",
    questions: [
      {
        id: "b-ms-2-1",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["món_ăn"],
        prompt: "中国人日常碗里最常吃的白色主食是：",
        options: ["饺子", "米饭", "面条", "包子"],
        correctAnswer: "米饭",
        explanation: "米饭 (mǐfàn) = cơm trắng, 面条 (miàntiáo) = mì sợi, 饺子 (jiǎozi) = sủi cảo.",
      },
      {
        id: "b-ms-2-2",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["gọi_món"],
        prompt: "Sắp xếp câu: 'Tôi muốn ăn mì sợi.'",
        tiles: ["我想", "吃", "面条", "。"],
        correctAnswer: ["我想", "吃", "面条", "。"],
        explanation: "想 (muốn) + 吃 (ăn) + 面条 (mì). Pinyin: Wǒ xiǎng chī miàntiáo.",
      },
      {
        id: "b-ms-2-3",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["lượng_từ_bát"],
        prompt: "Điền lượng từ cho bát súp: '服务员，请来一___汤。'",
        options: ["张 (zhāng)", "本 (běn)", "碗 (wǎn)", "杯 (bēi)"],
        correctAnswer: "碗 (wǎn)",
        explanation: "'碗' (wǎn) là lượng từ cho bát/tô (ví dụ: 一碗米饭, 一碗汤).",
      },
      {
        id: "b-ms-2-4",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["ẩm_thực"],
        prompt: "Ghép các món ăn Trung Hoa nổi tiếng với tên tiếng Việt:",
        pairs: [
          { id: "fd1", left: "饺子 (jiǎozi)", right: "Sủi cảo" },
          { id: "fd2", left: "包子 (bāozi)", right: "Bánh bao" },
          { id: "fd3", left: "烤鸭 (kǎoyā)", right: "Vịt quay" },
          { id: "fd4", left: "火锅 (huǒguō)", right: "Lẩu" },
        ],
        correctAnswer: { fd1: "Sủi cảo", fd2: "Bánh bao", fd3: "Vịt quay", fd4: "Lẩu" },
        explanation: "Các món ăn tiêu biểu trong văn hóa ẩm thực Trung Quốc.",
      },
      {
        id: "b-ms-2-5",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe"],
        prompt: "听录音，说话人觉得中国菜怎么样？",
        chineseText: "中国菜很好吃。",
        pinyin: "Zhōngguó cài hěn hǎochī.",
        options: ["中国菜很辣", "越南菜很好吃", "不喜欢吃中国菜", "中国菜很好吃"],
        correctAnswer: "中国菜很好吃",
        explanation: "好吃 (hǎochī) nghĩa là ngon (dùng cho thức ăn). Với đồ uống dùng 好喝 (hǎohē).",
      },
      {
        id: "b-ms-2-6",
        type: "pinyin_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["phiên_âm"],
        prompt: "Pinyin đúng của từ '服务员' (nhân viên phục vụ) là:",
        options: ["fúwùyuán", "fùwùyuán", "fūwùyuán", "fúwùyúan"],
        correctAnswer: "fúwùyuán",
        explanation: "服 (fú) + 务 (wù) + 员 (yuán).",
      },
      {
        id: "b-ms-2-7",
        type: "short_translate",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Phục vụ, tính tiền!'",
        correctAnswer: ["服务员买单", "服务员，买单！", "买单", "结账"],
        explanation: "'买单' (mǎidān) hoặc '结账' (jiézhàng) là khẩu ngữ thanh toán tiền hóa đơn.",
      },
      {
        id: "b-ms-2-8",
        type: "listen_word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe"],
        chineseText: "你想喝点儿什么？",
        pinyin: "Nǐ xiǎng hē diǎnr shénme?",
        prompt: "Nghe và sắp xếp:",
        tiles: ["喝点儿", "你想", "什么", "？"],
        correctAnswer: ["你想", "喝点儿", "什么", "？"],
        explanation: "Cụm '喝点儿什么' = uống chút gì đó.",
      },
      {
        id: "b-ms-2-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["đồ_uống_đồ_ăn"],
        prompt: "Để khen trà ngon, người Trung Quốc dùng từ nào?",
        options: ["好看", "好喝", "好听", "好吃"],
        correctAnswer: "好喝",
        explanation: "Thức uống dùng 好喝 (ngon), thức ăn dùng 好吃, thị giác dùng 好看 (đẹp), âm thanh dùng 好听 (hay).",
      },
      {
        id: "b-ms-2-10",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-mua-sam",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Cho tôi một ly nước ấm.'",
        tiles: ["给我", "一杯", "温水", "。"],
        correctAnswer: ["给我", "一杯", "温水", "。"],
        explanation: "给我 (cho tôi), 一杯 (một ly), 温水 (nước ấm).",
        pinyin: "Gěi wǒ yì bēi wēnshuǐ.",
      },
    ],
  },
  {
    "id": "basic-mua-sam-3",
    "topicId": "basic-mua-sam",
    "levelId": "basic",
    "title": "HSK 1–2 chuẩn: Mua sắm, Quần áo & Đồ uống",
    "description": "Câu hỏi luyện tập chuẩn HSK 1–2 (H20901 & Đề cương khung mới) về quần áo, màu sắc, quán ăn và số lượng.",
    "questions": [
      {
        "id": "b-ms-3-1",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe và chọn đáp án đúng — Khách hàng muốn uống gì?",
        "chineseText": "我不喝咖啡，请给我一杯热茶吧。",
        "pinyin": "Wǒ bù hē kāfēi, qǐng gěi wǒ yì bēi rè chá ba.",
        "options": [
          "Một ly cà phê đá",
          "Một tách trà nóng",
          "Một chai nước lọc",
          "Một ly sữa tươi"
        ],
        "correctAnswer": "Một tách trà nóng",
        "explanation": "一杯热茶 = một cốc/tách trà nóng."
      },
      {
        "id": "b-ms-3-2",
        "type": "fill_in_blank",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "h20901",
          "lượng_từ"
        ],
        "prompt": "Chọn lượng từ đúng cho quần áo: \"这______白色的衣服很好看。\"",
        "options": [
          "件",
          "张",
          "个",
          "条"
        ],
        "correctAnswer": "件",
        "explanation": "Lượng từ \"件\" (jiàn) dùng cho áo/quần áo nói chung (这件衣服)."
      },
      {
        "id": "b-ms-3-3",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "đọc_hiểu"
        ],
        "prompt": "Đọc hội thoại: \"A: 这些苹果多少钱一斤？ B: 五块钱一斤，您买两斤吧。\" — Nếu mua 2 cân táo thì hết bao nhiêu tiền?",
        "options": [
          "5 tệ",
          "10 tệ",
          "15 tệ",
          "20 tệ"
        ],
        "correctAnswer": "10 tệ",
        "explanation": "5 tệ 1 cân (斤 = 0,5 kg), mua 2 cân hết 10 tệ."
      },
      {
        "id": "b-ms-3-4",
        "type": "matching",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk1_2_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng đồ dùng & ẩm thực HSK 1–2:",
        "pairs": [
          {
            "id": "p1",
            "left": "咖啡",
            "right": "Cà phê"
          },
          {
            "id": "p2",
            "left": "鸡蛋",
            "right": "Trứng gà"
          },
          {
            "id": "p3",
            "left": "牛奶",
            "right": "Sữa bò"
          },
          {
            "id": "p4",
            "left": "手表",
            "right": "Đồng hồ đeo tay"
          }
        ],
        "correctAnswer": {
          "p1": "Cà phê",
          "p2": "Trứng gà",
          "p3": "Sữa bò",
          "p4": "Đồng hồ đeo tay"
        },
        "explanation": "咖啡 (kāfēi), 鸡蛋 (jīdàn), 牛奶 (niúnǎi), 手表 (shǒubiǎo)."
      },
      {
        "id": "b-ms-3-5",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe và chọn màu sắc của chiếc điện thoại mới:",
        "chineseText": "我买了一个黑色的手机，爸爸买了一个白色的。",
        "pinyin": "Wǒ mǎi le yí gè hēisè de shǒujī, bàba mǎi le yí gè báisè de.",
        "options": [
          "Màu đỏ",
          "Màu đen",
          "Màu trắng",
          "Màu xanh"
        ],
        "correctAnswer": "Màu đen",
        "explanation": "我买了一个黑色的手机 = Tôi mua một chiếc điện thoại màu đen."
      },
      {
        "id": "b-ms-3-6",
        "type": "pinyin_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"鸡蛋\" (trứng gà):",
        "options": [
          "jīdàn",
          "jìdàn",
          "jīdǎn",
          "qīdàn"
        ],
        "correctAnswer": "jīdàn",
        "explanation": "鸡 (jī, thanh 1) + 蛋 (dàn, thanh 4)."
      },
      {
        "id": "b-ms-3-7",
        "type": "short_translate",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk1_khung_mới",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Tôi muốn mua hai quyển sách.\"",
        "correctAnswer": [
          "我想买两本书",
          "我想买两本书。",
          "我要买两本书",
          "我要买两本书。"
        ],
        "explanation": "Số đếm 2 đi với lượng từ dùng 两 (liǎng), không dùng 二: 两本书."
      },
      {
        "id": "b-ms-3-8",
        "type": "listen_word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "xếp_câu"
        ],
        "chineseText": "这件衣服有点儿贵。",
        "pinyin": "Zhè jiàn yīfu yǒudiǎnr guì.",
        "prompt": "Nghe và sắp xếp lại câu:",
        "tiles": [
          "有点儿",
          "这件",
          "贵",
          "衣服",
          "。"
        ],
        "correctAnswer": [
          "这件",
          "衣服",
          "有点儿",
          "贵",
          "。"
        ],
        "explanation": "有点儿 + Tính từ (hơi...) thường dùng với nghĩa không hài lòng (hơi đắt)."
      },
      {
        "id": "b-ms-3-9",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "ngữ_pháp"
        ],
        "prompt": "Chọn câu ĐÚNG khi hỏi mua món đồ có giá tiền:",
        "options": [
          "这个杯子多少钱？",
          "这个杯子几钱？",
          "这个杯子什么钱？",
          "这个杯子哪钱？"
        ],
        "correctAnswer": "这个杯子多少钱？",
        "explanation": "Hỏi giá tiền luôn dùng \"多少钱\" (duōshao qián)."
      },
      {
        "id": "b-ms-3-10",
        "type": "word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu: \"Cái bàn này rất đẹp.\"",
        "tiles": [
          "这个",
          "桌子",
          "非常",
          "漂亮",
          "。"
        ],
        "correctAnswer": [
          "这个",
          "桌子",
          "非常",
          "漂亮",
          "。"
        ],
        "explanation": "非常 (fēicháng) = vô cùng, rất.",
        "pinyin": "Zhè gè zhuōzi fēicháng piàoliang."
      }
    ]
  },
  {
    "id": "basic-mua-sam-4",
    "topicId": "basic-mua-sam",
    "levelId": "basic",
    "title": "Tổng hợp chuẩn HSK 1–2: Mua sắm, Giá cả & Ẩm thực",
    "description": "Câu hỏi trích xuất từ đề thi thật HSK 1 (H10000) & HSK 2 (H20901) về mua đồ, hỏi giá và ăn uống.",
    "questions": [
      {
        "id": "b-ms-4-1",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-mua-sam",
        "tags": [
          "h10000",
          "luyện_nghe",
          "giá_cả"
        ],
        "prompt": "Nghe (Câu 11 · H10000) — Chiếc ghế này giá bao nhiêu tiền?",
        "chineseText": "这个椅子多少钱？七十块。",
        "pinyin": "Zhè gè yǐzi duōshao qián? Qīshí kuài.",
        "options": [
          "17 tệ",
          "70 tệ",
          "77 tệ",
          "107 tệ"
        ],
        "correctAnswer": "70 tệ",
        "explanation": "七十块 = 70 tệ (đồng Nhân dân tệ)."
      },
      {
        "id": "b-ms-4-2",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-mua-sam",
        "tags": [
          "h10000",
          "luyện_nghe",
          "mua_sắm"
        ],
        "prompt": "Nghe (Câu 13 · H10000) — Người kia vừa đi đâu về?",
        "chineseText": "你去哪儿了？我去买了些东西。",
        "pinyin": "Nǐ qù nǎr le? Wǒ qù mǎi le xiē dōngxi.",
        "options": [
          "Đi ăn cơm",
          "Đi mua một ít đồ",
          "Đi xem phim",
          "Đi bệnh viện"
        ],
        "correctAnswer": "Đi mua một ít đồ",
        "explanation": "买了些东西 = đã mua một ít đồ đạc."
      },
      {
        "id": "b-ms-4-3",
        "type": "multiple_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-mua-sam",
        "tags": [
          "h10000",
          "ẩm_thực"
        ],
        "prompt": "Trích H10000 (Câu 14): \"A: 今天我请你吃饭。 B: 太好了，我想吃中国菜。\" — B muốn ăn gì?",
        "options": [
          "Món ăn Trung Quốc",
          "Hoa quả",
          "Bánh mì",
          "Cơm rang"
        ],
        "correctAnswer": "Món ăn Trung Quốc",
        "explanation": "我想吃中国菜 = Tôi muốn ăn món ăn Trung Quốc."
      },
      {
        "id": "b-ms-4-4",
        "type": "matching",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng mua sắm HSK 1–2 với nghĩa tương ứng:",
        "pairs": [
          {
            "id": "p1",
            "left": "便宜",
            "right": "Rẻ"
          },
          {
            "id": "p2",
            "left": "西瓜",
            "right": "Dưa hấu"
          },
          {
            "id": "p3",
            "left": "椅子",
            "right": "Cái ghế"
          },
          {
            "id": "p4",
            "left": "块钱",
            "right": "Đồng (tiền)"
          }
        ],
        "correctAnswer": {
          "p1": "Rẻ",
          "p2": "Dưa hấu",
          "p3": "Cái ghế",
          "p4": "Đồng (tiền)"
        },
        "explanation": "便宜 (piányi), 西瓜 (xīguā), 椅子 (yǐzi), 块钱 (kuài qián)."
      },
      {
        "id": "b-ms-4-5",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "h20901",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 21 · H20901) — Người nói muốn mua loại quả nào?",
        "chineseText": "天气太热了，我想买一个西瓜。",
        "pinyin": "Tiānqì tài rè le, wǒ xiǎng mǎi yí gè xīguā.",
        "options": [
          "Táo (苹果)",
          "Dưa hấu (西瓜)",
          "Chuối (香蕉)",
          "Nho (葡萄)"
        ],
        "correctAnswer": "Dưa hấu (西瓜)",
        "explanation": "Trời nóng quá, tôi muốn mua một quả dưa hấu (西瓜)."
      },
      {
        "id": "b-ms-4-6",
        "type": "pinyin_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "hsk2_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"便宜\" (rẻ):",
        "options": [
          "piányi",
          "biànyí",
          "piānyí",
          "piànyì"
        ],
        "correctAnswer": "piányi",
        "explanation": "Khi mang nghĩa \"rẻ\", 便宜 đọc là piányi (âm tiết sau thanh nhẹ)."
      },
      {
        "id": "b-ms-4-7",
        "type": "fill_in_blank",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "h20901",
          "từ_vựng"
        ],
        "prompt": "Trích H20901 (Câu 46): \"这件衣服九百多块钱，很______。\" (Chiếc áo này hơn 900 tệ, rất rẻ.)",
        "options": [
          "便宜",
          "高兴",
          "远",
          "高"
        ],
        "correctAnswer": "便宜",
        "explanation": "Câu gốc H20901: 九百多块钱，很便宜。"
      },
      {
        "id": "b-ms-4-8",
        "type": "listen_word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "h20901",
          "xếp_câu"
        ],
        "chineseText": "这个椅子太高了。",
        "pinyin": "Zhè gè yǐzi tài gāo le.",
        "prompt": "Nghe (Câu 32 · H20901) và sắp xếp câu:",
        "tiles": [
          "高",
          "椅子",
          "这个",
          "了",
          "太",
          "。"
        ],
        "correctAnswer": [
          "这个",
          "椅子",
          "太",
          "高",
          "了",
          "。"
        ],
        "explanation": "Cấu trúc \"太 + tính từ + 了\" biểu thị mức độ quá mức (cao quá rồi)."
      },
      {
        "id": "b-ms-4-9",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-mua-sam",
        "tags": [
          "h20901",
          "đọc_hiểu"
        ],
        "prompt": "Trích H20901 (Câu 46): \"那件衣服九百多块钱，我觉得很便宜。\" — Người nói nhận xét gì về giá chiếc áo?",
        "options": [
          "Giá rất đắt",
          "Giá rất rẻ",
          "Không bán nữa",
          "Chỉ có màu trắng"
        ],
        "correctAnswer": "Giá rất rẻ",
        "explanation": "我觉得很便宜 = Tôi thấy rất rẻ."
      },
      {
        "id": "b-ms-4-10",
        "type": "word_order",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-mua-sam",
        "tags": [
          "h10000",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp thành câu hoàn chỉnh: \"Chiếc ghế này bảy mươi đồng.\"",
        "tiles": [
          "这个",
          "椅子",
          "七十",
          "块钱",
          "。"
        ],
        "correctAnswer": [
          "这个",
          "椅子",
          "七十",
          "块钱",
          "。"
        ],
        "explanation": "这个椅子 (chiếc ghế này) + 七十块钱 (70 đồng).",
        "pinyin": "Zhè gè yǐzi qīshí kuài qián."
      }
    ]
  },

  // ==================== TOPIC: THỜI GIAN & SINH HOẠT ====================
  {
    id: "basic-thoi-gian-1",
    topicId: "basic-thoi-gian",
    levelId: "basic",
    title: "Xem giờ & Các mốc trong ngày",
    description: "Học cách nói giờ: 点, 分, 半, 刻 và các buổi: 早上, 中午, 晚上.",
    questions: [
      {
        id: "b-tg-1-1",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["hỏi_giờ"],
        prompt: "Sắp xếp thành câu: 'Bây giờ là mấy giờ rồi?'",
        tiles: ["现在", "几点", "了", "？"],
        correctAnswer: ["现在", "几点", "了", "？"],
        explanation: "Cấu trúc hỏi giờ: 现在几点了？ (Xiànzài jǐ diǎn le?).",
        pinyin: "Xiànzài jǐ diǎn le?",
      },
      {
        id: "b-tg-1-2",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["xem_giờ"],
        prompt: "时间表达 '八点半' 对应的是数字时间：",
        options: ["8:30", "8:00", "8:15", "7:45"],
        correctAnswer: "8:30",
        explanation: "半 (bàn) nghĩa là một nửa (30 phút).",
      },
      {
        id: "b-tg-1-3",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["giờ_khắc"],
        prompt: "在汉语中，十五分钟称为一刻钟，'九点一___' 代表 9:15。",
        options: ["秒", "刻", "点", "分"],
        correctAnswer: "刻",
        explanation: "1 刻 = 15 phút.",
      },
      {
        id: "b-tg-1-4",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["các_buổi_trong_ngày"],
        prompt: "Ghép các buổi trong ngày với nghĩa tiếng Việt:",
        pairs: [
          { id: "tm1", left: "早上 (zǎoshang)", right: "Buổi sáng sớm" },
          { id: "tm2", left: "中午 (zhōngwǔ)", right: "Buổi trưa" },
          { id: "tm3", left: "下午 (xiàwǔ)", right: "Buổi chiều" },
          { id: "tm4", left: "晚上 (wǎnshang)", right: "Buổi tối" },
        ],
        correctAnswer: { tm1: "Buổi sáng sớm", tm2: "Buổi trưa", tm3: "Buổi chiều", tm4: "Buổi tối" },
        explanation: "Trật tự thời gian từ sáng tới tối.",
      },
      {
        id: "b-tg-1-5",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["luyện_nghe"],
        prompt: "听录音，说话人每天早上几点起床？",
        chineseText: "我每天早上六点起床。",
        pinyin: "Wǒ měitiān zǎoshang liù diǎn qǐchuáng.",
        options: ["早上七点", "晚上六点", "早上六点", "早上五点半"],
        correctAnswer: "早上六点",
        explanation: "早上六点 (6 giờ sáng) + 起床 (thức dậy).",
      },
      {
        id: "b-tg-1-6",
        type: "pinyin_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["phiên_âm"],
        prompt: "Chọn pinyin đúng của từ '睡觉' (ngủ):",
        options: ["suìjiào", "shuíjiào", "shuìjué", "shuìjiào"],
        correctAnswer: "shuìjiào",
        explanation: "睡 (shuì, thanh 4) + 觉 (jiào, thanh 4).",
      },
      {
        id: "b-tg-1-7",
        type: "short_translate",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Bây giờ là 7 giờ tối.'",
        correctAnswer: ["现在是晚上七点", "现在晚上七点", "现在是晚上七点。"],
        explanation: "Quy tắc: từ lớn đến bé, buổi (晚上) đặt trước giờ (七点).",
      },
      {
        id: "b-tg-1-8",
        type: "listen_word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["luyện_nghe"],
        chineseText: "我们差十分十二点吃饭。",
        pinyin: "Wǒmen chà shí fēn shí'èr diǎn chīfàn.",
        prompt: "Nghe và sắp xếp:",
        tiles: ["吃饭", "差十分十二点", "我们", "。"],
        correctAnswer: ["我们", "差十分十二点", "吃饭", "。"],
        explanation: "'差十分十二点' = 12 giờ kém 10 phút. Trạng ngữ thời gian đứng trước động từ.",
      },
      {
        id: "b-tg-1-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["thứ_tự_thời_gian"],
        prompt: "在汉语语序中，时间状语通常放置在：",
        options: ["动词之前 (主语前后)", "放在宾语之后", "任意位置", "必须在句末"],
        correctAnswer: "动词之前 (主语前后)",
        explanation: "Quy tắc ngữ pháp tiếng Trung: Trạng ngữ chỉ thời gian luôn đứng trước động từ vị ngữ.",
      },
      {
        id: "b-tg-1-10",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp câu: 'Buổi chiều tôi đi thư viện đọc sách.'",
        tiles: ["我", "下午", "去图书馆", "看书", "。"],
        correctAnswer: ["我", "下午", "去图书馆", "看书", "。"],
        explanation: "Cấu trúc liên động: Đi đâu (去图书馆) làm gì (看书).",
        pinyin: "Wǒ xiàwǔ qù túshūguǎn kànshū.",
      },
    ],
  },
  {
    id: "basic-thoi-gian-2",
    topicId: "basic-thoi-gian",
    levelId: "basic",
    title: "Thứ, ngày, tháng, năm",
    description: "Nắm vững cách biểu đạt lịch biểu: 年, 月, 号/日, 星期.",
    questions: [
      {
        id: "b-tg-2-1",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["thứ_trong_tuần"],
        prompt: "如果今天是星期二，那么明天就是：",
        options: ["星期二", "星期三", "星期四", "星期天"],
        correctAnswer: "星期三",
        explanation: "Lưu ý quy tắc lệch 1: 星期一 = Thứ Hai, 星期二 = Thứ Ba, 星期三 = Thứ Tư,... 星期日/星期天 = Chủ Nhật.",
      },
      {
        id: "b-tg-2-2",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["hỏi_ngày"],
        prompt: "Sắp xếp câu: 'Hôm nay là ngày mấy tháng mấy?'",
        tiles: ["今天", "是", "几月", "几号", "？"],
        correctAnswer: ["今天", "是", "几月", "几号", "？"],
        explanation: "Quy tắc lớn trước bé sau: Tháng (月) đứng trước ngày (号).",
        pinyin: "Jīntiān shì jǐ yuè jǐ hào?",
      },
      {
        id: "b-tg-2-3",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["hôm_nay_ngày_mai"],
        prompt: "Điền từ: '昨天是星期五，明天是___。'",
        options: ["星期天", "星期六", "星期日", "星期一"],
        correctAnswer: "星期日",
        explanation: "Hôm qua (昨天) là thứ Sáu -> Hôm nay (今天) là thứ Bảy -> Ngày mai (明天) là Chủ Nhật (星期日).",
      },
      {
        id: "b-tg-2-4",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["mốc_thời_gian"],
        prompt: "Ghép các từ chỉ mốc thời gian:",
        pairs: [
          { id: "dy1", left: "昨天 (zuótiān)", right: "Hôm qua" },
          { id: "dy2", left: "今天 (jīntiān)", right: "Hôm nay" },
          { id: "dy3", left: "明天 (míngtiān)", right: "Ngày mai" },
          { id: "dy4", left: "后天 (hòutiān)", right: "Ngày kia" },
        ],
        correctAnswer: { dy1: "Hôm qua", dy2: "Hôm nay", dy3: "Ngày mai", dy4: "Ngày kia" },
        explanation: "Chuỗi từ vựng chỉ ngày quen thuộc.",
      },
      {
        id: "b-tg-2-5",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["luyện_nghe"],
        prompt: "Nghe và cho biết ngày sinh nhật của bạn ấy:",
        chineseText: "我的生日是九月二号。",
        pinyin: "Wǒ de shēngrì shì jiǔ yuè èr hào.",
        options: ["Ngày 20 tháng 9", "Ngày 9 tháng 9", "Ngày 9 tháng 2", "Ngày 2 tháng 9"],
        correctAnswer: "Ngày 2 tháng 9",
        explanation: "九月 (tháng 9) + 二号 (ngày 2).",
      },
      {
        id: "b-tg-2-6",
        type: "pinyin_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["phiên_âm"],
        prompt: "Pinyin đúng của từ '星期天' (Chủ Nhật) là:",
        options: ["xīngqītiān", "xīngqítiān", "xíngqītiān", "xīngqìtiān"],
        correctAnswer: "xīngqītiān",
        explanation: "星 (xīng, thanh 1) + 期 (qī, thanh 1) + 天 (tiān, thanh 1).",
      },
      {
        id: "b-tg-2-7",
        type: "short_translate",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Hôm nay là thứ Bảy.'",
        correctAnswer: ["今天是星期六", "今天是星期六。", "今天星期六"],
        explanation: "Thứ Bảy = 星期六 (xīngqīliù).",
      },
      {
        id: "b-tg-2-8",
        type: "listen_word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["luyện_nghe"],
        chineseText: "他明年去中国留学。",
        pinyin: "Tā míngnián qù Zhōngguó liúxué.",
        prompt: "Nghe và sắp xếp:",
        tiles: ["明年", "去中国", "他", "留学", "。"],
        correctAnswer: ["他", "明年", "去中国", "留学", "。"],
        explanation: "明年 (năm sau), 去中国留学 (đi Trung Quốc du học).",
      },
      {
        id: "b-tg-2-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["năm_tháng"],
        prompt: "如果今年是2026年，那么 '去年' 指的是哪一年？",
        options: ["每年", "2025年", "2026年", "2027年"],
        correctAnswer: "2025年",
        explanation: "去年 (năm ngoái), 今年 (năm nay), 明年 (năm sau).",
      },
      {
        id: "b-tg-2-10",
        type: "word_order",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-thoi-gian",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Năm nay là năm 2026.'",
        tiles: ["今年", "是", "二零二六", "年", "。"],
        correctAnswer: ["今年", "是", "二零二六", "年", "。"],
        explanation: "Đọc năm trong tiếng Trung đọc từng chữ số một: 二零二六年 (èr líng èr liù nián).",
        pinyin: "Jīntiān shì èr líng èr liù nián.",
      },
    ],
  },
  {
    "id": "basic-thoi-gian-3",
    "topicId": "basic-thoi-gian",
    "levelId": "basic",
    "title": "HSK 1–2 chuẩn: Di chuyển, Giờ giấc & Địa điểm",
    "description": "Câu hỏi luyện tập chuẩn HSK 1–2 (H20901 & Đề cương khung mới) về ga tàu, sân bay, giờ giấc và khoảng cách.",
    "questions": [
      {
        "id": "b-tg-3-1",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 52 · H20901) — Người nói hỏi về địa điểm nào?",
        "chineseText": "请问，火车站离这儿远吗？",
        "pinyin": "Qǐngwèn, huǒchēzhàn lí zhèr yuǎn ma?",
        "options": [
          "Sân bay (飞机场)",
          "Ga tàu hỏa (火车站)",
          "Bệnh viện (医院)",
          "Trường học (学校)"
        ],
        "correctAnswer": "Ga tàu hỏa (火车站)",
        "explanation": "火车站离这儿远吗 = Ga tàu hỏa cách đây có xa không?"
      },
      {
        "id": "b-tg-3-2",
        "type": "fill_in_blank",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "giới_từ"
        ],
        "prompt": "Trích H20901 (Câu 52): \"公司______我家不太远，坐公共汽车十五分钟就到。\"",
        "options": [
          "离",
          "比",
          "向",
          "对"
        ],
        "correctAnswer": "离",
        "explanation": "Cấu trúc chỉ khoảng cách: A + 离 + B + 远/近 (A cách B xa/gần)."
      },
      {
        "id": "b-tg-3-3",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "đọc_hiểu"
        ],
        "prompt": "Trích H20901 (Câu 53): \"快点儿吧，已经快8点了，再不走就要迟到了！\"",
        "options": [
          "Bây giờ mới 6 giờ sáng",
          "Sắp 8 giờ rồi, phải đi ngay kẻo muộn",
          "Hôm nay không cần đi làm",
          "Đã 9 giờ tối rồi"
        ],
        "correctAnswer": "Sắp 8 giờ rồi, phải đi ngay kẻo muộn",
        "explanation": "已经快8点了 = Đã sắp 8 giờ rồi; 迟到 = đến muộn."
      },
      {
        "id": "b-tg-3-4",
        "type": "matching",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "hsk2_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng di chuyển & thời gian HSK 1–2:",
        "pairs": [
          {
            "id": "p1",
            "left": "公共汽车",
            "right": "Xe buýt"
          },
          {
            "id": "p2",
            "left": "出租车",
            "right": "Xe taxi"
          },
          {
            "id": "p3",
            "left": "飞机场",
            "right": "Sân bay"
          },
          {
            "id": "p4",
            "left": "小时",
            "right": "Tiếng đồng hồ"
          }
        ],
        "correctAnswer": {
          "p1": "Xe buýt",
          "p2": "Xe taxi",
          "p3": "Sân bay",
          "p4": "Tiếng đồng hồ"
        },
        "explanation": "公共汽车 (gōnggòng qìchē), 出租车 (chūzūchē), 飞机场 (fēijīchǎng), 小时 (xiǎoshí)."
      },
      {
        "id": "b-tg-3-5",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 49 · H20901) — Người nói đang trên đường đi đâu?",
        "chineseText": "我现在正在去机场的路上，二十分钟后到。",
        "pinyin": "Wǒ xiànzài zhèngzài qù jīchǎng de lùshang, èrshí fēnzhōng hòu dào.",
        "options": [
          "Đang ở nhà",
          "Đang trên đường ra sân bay",
          "Đã lên máy bay rồi",
          "Đang ở ga tàu"
        ],
        "correctAnswer": "Đang trên đường ra sân bay",
        "explanation": "在去机场的路上 = đang trên đường đi sân bay."
      },
      {
        "id": "b-tg-3-6",
        "type": "pinyin_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "hsk2_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"火车站\" (ga tàu hỏa):",
        "options": [
          "huǒchēzhàn",
          "huǒchēzhǎn",
          "hǒuchēzhàn",
          "huòchēzhàn"
        ],
        "correctAnswer": "huǒchēzhàn",
        "explanation": "火 (huǒ) + 车 (chē) + 站 (zhàn)."
      },
      {
        "id": "b-tg-3-7",
        "type": "short_translate",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "hsk2_khung_mới",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Từ đây đến sân bay rất xa.\"",
        "correctAnswer": [
          "从这儿到机场很远",
          "从这儿到机场很远。",
          "这儿离机场很远",
          "这儿离机场很远。"
        ],
        "explanation": "从 A 到 B (Từ A đến B) hoặc A 离 B 很远 (A cách B rất xa)."
      },
      {
        "id": "b-tg-3-8",
        "type": "listen_word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "xếp_câu"
        ],
        "chineseText": "火车站离这儿不远。",
        "pinyin": "Huǒchēzhàn lí zhèr bù yuǎn.",
        "prompt": "Nghe và sắp xếp lại câu:",
        "tiles": [
          "离",
          "火车站",
          "不远",
          "这儿",
          "。"
        ],
        "correctAnswer": [
          "火车站",
          "离",
          "这儿",
          "不远",
          "。"
        ],
        "explanation": "火车站 (ga tàu) + 离 (cách) + 这儿 (đây) + 不远 (không xa)."
      },
      {
        "id": "b-tg-3-9",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "đọc_hiểu"
        ],
        "prompt": "Trích H20901 (Câu 50): \"昨天我们在公园玩儿得很高兴。\" — Câu nào sau đây ĐÚNG?",
        "options": [
          "Hôm qua họ ở nhà cả ngày",
          "Hôm qua họ đi công viên chơi rất vui",
          "Hôm qua trời mưa không đi chơi được",
          "Ngày mai họ mới đi công viên"
        ],
        "correctAnswer": "Hôm qua họ đi công viên chơi rất vui",
        "explanation": "玩儿得很高兴 = chơi rất vui vẻ."
      },
      {
        "id": "b-tg-3-10",
        "type": "word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "hsk2_khung_mới",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu: \"Tôi ngồi máy bay đi Bắc Kinh.\"",
        "tiles": [
          "我",
          "坐飞机",
          "去",
          "北京",
          "。"
        ],
        "correctAnswer": [
          "我",
          "坐飞机",
          "去",
          "北京",
          "。"
        ],
        "explanation": "Phương tiện di chuyển + 去 + Địa điểm: 坐飞机去北京.",
        "pinyin": "Wǒ zuò fēijī qù Běijīng."
      }
    ]
  },
  {
    "id": "basic-thoi-gian-4",
    "topicId": "basic-thoi-gian",
    "levelId": "basic",
    "title": "Tổng hợp chuẩn HSK 1–2: Thời gian, Thời tiết & Lịch trình",
    "description": "Câu hỏi trích xuất từ đề thi thật HSK 1 (H10000) & HSK 2 (H20901) về ngày tháng, thời tiết và kế hoạch.",
    "questions": [
      {
        "id": "b-tg-4-1",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h10000",
          "luyện_nghe",
          "ngày_tháng"
        ],
        "prompt": "Nghe (Câu 16 · H10000) — Ngày mai là ngày mấy, thứ mấy?",
        "chineseText": "明天是二月二十五日，星期三。",
        "pinyin": "Míngtiān shì èr yuè èrshíwǔ rì, xīngqīsān.",
        "options": [
          "Ngày 25 tháng 2, thứ Ba",
          "Ngày 25 tháng 2, thứ Tư",
          "Ngày 15 tháng 2, thứ Tư",
          "Ngày 25 tháng 3, thứ Năm"
        ],
        "correctAnswer": "Ngày 25 tháng 2, thứ Tư",
        "explanation": "二月二十五日 = ngày 25 tháng 2; 星期三 = thứ Tư."
      },
      {
        "id": "b-tg-4-2",
        "type": "listen_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h10000",
          "luyện_nghe",
          "thời_tiết"
        ],
        "prompt": "Nghe (Câu 20 · H10000) — Thời tiết hôm qua như thế nào?",
        "chineseText": "昨天下雨了，很冷。",
        "pinyin": "Zuótiān xiàyǔ le, hěn lěng.",
        "options": [
          "Trời nắng, rất nóng",
          "Trời mưa, rất lạnh",
          "Trời nhiều mây, ấm áp",
          "Có tuyết rơi"
        ],
        "correctAnswer": "Trời mưa, rất lạnh",
        "explanation": "昨天下雨了，很冷 = Hôm qua trời mưa, rất lạnh."
      },
      {
        "id": "b-tg-4-3",
        "type": "multiple_choice",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h10000",
          "lịch_trình"
        ],
        "prompt": "Trích H10000 (Câu 18): \"下个月，我和王老师去北京。\" — Khi nào họ đi Bắc Kinh?",
        "options": [
          "Tuần sau",
          "Tháng sau",
          "Ngày mai",
          "Năm sau"
        ],
        "correctAnswer": "Tháng sau",
        "explanation": "下个月 = tháng sau (个 là lượng từ dùng với 月 khi chỉ số tháng hoặc tháng trước/tháng sau)."
      },
      {
        "id": "b-tg-4-4",
        "type": "matching",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "hsk2_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng thời gian & thời tiết HSK 1–2 với nghĩa tiếng Việt:",
        "pairs": [
          {
            "id": "p1",
            "left": "阴天",
            "right": "Trời âm u"
          },
          {
            "id": "p2",
            "left": "下雨",
            "right": "Trời mưa"
          },
          {
            "id": "p3",
            "left": "下个月",
            "right": "Tháng sau"
          },
          {
            "id": "p4",
            "left": "星期三",
            "right": "Thứ Tư"
          }
        ],
        "correctAnswer": {
          "p1": "Trời âm u",
          "p2": "Trời mưa",
          "p3": "Tháng sau",
          "p4": "Thứ Tư"
        },
        "explanation": "阴天 (yīntiān - HSK 2), 下雨 (xiàyǔ), 下个月 (xià ge yuè), 星期三 (xīngqīsān)."
      },
      {
        "id": "b-tg-4-5",
        "type": "listen_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 28 · H20901) — Thời tiết hôm nay ra sao?",
        "chineseText": "今天是阴天，不冷也不热。",
        "pinyin": "Jīntiān shì yīntiān, bù lěng yě bú rè.",
        "options": [
          "Trời mưa to",
          "Trời âm u, không lạnh cũng không nóng",
          "Trời nắng gắt",
          "Rất lạnh"
        ],
        "correctAnswer": "Trời âm u, không lạnh cũng không nóng",
        "explanation": "阴天 (âm u), 不冷也不热 (không lạnh cũng không nóng)."
      },
      {
        "id": "b-tg-4-6",
        "type": "pinyin_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "hsk2_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"阴天\" (trời âm u):",
        "options": [
          "yīntiān",
          "yíntiān",
          "yǐntiān",
          "yìntiān"
        ],
        "correctAnswer": "yīntiān",
        "explanation": "阴 (yīn, thanh 1) + 天 (tiān, thanh 1)."
      },
      {
        "id": "b-tg-4-7",
        "type": "fill_in_blank",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "thời_gian"
        ],
        "prompt": "Trích H20901 (Câu 30): \"我明天______有课，不能去。\" (Chiều mai tôi có tiết học, không đi được.)",
        "options": [
          "下午",
          "昨天",
          "去年",
          "里面"
        ],
        "correctAnswer": "下午",
        "explanation": "明天下午 = chiều ngày mai."
      },
      {
        "id": "b-tg-4-8",
        "type": "listen_word_order",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "xếp_câu"
        ],
        "chineseText": "不睡了，现在就起。",
        "pinyin": "Bú shuì le, xiànzài jiù qǐ.",
        "prompt": "Nghe (Câu 24 · H20901) và sắp xếp câu:",
        "tiles": [
          "起",
          "不睡了，",
          "就",
          "现在",
          "。"
        ],
        "correctAnswer": [
          "不睡了，",
          "现在",
          "就",
          "起",
          "。"
        ],
        "explanation": "Phó từ \"就\" đứng trước động từ biểu thị hành động xảy ra ngay lập tức: 现在就起 (bây giờ dậy ngay)."
      },
      {
        "id": "b-tg-4-9",
        "type": "multiple_choice",
        "hskLevel": 2,
        "version": 1,
        "difficulty": 2,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h20901",
          "lịch_trình"
        ],
        "prompt": "Trích H20901 (Câu 35): \"我买了15号到北京的车票。\" — Người nói sẽ đi Bắc Kinh vào ngày nào?",
        "options": [
          "Ngày 5",
          "Ngày 15",
          "Ngày 25",
          "Hôm nay"
        ],
        "correctAnswer": "Ngày 15",
        "explanation": "15号到北京的车票 = vé xe đi Bắc Kinh ngày 15."
      },
      {
        "id": "b-tg-4-10",
        "type": "word_order",
        "hskLevel": 1,
        "version": 1,
        "difficulty": 1,
        "topicId": "basic-thoi-gian",
        "tags": [
          "h10000",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp thành câu hoàn chỉnh (Câu 12 · H10000): \"Anh ấy lái xe hơn ba năm rồi.\"",
        "tiles": [
          "他",
          "开车",
          "三年",
          "多了",
          "。"
        ],
        "correctAnswer": [
          "他",
          "开车",
          "三年",
          "多了",
          "。"
        ],
        "explanation": "开车 (lái xe) + 三年多了 (hơn 3 năm rồi).",
        "pinyin": "Tā kāichē sān nián duō le."
      }
    ]
  },
  // ==================== ĐỀ MẪU CHÍNH THỨC HSK 1 ====================
];

export const basicLevelTestSampleExams: Exam[] = [
  {
    id: "basic-h10000-sample",
    topicId: "basic-chao-hoi",
    levelId: "basic",
    title: "Đề mẫu chuẩn HSK 1",
    description: "Trích xuất trực tiếp từ bộ đề mẫu chính thức HSK 1: Nghe hiểu Phần 4 & Đọc hiểu Phần 3–4 kèm đáp án chuẩn.",
    questions: [
      {
        id: "b-h10000-1",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe", "hsk1_h10000"],
        chineseText: "明天是二月二十五日，星期三。问：明天是星期几？",
        pinyin: "Míngtiān shì èr yuè èrshíwǔ rì, xīngqīsān. Wèn: Míngtiān shì xīngqī jǐ?",
        prompt: "Nghe đoạn ghi âm và chọn đáp án đúng:",
        options: ["星期二", "星期三", "星期五"],
        correctAnswer: "星期三",
        explanation: "Trong bài nghe nói: '明天是二月二十五日，星期三' (Ngày mai là 25/2, thứ Tư). Đáp án đúng là 星期三 (thứ Tư).",
      },
      {
        id: "b-h10000-2",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe", "hsk1_h10000"],
        chineseText: "我会说汉语，我能写一些汉字。问：他会什么？",
        pinyin: "Wǒ huì shuō Hànyǔ, wǒ néng xiě yìxiē Hànzì. Wèn: Tā huì shénme?",
        prompt: "Nghe đoạn ghi âm và chọn đáp án đúng:",
        options: ["开车", "做饭", "说汉语"],
        correctAnswer: "说汉语",
        explanation: "Người nói chia sẻ '我会说汉语，我能写一些汉字' (Tôi biết nói tiếng Trung, tôi có thể viết một ít chữ Hán). Đáp án là 说汉语.",
      },
      {
        id: "b-h10000-3",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe", "hsk1_h10000"],
        chineseText: "下个月，我和王老师去北京。问：他和谁去北京？",
        pinyin: "Xià ge yuè, wǒ hé Wáng lǎoshī qù Běijīng. Wèn: Tā hé shéi qù Běijīng?",
        prompt: "Nghe đoạn ghi âm và chọn đáp án đúng:",
        options: ["老师", "妈妈", "朋友"],
        correctAnswer: "老师",
        explanation: "'我和王老师去北京' nghĩa là 'Tôi đi Bắc Kinh cùng thầy/cô Vương'. Đáp án đúng là 老师.",
      },
      {
        id: "b-h10000-4",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe", "hsk1_h10000"],
        chineseText: "我有一个女儿，今年四岁了。问：女儿几岁了？",
        pinyin: "Wǒ yǒu yí ge nǚ'ér, jīnnián sì suì le. Wèn: Nǚ'ér jǐ suì le?",
        prompt: "Nghe đoạn ghi âm và chọn đáp án đúng:",
        options: ["4", "7", "10"],
        correctAnswer: "4",
        explanation: "'今年四岁了' (Năm nay 4 tuổi rồi). Đáp án đúng là 4.",
      },
      {
        id: "b-h10000-5",
        type: "listen_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["luyện_nghe", "hsk1_h10000"],
        chineseText: "昨天下雨了，很冷。问：昨天天气怎么样？",
        pinyin: "Zuótiān xià yǔ le, hěn lěng. Wèn: Zuótiān tiānqì zěnmeyàng?",
        prompt: "Nghe đoạn ghi âm và chọn đáp án đúng:",
        options: ["很好", "很热", "很冷"],
        correctAnswer: "很冷",
        explanation: "'昨天下雨了，很冷' (Hôm qua trời mưa, rất lạnh). Đáp án đúng là 很冷.",
      },
      {
        id: "b-h10000-6",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["đọc_hiểu", "hsk1_h10000"],
        chineseText: "你怎么去那个饭店？",
        pinyin: "Nǐ zěnme qù nàge fàndiàn?",
        prompt: "Chọn câu trả lời phù hợp: '你怎么去那个饭店？'",
        options: ["坐出租车。", "7点了。", "苹果。", "20块。"],
        correctAnswer: "坐出租车。",
        explanation: "'怎么去' hỏi đi bằng phương tiện gì ('Bạn đi đến nhà hàng/khách sạn đó bằng cách nào?'), nên trả lời là '坐出租车。' (Đi taxi).",
      },
      {
        id: "b-h10000-7",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["đọc_hiểu", "hsk1_h10000"],
        chineseText: "现在几点了？",
        pinyin: "Xiànzài jǐ diǎn le?",
        prompt: "Chọn câu trả lời phù hợp: '现在几点了？'",
        options: ["7点了。", "中国人。", "苹果。", "坐出租车。"],
        correctAnswer: "7点了。",
        explanation: "'现在几点了？' (Bây giờ mấy giờ rồi?) → trả lời bằng giờ giấc: '7点了。' (7 giờ rồi).",
      },
      {
        id: "b-h10000-8",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["đọc_hiểu", "hsk1_h10000"],
        chineseText: "你爱吃什么水果？",
        pinyin: "Nǐ ài chī shénme shuǐguǒ?",
        prompt: "Chọn câu trả lời phù hợp: '你爱吃什么水果？'",
        options: ["苹果。", "20块。", "7点了。", "好的，谢谢！"],
        correctAnswer: "苹果。",
        explanation: "'什么水果' (trái cây gì) → đáp án là '苹果。' (Táo).",
      },
      {
        id: "b-h10000-9",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["đọc_hiểu", "hsk1_h10000"],
        chineseText: "这个小杯子多少钱？",
        pinyin: "Zhège xiǎo bēizi duōshao qián?",
        prompt: "Chọn câu trả lời phù hợp: '这个小杯子多少钱？'",
        options: ["20块。", "中国人。", "坐出租车。", "苹果。"],
        correctAnswer: "20块。",
        explanation: "'多少钱' hỏi giá tiền ('Cái cốc nhỏ này bao nhiêu tiền?') → trả lời '20块。' (20 tệ).",
      },
      {
        id: "b-h10000-10",
        type: "multiple_choice",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["đọc_hiểu", "hsk1_h10000"],
        chineseText: "你是哪国人？",
        pinyin: "Nǐ shì nǎ guó rén?",
        prompt: "Chọn câu trả lời phù hợp: '你是哪国人？'",
        options: ["中国人。", "20块。", "7点了。", "好的，谢谢！"],
        correctAnswer: "中国人。",
        explanation: "'你是哪国人？' (Bạn là người nước nào?) → trả lời quốc tịch '中国人。' (Người Trung Quốc).",
      },
      {
        id: "b-h10000-11",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["điền_từ", "hsk1_h10000"],
        chineseText: "她上午在学校（ ）。",
        pinyin: "Tā shàngwǔ zài xuéxiào ( ).",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '她上午在学校（ ）。'",
        options: ["学习", "火车站", "家", "看见"],
        correctAnswer: "学习",
        explanation: "在学校学习 (học tập ở trường): 'Buổi sáng cô ấy học ở trường.'",
      },
      {
        id: "b-h10000-12",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["điền_từ", "hsk1_h10000"],
        chineseText: "我7点30分去（ ），10点前回来。",
        pinyin: "Wǒ 7 diǎn 30 fēn qù ( ), 10 diǎn qián huílai.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '我7点30分去（ ），10点前回来。'",
        options: ["火车站", "对不起", "名字", "学习"],
        correctAnswer: "火车站",
        explanation: "去 + địa điểm: 火车站 (ga tàu hỏa). '7 giờ 30 phút tôi đi ga tàu, trước 10 giờ quay về.'",
      },
      {
        id: "b-h10000-13",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["điền_từ", "hsk1_h10000"],
        chineseText: "喂，张先生在（ ）吗？",
        pinyin: "Wéi, Zhāng xiānsheng zài ( ) ma?",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '喂，张先生在（ ）吗？'",
        options: ["家", "名字", "看见", "学习"],
        correctAnswer: "家",
        explanation: "在家 (ở nhà): 'Alo, ông Trương có ở nhà không?'",
      },
      {
        id: "b-h10000-14",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["điền_từ", "hsk1_h10000"],
        chineseText: "女：（ ），我今天不能和你去看医生了。男：没关系。",
        pinyin: "( ), wǒ jīntiān bù néng hé nǐ qù kàn yīshēng le. — Méi guānxi.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '（ ），我今天不能和你去看医生了。'",
        options: ["对不起", "名字", "火车站", "看见"],
        correctAnswer: "对不起",
        explanation: "Bên dưới đáp lại '没关系' (Không sao đâu) nên lời xin lỗi điền '对不起' (Xin lỗi).",
      },
      {
        id: "b-h10000-15",
        type: "fill_in_blank",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["điền_từ", "hsk1_h10000"],
        chineseText: "男：你（ ）爸爸的衣服了吗？女：在桌子后面。",
        pinyin: "Nǐ ( ) bàba de yīfu le ma? — Zài zhuōzi hòumiàn.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '你（ ）爸爸的衣服了吗？'",
        options: ["看见", "家", "学习", "对不起"],
        correctAnswer: "看见",
        explanation: "看见 (nhìn thấy): 'Bạn có thấy quần áo của bố không? — Ở phía sau cái bàn.'",
      },
      {
        id: "b-h10000-16",
        type: "matching",
        hskLevel: 1,
        version: 1,
        difficulty: 1,
        topicId: "basic-chao-hoi",
        tags: ["nối_câu", "hsk1_h10000"],
        prompt: "Nối câu hỏi với câu trả lời đúng:",
        pairs: [
          { id: "p1", left: "你怎么去那个饭店？", pinyin: "Nǐ zěnme qù nàge fàndiàn?", right: "坐出租车。" },
          { id: "p2", left: "现在几点了？", pinyin: "Xiànzài jǐ diǎn le?", right: "7点了。" },
          { id: "p3", left: "你爱吃什么水果？", pinyin: "Nǐ ài chī shénme shuǐguǒ?", right: "苹果。" },
          { id: "p4", left: "这个小杯子多少钱？", pinyin: "Zhège xiǎo bēizi duōshao qián?", right: "20块。" },
          { id: "p5", left: "你是哪国人？", pinyin: "Nǐ shì nǎ guó rén?", right: "中国人。" },
        ],
        distractors: ["好的，谢谢！"],
        correctAnswer: {
          p1: "坐出租车。",
          p2: "7点了。",
          p3: "苹果。",
          p4: "20块。",
          p5: "中国人。",
        },
        explanation: "5 cặp hỏi-đáp giao tiếp cơ bản HSK 1 trích từ Đề mẫu H10000 (câu 31–35).",
      },
    ],
  },
  // ==================== ĐỀ MẪU CHÍNH THỨC HSK 2 (H20901) ====================
  {
    id: "basic-h20901-sample",
    topicId: "basic-mua-sam",
    levelId: "basic",
    title: "Đề mẫu chuẩn HSK 2",
    description: "Trích xuất 14 câu chuẩn HSK 2 (Nghe hiểu & Đọc hiểu) để kết hợp cùng 16 câu HSK 1 tạo thành bài thi vượt cấp Cơ bản 30 câu.",
    questions: [
      {
        id: "b-h20901-1",
        type: "listen_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe", "hsk2_h20901"],
        chineseText: "男：天气太热了，家里有西瓜吗？女：没了，我现在出去买吧。问：女的要去买什么？",
        pinyin: "Tiānqì tài rè le, jiālǐ yǒu xīguā ma? — Méi le, wǒ xiànzài chūqù mǎi ba. Wèn: Nǚ de yào qù mǎi shénme?",
        prompt: "Nghe đoạn hội thoại và chọn đáp án đúng:",
        options: ["牛奶", "苹果", "西瓜"],
        correctAnswer: "西瓜",
        explanation: "Người nam hỏi ở nhà còn dưa hấu (西瓜) không, người nữ bảo hết rồi nên ra ngoài mua ngay. Đáp án đúng là 西瓜.",
      },
      {
        id: "b-h20901-2",
        type: "listen_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe", "hsk2_h20901"],
        chineseText: "女：您是第一次来我们这儿吗？男：不是，去年九月我来过一次。问：男的来过这里几次？",
        pinyin: "Nín shì dì-yī cì lái wǒmen zhèr ma? — Bú shì, qùnián jiǔ yuè wǒ láiguo yí cì. Wèn: Nán de láiguo zhèlǐ jǐ cì?",
        prompt: "Nghe đoạn hội thoại và chọn đáp án đúng:",
        options: ["一次", "两次", "9次"],
        correctAnswer: "两次",
        explanation: "Tháng 9 năm ngoái anh ấy đã đến 1 lần ('来过一次'), cộng thêm lần này nữa tổng cộng là 两次 (2 lần).",
      },
      {
        id: "b-h20901-3",
        type: "listen_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe", "hsk2_h20901"],
        chineseText: "男：鱼真便宜，现在三块钱一斤了。女：我买两斤。问：鱼多少钱一斤？",
        pinyin: "Yú zhēn piányi, xiànzài sān kuài qián yì jīn le. — Wǒ mǎi liǎng jīn. Wèn: Yú duōshao qián yì jīn?",
        prompt: "Nghe đoạn hội thoại và chọn đáp án đúng:",
        options: ["两块钱", "三块钱", "4块钱"],
        correctAnswer: "三块钱",
        explanation: "Trong bài nghe nói rõ: '现在三块钱一斤了' (Bây giờ 3 tệ một cân). Đáp án là 三块钱.",
      },
      {
        id: "b-h20901-4",
        type: "listen_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe", "hsk2_h20901"],
        chineseText: "女：明天下午你去唱歌吗？男：我想去，但是我明天下午有课。问：男的明天下午做什么？",
        pinyin: "Míngtiān xiàwǔ nǐ qù chànggē ma? — Wǒ xiǎng qù, dànshì wǒ míngtiān xiàwǔ yǒu kè. Wèn: Nán de míngtiān xiàwǔ zuò shénme?",
        prompt: "Nghe đoạn hội thoại và chọn đáp án đúng:",
        options: ["唱歌", "跳舞", "上课"],
        correctAnswer: "上课",
        explanation: "Anh ấy nói '但是我明天下午有课' (nhưng chiều mai tôi có tiết học), nên đáp án là 上课 (lên lớp/đi học).",
      },
      {
        id: "b-h20901-5",
        type: "listen_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe", "hsk2_h20901"],
        chineseText: "女：你学汉语多长时间了？男：快两年了。女：你说得很不错。男：听和说还可以，读和写不好。问：他的汉语怎么样？",
        pinyin: "Nǐ xué Hànyǔ duō cháng shíjiān le? — Kuài liǎng nián le. — Nǐ shuō de hěn búcuò. — Tīng hé shuō hái kěyǐ, dú hé xiě bù hǎo. Wèn: Tā de Hànyǔ zěnmeyàng?",
        prompt: "Nghe đoạn hội thoại và chọn đáp án đúng:",
        options: ["说得好", "写得好", "不会写"],
        correctAnswer: "说得好",
        explanation: "Người nữ khen '你说得很不错' (bạn nói rất khá) và anh ấy xác nhận '听和说还可以，读和写不好' (nghe nói tạm ổn, đọc viết chưa tốt). Đáp án đúng là 说得好.",
      },
      {
        id: "b-h20901-6",
        type: "listen_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["luyện_nghe", "hsk2_h20901"],
        chineseText: "女：吃药了吗？现在身体怎么样？男：吃了，现在好多了。女：什么时候可以出院？男：医生说下个星期。问：他们最可能在哪儿？",
        pinyin: "Chī yào le ma? Xiànzài shēntǐ zěnmeyàng? — Chī le, xiànzài hǎo duō le. — Shénme shíhou kěyǐ chūyuàn? — Yīshēng shuō xià ge xīngqī. Wèn: Tāmen zuì kěnéng zài nǎr?",
        prompt: "Nghe đoạn hội thoại và chọn đáp án đúng:",
        options: ["学校", "医院", "饭店"],
        correctAnswer: "医院",
        explanation: "Hội thoại nhắc đến uống thuốc (吃药), xuất viện (出院) và bác sĩ (医生) → địa điểm là 医院 (bệnh viện).",
      },
      {
        id: "b-h20901-7",
        type: "fill_in_blank",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["điền_từ", "hsk2_h20901"],
        chineseText: "这个船非常大，可以坐几（ ）人。",
        pinyin: "Zhège chuán fēicháng dà, kěyǐ zuò jǐ ( ) rén.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '这个船非常大，可以坐几（ ）人。'",
        options: ["千", "进", "完", "贵"],
        correctAnswer: "千",
        explanation: "几千人 (vài nghìn người): 'Chiếc thuyền này vô cùng lớn, có thể chở vài nghìn người.'",
      },
      {
        id: "b-h20901-8",
        type: "fill_in_blank",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["điền_từ", "hsk2_h20901"],
        chineseText: "请（ ），这就是我的房间。",
        pinyin: "Qǐng ( ), zhè jiù shì wǒ de fángjiān.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '请（ ），这就是我的房间。'",
        options: ["进", "完", "过", "千"],
        correctAnswer: "进",
        explanation: "请进 (Mời vào): 'Mời vào, đây chính là phòng của tôi.'",
      },
      {
        id: "b-h20901-9",
        type: "fill_in_blank",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["điền_từ", "hsk2_h20901"],
        chineseText: "昨天的考试题太多，我没有做（ ）。",
        pinyin: "Zuótiān de kǎoshì tí tài duō, wǒ méiyǒu zuò ( ).",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '昨天的考试题太多，我没有做（ ）。'",
        options: ["完", "进", "过", "自行车"],
        correctAnswer: "完",
        explanation: "做完 (làm xong — bổ ngữ kết quả): 'Đề thi hôm qua nhiều quá, tôi chưa làm xong.'",
      },
      {
        id: "b-h20901-10",
        type: "fill_in_blank",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["điền_từ", "hsk2_h20901"],
        chineseText: "我没去（ ）中国，我希望今年能去中国旅游。",
        pinyin: "Wǒ méi qù ( ) Zhōngguó, wǒ xīwàng jīnnián néng qù Zhōngguó lǚyóu.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '我没去（ ）中国，我希望今年能去中国旅游。'",
        options: ["过", "完", "进", "贵"],
        correctAnswer: "过",
        explanation: "没去过 (chưa từng đi — trợ từ động thái 过 chỉ trải nghiệm): 'Tôi chưa từng đi Trung Quốc.'",
      },
      {
        id: "b-h20901-11",
        type: "multiple_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["đọc_hiểu", "hsk2_h20901"],
        chineseText: "我上午去外面买了个新手机，九百多块钱，很便宜。\n★ 那个手机不到一千元。",
        pinyin: "Wǒ shàngwǔ qù wàimiàn mǎile ge xīn shǒujī, jiǔbǎi duō kuài qián, hěn piányi. — Nàge shǒujī bú dào yìqiān yuán.",
        prompt: "Đọc đoạn văn và chọn nhận định ★ Đúng hay Sai:",
        options: ["Đúng (√)", "Sai (×)"],
        correctAnswer: "Đúng (√)",
        explanation: "Điện thoại giá '九百多块钱' (hơn 900 tệ), nên nhận định '不到一千元' (chưa tới 1000 tệ) là Đúng (√).",
      },
      {
        id: "b-h20901-12",
        type: "multiple_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["đọc_hiểu", "hsk2_h20901"],
        chineseText: "今天是7月12日，再有三天就是我爸爸的生日了。我想送他一个电脑。\n★ 7月15日是我的生日。",
        pinyin: "Jīntiān shì 7 yuè 12 rì, zài yǒu sān tiān jiù shì wǒ bàba de shēngrì le. — 7 yuè 15 rì shì wǒ de shēngri.",
        prompt: "Đọc đoạn văn và chọn nhận định ★ Đúng hay Sai:",
        options: ["Đúng (√)", "Sai (×)"],
        correctAnswer: "Sai (×)",
        explanation: "Ngày 15/7 (12 + 3) là sinh nhật của BỐ ('我爸爸的生日'), không phải sinh nhật của 'tôi' ('我的生日') → Sai (×).",
      },
      {
        id: "b-h20901-13",
        type: "multiple_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["đọc_hiểu", "hsk2_h20901"],
        chineseText: "火车站离这儿远吗？",
        pinyin: "Huǒchēzhàn lí zhèr yuǎn ma?",
        prompt: "Chọn câu đối đáp phù hợp với: '火车站离这儿远吗？'",
        options: [
          "很近，从这儿坐出租车，六七分钟就到了。",
          "它不认识你。",
          "你比他大一岁。",
          "小刘叫我一起去跑步。",
        ],
        correctAnswer: "很近，从这儿坐出租车，六七分钟就到了。",
        explanation: "Hỏi khoảng cách đến ga tàu ('远吗？') → trả lời '很近，从这儿坐出租车，六七分钟就到了。' (Rất gần, đi taxi 6-7 phút là tới).",
      },
      {
        id: "b-h20901-14",
        type: "multiple_choice",
        hskLevel: 2,
        version: 1,
        difficulty: 2,
        topicId: "basic-mua-sam",
        tags: ["đọc_hiểu", "hsk2_h20901"],
        chineseText: "大家好！我姓王，是新来的汉语老师。",
        pinyin: "Dàjiā hǎo! Wǒ xìng Wáng, shì xīn lái de Hànyǔ lǎoshī.",
        prompt: "Chọn câu nối tiếp phù hợp với: '大家好！我姓王，是新来的汉语老师。'",
        options: [
          "你们听懂我说的话了吗？",
          "谢谢您给我们的帮助！",
          "他是我弟弟的中学同学。",
          "等一下。你怎么回来这么晚？",
        ],
        correctAnswer: "你们听懂我说的话了吗？",
        explanation: "Giáo viên tiếng Trung mới giới thiệu bản thân trước lớp, câu tiếp nối tự nhiên là hỏi học viên '你们听懂我说的话了吗？' (Các em nghe hiểu lời thầy/cô nói chưa?).",
      },
    ],
  },
];
