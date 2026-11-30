import { Exam, Question } from "@/types";

export const intermediateExams: Exam[] = [
  // ==================== TOPIC: GIAO THÔNG & DU LỊCH ====================
  {
    id: "inter-giao-thong-1",
    topicId: "inter-giao-thong",
    levelId: "intermediate",
    title: "Phương tiện giao thông & Đặt vé tàu",
    description: "Học về: 高铁, 飞机, 地铁, 出租车, 订票, 护照.",
    questions: [
      {
        id: "i-gt-1-1",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["câu_liên_động", "phương_tiện"],
        prompt: "Sắp xếp câu: 'Chúng tôi ngồi tàu cao tốc đi Thượng Hải.'",
        tiles: ["我们", "坐高铁", "去上海", "。"],
        correctAnswer: ["我们", "坐高铁", "去上海", "。"],
        explanation: "Cấu trúc câu liên động phương tiện: Chủ ngữ + 坐/骑/开 + Phương tiện + 去 + Nơi đến.",
        pinyin: "Wǒmen zuò gāotiě qù Shànghǎi.",
      },
      {
        id: "i-gt-1-2",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["từ_vựng_du_lịch"],
        prompt: "Hành khách đi máy bay quốc tế bắt buộc phải mang theo thứ gì?",
        options: ["护照 (hùzhào)", "发票 (fāpiào)", "驾照 (jiàzhào)", "学生证 (xuéshēngzhèng)"],
        correctAnswer: "护照 (hùzhào)",
        explanation: "护照 (hộ chiếu) là giấy tờ tùy thân bắt buộc khi xuất nhập cảnh.",
      },
      {
        id: "i-gt-1-3",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["bổ_ngữ_kết_quả"],
        prompt: "Điền bổ ngữ kết quả: '今天的火车票我都买___了。' (Vé tàu hôm nay tôi đều mua được rồi.)",
        options: ["看 (kàn)", "到 (dào)", "去 (qù)", "见 (jiàn)"],
        correctAnswer: "到 (dào)",
        explanation: "Bổ ngữ kết quả '到' biểu thị đạt được mục đích sau khi thực hiện hành động: 买到 (mua được).",
      },
      {
        id: "i-gt-1-4",
        type: "matching",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["phương_tiện"],
        prompt: "Ghép phương tiện với nghĩa tiếng Việt:",
        pairs: [
          { id: "v1", left: "高铁 (gāotiě)", right: "Tàu cao tốc" },
          { id: "v2", left: "地铁 (dìtiě)", right: "Tàu điện ngầm" },
          { id: "v3", left: "飞机 (fēijī)", right: "Máy bay" },
          { id: "v4", left: "出租车 (chūzūchē)", right: "Xe taxi" },
        ],
        correctAnswer: { v1: "Tàu cao tốc", v2: "Tàu điện ngầm", v3: "Máy bay", v4: "Xe taxi" },
        explanation: "Hệ thống phương tiện giao thông thông dụng tại các đô thị lớn.",
      },
      {
        id: "i-gt-1-5",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe"],
        prompt: "听录音，航班目前的运行状况是：",
        chineseText: "飞往北京的航班由于天气原因延误一个小时。",
        pinyin: "Fēiwǎng Běijīng de hángbān yóuyú tiānqì yuányīn yánwù yí ge xiǎoshí.",
        options: ["航班已经准时起飞", "航班已被彻底取消", "航班因天气延误一小时", "航班更改了降落地点"],
        correctAnswer: "航班因天气延误一小时",
        explanation: "航班 (chuyến bay), 由于 (do), 延误 (hoãn/trễ giờ).",
      },
      {
        id: "i-gt-1-6",
        type: "pinyin_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của từ '行李箱' (va li hành lý) là:",
        options: ["xǐnglixiāng", "xínglǐxiāng", "xìnglixiāng", "xínglixiāng"],
        correctAnswer: "xínglixiāng",
        explanation: "行 (xíng) + 李 (li - thanh nhẹ) + 箱 (xiāng).",
      },
      {
        id: "i-gt-1-7",
        type: "short_translate",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Tôi muốn đặt một phòng đôi khách sạn.'",
        correctAnswer: ["我想订一个双人间", "我想预订一个双人间", "我要订一个双人间"],
        explanation: "预订/订 (đặt trước), 双人间 (phòng đôi hai người).",
      },
      {
        id: "i-gt-1-8",
        type: "listen_word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe"],
        chineseText: "请出示您的登机牌。",
        pinyin: "Qǐng chūshì nín de dēngjīpái.",
        prompt: "Nghe và sắp xếp:",
        tiles: ["登机牌", "请出示", "您的", "。"],
        correctAnswer: ["请出示", "您的", "登机牌", "。"],
        explanation: "出示 (xuất trình), 登机牌 (thẻ lên máy bay - boarding pass).",
      },
      {
        id: "i-gt-1-9",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["trợ_từ_động_thái"],
        prompt: "动态助词 '过' 在 '我去过北京' 中表示：",
        options: ["表示过去的经历或经验", "表示动作即将发生", "表示动作瞬间完成", "表示动作正在进行中"],
        correctAnswer: "表示过去的经历或经验",
        explanation: "Động từ + 过 biểu thị từng có kinh nghiệm làm việc gì trong quá khứ: 去过 (từng đi), 吃过 (từng ăn).",
      },
      {
        id: "i-gt-1-10",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Tôi đã từng leo Vạn Lý Trường Thành rồi.'",
        tiles: ["我", "去爬过", "长城", "。"],
        correctAnswer: ["我", "去爬过", "长城", "。"],
        explanation: "爬 (leo), 长城 (Trường Thành). Cả câu: Wǒ qù pá guò Chángchéng.",
      },
    ],
  },
  {
    id: "inter-giao-thong-2",
    topicId: "inter-giao-thong",
    levelId: "intermediate",
    title: "Hỏi đường & Trải nghiệm du lịch",
    description: "Mẫu câu hỏi đường chi tiết: 迷路, 离...远/近, 拐, 景色, 拍照.",
    questions: [
      {
        id: "i-gt-2-1",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["khoảng_cách"],
        prompt: "Sắp xếp câu: 'Trường học cách nhà tôi không xa lắm.'",
        tiles: ["学校", "离我家", "不太远", "。"],
        correctAnswer: ["学校", "离我家", "不太远", "。"],
        explanation: "Cấu trúc khoảng cách: Địa điểm A + 离 + Địa điểm B + 远/近 (Xa/Gần).",
        pinyin: "Xuéxiào lí wǒ jiā bú tài yuǎn.",
      },
      {
        id: "i-gt-2-2",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["tình_huống"],
        prompt: "Khi bạn không biết mình đang ở đâu và không tìm thấy đường về, tình trạng đó gọi là:",
        options: ["堵车 (dǔchē)", "迷路 (mílù)", "迟到 (chídào)", "出发 (chūfā)"],
        correctAnswer: "迷路 (mílù)",
        explanation: "迷路 (lạc đường), 堵车 (tắc xe), 迟到 (đến muộn).",
      },
      {
        id: "i-gt-2-3",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["phương_hướng_giới_từ"],
        prompt: "Chọn giới từ định hướng: '往前走，___左拐就是地铁站。'",
        options: ["从 (cóng)", "在 (zài)", "向 (xiàng)", "离 (lí)"],
        correctAnswer: "向 (xiàng)",
        explanation: "'向' (hoặc '往') biểu thị phương hướng di chuyển: 向左拐 (rẽ sang trái).",
      },
      {
        id: "i-gt-2-4",
        type: "matching",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["du_lịch"],
        prompt: "Ghép các cụm từ du lịch:",
        pairs: [
          { id: "tr1", left: "风景 (fēngjǐng)", right: "Phong cảnh" },
          { id: "tr2", left: "拍照 (pàizhào)", right: "Chụp ảnh" },
          { id: "tr3", left: "导游 (dǎoyóu)", right: "Hướng dẫn viên du lịch" },
          { id: "tr4", left: "纪念品 (jìniànpǐn)", right: "Đồ lưu niệm" },
        ],
        correctAnswer: { tr1: "Phong cảnh", tr2: "Chụp ảnh", tr3: "Hướng dẫn viên du lịch", tr4: "Đồ lưu niệm" },
        explanation: "Các thuật ngữ cốt lõi khi đi du lịch tham quan.",
      },
      {
        id: "i-gt-2-5",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe"],
        prompt: "听录音，说话人对这里的自然风景有什么感受？",
        chineseText: "这里的自然风景真是美极了！",
        pinyin: "Zhèlǐ de zìrán fēngjǐng zhēnshì měi jí le!",
        options: ["这里的门票太贵了", "今天天气不适合看风景", "这里太拥挤吵闹了", "这里的自然风景美丽极了"],
        correctAnswer: "这里的自然风景美丽极了",
        explanation: "美极了 (đẹp cực kỳ/tuyệt mỹ). Cấu trúc: Tính từ + 极了.",
      },
      {
        id: "i-gt-2-6",
        type: "pinyin_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["phiên_âm"],
        prompt: "Chọn pinyin đúng của từ '堵车' (tắc đường/kẹt xe):",
        options: ["dùchē", "dūchē", "dǔchē"],
        correctAnswer: "dǔchē",
        explanation: "堵 (dǔ, thanh 3) + 车 (chē, thanh 1).",
      },
      {
        id: "i-gt-2-7",
        type: "short_translate",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Bạn có thể chụp giúp tôi một tấm ảnh không?'",
        correctAnswer: ["你能帮我拍张照吗", "你可以帮我拍一张照片吗", "你能帮我拍照吗"],
        explanation: "帮我 (giúp tôi), 拍张照 (chụp bức ảnh).",
      },
      {
        id: "i-gt-2-8",
        type: "listen_word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe"],
        chineseText: "下车请带好随身物品。",
        pinyin: "Xiàchē qǐng dài hǎo suíshēn wùpǐn.",
        prompt: "Nghe và sắp xếp:",
        tiles: ["随身物品", "下车", "请带好", "。"],
        correctAnswer: ["下车", "请带好", "随身物品", "。"],
        explanation: "随身物品 (vật dụng mang theo bên người). Câu thông báo phổ biến trên xe bus và tàu điện ngầm.",
      },
      {
        id: "i-gt-2-9",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["thời_gian_ước_lượng"],
        prompt: "短语 '大概半个小时' 表示的时间概念是：",
        options: ["不到十分钟", "大约三十分钟左右", "精准的30分钟", "超过两个小时"],
        correctAnswer: "大约三十分钟左右",
        explanation: "大概 (đại khái/khoảng chừng), 半个小时 (nửa tiếng).",
      },
      {
        id: "i-gt-2-10",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Đi taxi mất khoảng 20 phút.'",
        tiles: ["坐出租车", "大概要", "二十分钟", "。"],
        correctAnswer: ["坐出租车", "大概要", "二十分钟", "。"],
        explanation: "大概要 (khoảng chừng cần), 二十分钟 (20 phút).",
        pinyin: "Zuò chūzūchē dàgài yào èrshí fēnzhōng.",
      },
    ],
  },
  {
    "id": "inter-giao-thong-3",
    "topicId": "inter-giao-thong",
    "levelId": "intermediate",
    "title": "HSK 3–4 chuẩn: Xe cộ, Thời tiết & Đi lại",
    "description": "Câu hỏi luyện tập chuẩn HSK 3–4 (H31001 & H41001) về xe cộ, thời tiết theo mùa, đi lại và khoảng cách.",
    "questions": [
      {
        "id": "i-gt-3-1",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 14 · H31001) — Người nói mua loại xe gì?",
        "chineseText": "这辆二手车虽然旧了一点儿，但是开起来很舒服。",
        "pinyin": "Zhè liàng èrshǒuchē suīrán jiù le yìdiǎnr, dànshì kāi qǐlái hěn shūfu.",
        "options": [
          "Xe mới nguyên",
          "Xe ô tô cũ (二手车)",
          "Xe đạp điện",
          "Xe buýt"
        ],
        "correctAnswer": "Xe ô tô cũ (二手车)",
        "explanation": "二手车 (èrshǒuchē) = xe cũ, xe đã qua sử dụng."
      },
      {
        "id": "i-gt-3-2",
        "type": "fill_in_blank",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giao-thong",
        "tags": [
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Trích H41001 (Câu 46): \"我去超市买东西，______帮你把快递取回来。\"",
        "options": [
          "顺便",
          "估计",
          "到底",
          "抱歉"
        ],
        "correctAnswer": "顺便",
        "explanation": "顺便 (shùnbiàn) = tiện thể, nhân tiện."
      },
      {
        "id": "i-gt-3-3",
        "type": "multiple_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H31001 (Câu 31): \"北方到了秋天经常刮风，出门要多穿点儿衣服。\" — Thời tiết mùa thu ở miền Bắc thế nào?",
        "options": [
          "Thường có gió (刮风)",
          "Nóng nực quanh năm",
          "Mưa dầm suốt tháng",
          "Không bao giờ có gió"
        ],
        "correctAnswer": "Thường có gió (刮风)",
        "explanation": "经常刮风 = thường xuyên có gió thổi."
      },
      {
        "id": "i-gt-3-4",
        "type": "matching",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng du lịch & thời tiết chuẩn HSK 3:",
        "pairs": [
          {
            "id": "p1",
            "left": "刮风",
            "right": "Thổi gió"
          },
          {
            "id": "p2",
            "left": "晴天",
            "right": "Trời nắng"
          },
          {
            "id": "p3",
            "left": "宾馆",
            "right": "Khách sạn"
          },
          {
            "id": "p4",
            "left": "地铁",
            "right": "Tàu điện ngầm"
          }
        ],
        "correctAnswer": {
          "p1": "Thổi gió",
          "p2": "Trời nắng",
          "p3": "Khách sạn",
          "p4": "Tàu điện ngầm"
        },
        "explanation": "Các từ xuất hiện trực tiếp trong H31001 (Câu 22, 31, 34, 64)."
      },
      {
        "id": "i-gt-3-5",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 34 · H31001) — Ngày mai thời tiết thế nào?",
        "chineseText": "天气预报说明天是晴天，你可以穿新裙子了。",
        "pinyin": "Tiānqì yùbào shuō míngtiān shì qíngtiān, nǐ kěyǐ chuān xīn qúnzi le.",
        "options": [
          "Trời mưa to",
          "Trời nắng đẹp (晴天)",
          "Trời nhiều mây",
          "Có tuyết rơi"
        ],
        "correctAnswer": "Trời nắng đẹp (晴天)",
        "explanation": "明天是晴天 = ngày mai trời nắng đẹp."
      },
      {
        "id": "i-gt-3-6",
        "type": "pinyin_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giao-thong",
        "tags": [
          "h41001",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"顺便\" (tiện thể):",
        "options": [
          "shùnbiàn",
          "shǔnbiàn",
          "shùnbiǎn",
          "sùnbiàn"
        ],
        "correctAnswer": "shùnbiàn",
        "explanation": "顺 (shùn, thanh 4) + 便 (biàn, thanh 4)."
      },
      {
        "id": "i-gt-3-7",
        "type": "short_translate",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Tôi mỗi ngày đều đi tàu điện ngầm đi làm.\"",
        "correctAnswer": [
          "我每天坐地铁上班",
          "我每天坐地铁上班。",
          "我每天都坐地铁上班",
          "我每天都坐地铁上班。"
        ],
        "explanation": "坐地铁上班 = đi tàu điện ngầm đi làm."
      },
      {
        "id": "i-gt-3-8",
        "type": "listen_word_order",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "xếp_câu"
        ],
        "chineseText": "我家离那条河很近。",
        "pinyin": "Wǒ jiā lí nà tiáo hé hěn jìn.",
        "prompt": "Nghe (Câu 63 · H31001) và sắp xếp câu:",
        "tiles": [
          "很近",
          "我家",
          "那条河",
          "离",
          "。"
        ],
        "correctAnswer": [
          "我家",
          "离",
          "那条河",
          "很近",
          "。"
        ],
        "explanation": "我家离那条河很近 = Nhà tôi cách con sông kia rất gần."
      },
      {
        "id": "i-gt-3-9",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giao-thong",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 49): \"看今天的天气，______下午会下大雨，我们早点儿出发吧。\"",
        "options": [
          "估计",
          "禁止",
          "辛苦",
          "抱歉"
        ],
        "correctAnswer": "估计",
        "explanation": "估计 (gūjì) = ước tính, dự đoán."
      },
      {
        "id": "i-gt-3-10",
        "type": "word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giao-thong",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu chuẩn HSK 4 (Câu 91 · H41001): \"Xin hãy sắp xếp những con số này theo thứ tự từ nhỏ đến lớn.\"",
        "tiles": [
          "请按",
          "排列这些数字",
          "从小到大的顺序",
          "。"
        ],
        "correctAnswer": [
          "请按",
          "从小到大的顺序",
          "排列这些数字",
          "。"
        ],
        "explanation": "按……顺序 = theo trình tự/thứ tự...",
        "pinyin": "Qǐng àn cóng xiǎo dào dà de shùnxù páiliè zhèxiē shùzì."
      }
    ]
  },
  {
    "id": "inter-giao-thong-4",
    "topicId": "inter-giao-thong",
    "levelId": "intermediate",
    "title": "Tổng hợp chuẩn HSK 3–4: Giao thông, Du lịch & Môi trường",
    "description": "Câu hỏi trích xuất từ đề thi thật HSK 3 (H31001) & HSK 4 (H41001) về hành lý, hộ chiếu, du lịch và đô thị.",
    "questions": [
      {
        "id": "i-gt-4-1",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "luyện_nghe",
          "du_lịch"
        ],
        "prompt": "Nghe (Câu 33 · H31001) — Người nói đang gặp vấn đề gì?",
        "chineseText": "我的蓝色行李箱找不到了，里面有重要文件。",
        "pinyin": "Wǒ de lánsè xínglixiāng zhǎo bú dào le, lǐmiàn yǒu zhòngyào wénjiàn.",
        "options": [
          "Quên mua vé máy bay",
          "Không tìm thấy vali hành lý màu xanh",
          "Làm mất điện thoại ở sân bay",
          "Lên nhầm chuyến tàu"
        ],
        "correctAnswer": "Không tìm thấy vali hành lý màu xanh",
        "explanation": "蓝色行李箱找不到了 = không tìm thấy vali hành lý màu xanh. 找不到了 là bổ ngữ khả năng phủ định."
      },
      {
        "id": "i-gt-4-2",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "luyện_nghe",
          "hộ_chiếu"
        ],
        "prompt": "Nghe (Câu 39 · H31001) — Hộ chiếu đang để ở đâu?",
        "chineseText": "别着急，护照就放在衬衫口袋里。",
        "pinyin": "Bié zháojí, hùzhào jiù fàng zài chènshān kǒudài lǐ.",
        "options": [
          "Trong túi áo sơ mi",
          "Trên bàn làm việc",
          "Trong vali",
          "Ở quầy lễ tân"
        ],
        "correctAnswer": "Trong túi áo sơ mi",
        "explanation": "护照 (hộ chiếu) + 放在衬衫口袋里 (để trong túi áo sơ mi)."
      },
      {
        "id": "i-gt-4-3",
        "type": "multiple_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H31001 (Câu 65): \"上海这些年的变化真大，坐地铁去哪儿都很方便。\" — Câu này nói về điều gì?",
        "options": [
          "Thượng Hải giao thông rất bất tiện",
          "Thượng Hải những năm gần đây thay đổi lớn, đi tàu điện ngầm rất tiện",
          "Ở Thượng Hải không có tàu điện ngầm",
          "Người nói không thích sống ở Thượng Hải"
        ],
        "correctAnswer": "Thượng Hải những năm gần đây thay đổi lớn, đi tàu điện ngầm rất tiện",
        "explanation": "变化真大 (thay đổi thật lớn), 坐地铁去哪儿都很方便 (đi tàu điện ngầm đi đâu cũng rất tiện)."
      },
      {
        "id": "i-gt-4-4",
        "type": "matching",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng chuẩn HSK 3–4 với nghĩa tiếng Việt:",
        "pairs": [
          {
            "id": "p1",
            "left": "行李箱",
            "right": "Vali hành lý"
          },
          {
            "id": "p2",
            "left": "护照",
            "right": "Hộ chiếu"
          },
          {
            "id": "p3",
            "left": "顺便",
            "right": "Tiện thể"
          },
          {
            "id": "p4",
            "left": "禁止",
            "right": "Nghiêm cấm"
          }
        ],
        "correctAnswer": {
          "p1": "Vali hành lý",
          "p2": "Hộ chiếu",
          "p3": "Tiện thể",
          "p4": "Nghiêm cấm"
        },
        "explanation": "行李箱 (xínglixiāng), 护照 (hùzhào), 顺便 (shùnbiàn - H41001 Q46), 禁止 (jìnzhǐ - H41001 Q48)."
      },
      {
        "id": "i-gt-4-5",
        "type": "fill_in_blank",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giao-thong",
        "tags": [
          "h41001",
          "từ_vựng_hsk4"
        ],
        "prompt": "Trích H41001 (Câu 48): \"车站和公共场所______抽烟。\" (Nhà ga và nơi công cộng nghiêm cấm hút thuốc.)",
        "options": [
          "禁止",
          "估计",
          "推迟",
          "顺便"
        ],
        "correctAnswer": "禁止",
        "explanation": "禁止 (jìnzhǐ) = cấm, nghiêm cấm."
      },
      {
        "id": "i-gt-4-6",
        "type": "pinyin_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "hsk3_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn phiên âm đúng của từ \"行李箱\" (vali hành lý):",
        "options": [
          "xínglixiāng",
          "xínglǐxiǎng",
          "xīnglìxiāng",
          "xǐnglǐxiàng"
        ],
        "correctAnswer": "xínglixiāng",
        "explanation": "行李 đọc là xíngli (lǐ đọc thanh nhẹ), 箱 đọc là xiāng."
      },
      {
        "id": "i-gt-4-7",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giao-thong",
        "tags": [
          "h41001",
          "sắp_xếp_đoạn"
        ],
        "prompt": "Sắp xếp 3 câu sau thành đoạn hội thoại/văn bản hợp lý (dạng câu 56–65 H41001):\nA. 所以我们决定坐高铁去\nB. 坐飞机虽然快，但机票太贵了\nC. 而且高铁站离市区更近",
        "options": [
          "A - B - C",
          "B - A - C",
          "C - A - B",
          "B - C - A"
        ],
        "correctAnswer": "B - A - C",
        "explanation": "B nêu lý do (máy bay đắt) -> A đưa ra kết luận (nên đi tàu cao tốc) -> C bổ sung thêm ưu điểm (gần trung tâm hơn)."
      },
      {
        "id": "i-gt-4-8",
        "type": "listen_word_order",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "xếp_câu"
        ],
        "chineseText": "这个城市的环境变得越来越好了。",
        "pinyin": "Zhè gè chéngshì de huánjìng biànde yuèláiyuè hǎo le.",
        "prompt": "Nghe (Câu 73 · H31001) và sắp xếp lại câu:",
        "tiles": [
          "变得",
          "这个城市的",
          "越来越好了",
          "环境",
          "。"
        ],
        "correctAnswer": [
          "这个城市的",
          "环境",
          "变得",
          "越来越好了",
          "。"
        ],
        "explanation": "越来越 + tính từ = ngày càng... (môi trường của thành phố này trở nên ngày càng tốt hơn)."
      },
      {
        "id": "i-gt-4-9",
        "type": "multiple_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giao-thong",
        "tags": [
          "h31001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H31001 (Câu 29): \"周末天气不错，我们一起去爬山吧。\" — Cuối tuần họ dự định làm gì?",
        "options": [
          "Đi bơi",
          "Đi leo núi",
          "Đi xem phim",
          "Ở nhà nghỉ ngơi"
        ],
        "correctAnswer": "Đi leo núi",
        "explanation": "去爬山 = đi leo núi."
      },
      {
        "id": "i-gt-4-10",
        "type": "word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giao-thong",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu chuẩn HSK 4 (Câu 95 · H41001): \"Tôi rất quen thuộc với thành phố này.\"",
        "tiles": [
          "对",
          "我",
          "很熟悉",
          "这个城市",
          "。"
        ],
        "correctAnswer": [
          "我",
          "对",
          "这个城市",
          "很熟悉",
          "。"
        ],
        "explanation": "Cấu trúc \"A 对 B 很熟悉\" = A rất quen thuộc/am hiểu về B.",
        "pinyin": "Wǒ duì zhè gè chéngshì hěn shúxī."
      }
    ]
  },

  // ==================== TOPIC: CÔNG VIỆC & PHỎNG VẤN ====================
  {
    id: "inter-cong-viec-1",
    topicId: "inter-cong-viec",
    levelId: "intermediate",
    title: "Ứng tuyển, Phỏng vấn & Bản CV (简历)",
    description: "Từ vựng nghề nghiệp: 应聘, 简历, 面试, 录取, 经验, 专业.",
    questions: [
      {
        id: "i-cv-1-1",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["phỏng_vấn"],
        prompt: "Sắp xếp câu: 'Ngày mai tôi có một cuộc phỏng vấn xin việc.'",
        tiles: ["我明天", "有一个", "求职面试", "。"],
        correctAnswer: ["我明天", "有一个", "求职面试", "。"],
        explanation: "面试 (miànshì - phỏng vấn), 求职 (xin việc).",
        pinyin: "Wǒ míngtiān yǒu yí ge qiúzhí miànshì.",
      },
      {
        id: "i-cv-1-2",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["từ_vựng_hồ_sơ"],
        prompt: "Bản sơ yếu lý lịch / CV xin việc trong tiếng Trung gọi là gì?",
        options: ["简历 (jiǎnlì)", "合同 (hétong)", "报告 (bàogào)", "通知 (tōngzhī)"],
        correctAnswer: "简历 (jiǎnlì)",
        explanation: "简历 (sơ yếu lý lịch/CV).",
      },
      {
        id: "i-cv-1-3",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["câu_chữ_bả"],
        prompt: "Điền giới từ câu chữ 把: '请把你的简历___过来。' (Xin hãy gửi CV của bạn sang đây.)",
        options: ["写 (xiě)", "发 (fā)", "看 (kàn)", "做 (zuò)"],
        correctAnswer: "发 (fā)",
        explanation: "Cấu trúc câu chữ 把: 把 + Tân ngữ (简历) + Động từ (发) + Bổ ngữ xu hướng (过来).",
      },
      {
        id: "i-cv-1-4",
        type: "matching",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["xin_việc"],
        prompt: "Ghép các bước trong quy trình tuyển dụng:",
        pairs: [
          { id: "jb1", left: "投递简历 (tóudì jiǎnlì)", right: "Nộp hồ sơ CV" },
          { id: "jb2", left: "参加面试 (cānjiā miànshì)", right: "Tham gia phỏng vấn" },
          { id: "jb3", left: "收到录取通知 (shōudào lùqǔ)", right: "Nhận thông báo trúng tuyển" },
          { id: "jb4", left: "签订合同 (qiāndìng hétong)", right: "Ký kết hợp đồng lao động" },
        ],
        correctAnswer: { jb1: "Nộp hồ sơ CV", jb2: "Tham gia phỏng vấn", jb3: "Nhận thông báo trúng tuyển", jb4: "Ký kết hợp đồng lao động" },
        explanation: "Trình tự tìm việc bài bản.",
      },
      {
        id: "i-cv-1-5",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["luyện_nghe"],
        prompt: "听录音，面试官提出了什么要求？",
        chineseText: "请简单介绍一下你的工作经历。",
        pinyin: "Qǐng jiǎndān jièshào yíxià nǐ de gōngzuò jīnglì.",
        options: ["请介绍家庭主要成员的情况", "你下周一能够立即入职吗？", "请简单介绍自己的工作经历", "请说明你目前期望的薪资水平"],
        correctAnswer: "请简单介绍自己的工作经历",
        explanation: "工作经历 (kinh nghiệm làm việc), 介绍 (giới thiệu).",
      },
      {
        id: "i-cv-1-6",
        type: "pinyin_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["phiên_âm"],
        prompt: "Pinyin đúng của từ '专业' (chuyên ngành đại học) là:",
        options: ["zhuǎnyè", "zhuāngyè", "zhuānyē", "zhuānyè"],
        correctAnswer: "zhuānyè",
        explanation: "专 (zhuān, thanh 1) + 业 (yè, thanh 4).",
      },
      {
        id: "i-cv-1-7",
        type: "short_translate",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Tôi có 3 năm kinh nghiệm làm việc.'",
        correctAnswer: ["我有三年的工作经验", "我有三年工作经验", "我有三年的工作经验。"],
        explanation: "工作经验 (kinh nghiệm làm việc). Cả câu: Wǒ yǒu sān nián de gōngzuò jīngyàn.",
      },
      {
        id: "i-cv-1-8",
        type: "listen_word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["luyện_nghe"],
        chineseText: "祝你面试顺利！",
        pinyin: "Zhù nǐ miànshì shùnlì!",
        prompt: "Nghe và sắp xếp:",
        tiles: ["面试顺利", "祝你", "！"],
        correctAnswer: ["祝你", "面试顺利", "！"],
        explanation: "顺利 (thuận lợi/suôn sẻ). Lời chúc may mắn trước buổi phỏng vấn.",
      },
      {
        id: "i-cv-1-9",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["ngữ_pháp"],
        prompt: "关联词 '虽然……但是……' 在句中表示：",
        options: ["转折关系", "假设关系", "因果关系", "递进关系"],
        correctAnswer: "转折关系",
        explanation: "虽然...但是... biểu thị sự nhượng bộ và chuyển ý trong câu phức.",
      },
      {
        id: "i-cv-1-10",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Tuy công việc này bận nhưng thu nhập rất cao.'",
        tiles: ["虽然这工作忙", "，", "但是收入很高", "。"],
        correctAnswer: ["虽然这工作忙", "，", "但是收入很高", "。"],
        explanation: "收入 (thu nhập). Cả câu: Suīrán zhè gōngzuò máng, dànshì shōurù hěn gāo.",
      },
    ],
  },
  {
    id: "inter-cong-viec-2",
    topicId: "inter-cong-viec",
    levelId: "intermediate",
    title: "Giao tiếp văn phòng & Báo cáo công việc",
    description: "Môi trường công sở: 经理, 同事, 加班, 开会, 发邮件, 打印.",
    questions: [
      {
        id: "i-cv-2-1",
        type: "word_order",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["công_sở"],
        prompt: "Sắp xếp: 'Hôm nay công ty có cuộc họp quan trọng.'",
        tiles: ["今天公司", "有一个", "重要会议", "。"],
        correctAnswer: ["今天公司", "有一个", "重要会议", "。"],
        explanation: "重要会议 (cuộc họp quan trọng). Pinyin: Jīntiān gōngsī yǒu yí ge zhòngyào huìyì.",
      },
      {
        id: "i-cv-2-2",
        type: "multiple_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["từ_vựng"],
        prompt: "Hành động ở lại làm thêm giờ ngoài giờ hành chính gọi là:",
        options: ["请假 (qǐngjià)", "加班 (jiābān)", "迟到 (chídào)", "出差 (chūchāi)"],
        correctAnswer: "加班 (jiābān)",
        explanation: "加班 = tăng ca/làm thêm giờ; 出差 = đi công tác; 请假 = xin nghỉ phép.",
      },
      {
        id: "i-cv-2-3",
        type: "fill_in_blank",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["câu_chữ_bả"],
        prompt: "Hoàn thiện câu chữ 把: '请你把这份文件___一份。' (Phiền bạn in tài liệu này thành một bản.)",
        options: ["送 (sòng)", "看 (kàn)", "打印 (dǎyìn)", "写 (xiě)"],
        correctAnswer: "打印 (dǎyìn)",
        explanation: "打印 (in ấn).",
      },
      {
        id: "i-cv-2-4",
        type: "matching",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["chức_vụ"],
        prompt: "Ghép chức danh trong doanh nghiệp:",
        pairs: [
          { id: "pos1", left: "总经理 (zǒngjīnglǐ)", right: "Tổng giám đốc" },
          { id: "pos2", left: "主管 (zhǔguǎn)", right: "Chủ quản / Trưởng nhóm" },
          { id: "pos3", left: "同事 (tóngshì)", right: "Đồng nghiệp" },
          { id: "pos4", left: "客户 (kèhù)", right: "Khách hàng" },
        ],
        correctAnswer: { pos1: "Tổng giám đốc", pos2: "Chủ quản / Trưởng nhóm", pos3: "Đồng nghiệp", pos4: "Khách hàng" },
        explanation: "Các chức danh và đối tượng tiếp xúc trong văn phòng.",
      },
      {
        id: "i-cv-2-5",
        type: "listen_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["luyện_nghe"],
        prompt: "听录音，领导提出的要求是：",
        chineseText: "下班前必须把今天的总结报告交给我。",
        pinyin: "Xiàbān qián bìxū bǎ jīntiān de zǒngjié bàogào jiāo gěi wǒ.",
        options: ["下班后到会议室找我谈话", "明天可以补交总结报告", "今天的报告不需要再提交了", "下班前必须交今天的总结报告"],
        correctAnswer: "下班前必须交今天的总结报告",
        explanation: "必须 (bắt buộc/nhất định phải), 总结报告 (báo cáo tổng kết), 交给 (nộp cho).",
      },
      {
        id: "i-cv-2-6",
        type: "pinyin_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["phiên_âm"],
        prompt: "Pinyin đúng của từ '出差' (đi công tác) là:",
        options: ["chūchāi", "chūchà", "chūchái", "chūchā"],
        correctAnswer: "chūchāi",
        explanation: "差 trong '出差' đọc là chāi (thanh 1), không đọc chà hay chà.",
      },
      {
        id: "i-cv-2-7",
        type: "short_translate",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Tôi đã gửi email cho khách hàng rồi.'",
        correctAnswer: ["我已经给客户发邮件了", "我已经给客户发了邮件", "我给客户发邮件了"],
        explanation: "发邮件 (gửi email), 客户 (khách hàng).",
      },
      {
        id: "i-cv-2-8",
        type: "listen_word_order",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["luyện_nghe"],
        chineseText: "大家辛苦了，干杯！",
        pinyin: "Dàjiā xīnkǔ le, gānbēi!",
        prompt: "Nghe và sắp xếp:",
        tiles: ["辛苦了", "大家", "，", "干杯！"],
        correctAnswer: ["大家", "辛苦了", "，", "干杯！"],
        explanation: "'辛苦了' (Mọi người vất vả rồi) là câu nói động viên rất văn hóa tại các buổi liên hoan công ty.",
      },
      {
        id: "i-cv-2-9",
        type: "multiple_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["ngữ_pháp"],
        prompt: "句型结构 '不仅……而且……' 表示：",
        options: ["选择关系", "递进关系", "条件关系", "目的关系"],
        correctAnswer: "递进关系",
        explanation: "不仅...而且... biểu thị mức độ nâng cao hơn giữa các vế câu.",
      },
      {
        id: "i-cv-2-10",
        type: "word_order",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Anh ấy không những làm việc tích cực mà còn giúp đỡ đồng nghiệp.'",
        tiles: ["他不仅工作积极", "，", "而且乐于助人", "。"],
        correctAnswer: ["他不仅工作积极", "，", "而且乐于助人", "。"],
        explanation: "积极 (tích cực), 乐于助人 (sẵn lòng giúp người khác).",
        pinyin: "Tā bùjǐn gōngzuò jījí, érqiě lèyú zhùrén.",
      },
    ],
  },
  {
    "id": "inter-cong-viec-3",
    "topicId": "inter-cong-viec",
    "levelId": "intermediate",
    "title": "HSK 3–4 chuẩn: Giáo dục, Dịch thuật & Thu nhập",
    "description": "Câu hỏi luyện tập chuẩn HSK 3–4 (H31001 & H41001) về giảng dạy, dịch thuật, học tập và đổi việc.",
    "questions": [
      {
        "id": "i-cv-3-1",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-cong-viec",
        "tags": [
          "h31001",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 26 · H31001) — Thầy giáo dạy môn gì?",
        "chineseText": "王老师在小学教数学，学生们都很喜欢他。",
        "pinyin": "Wáng lǎoshī zài xiǎoxué jiāo shùxué, xuéshengmen dōu hěn xǐhuan tā.",
        "options": [
          "Dạy tiếng Anh",
          "Dạy môn Toán ở tiểu học",
          "Dạy Lịch sử",
          "Dạy Âm nhạc"
        ],
        "correctAnswer": "Dạy môn Toán ở tiểu học",
        "explanation": "在小学教数学 = dạy toán ở trường tiểu học."
      },
      {
        "id": "i-cv-3-2",
        "type": "fill_in_blank",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Trích H41001 (Câu 53): \"公司最近______到了很多优秀年轻人的求职简历。\"",
        "options": [
          "收",
          "推迟",
          "禁止",
          "排列"
        ],
        "correctAnswer": "收",
        "explanation": "收到简历 = nhận được hồ sơ xin việc."
      },
      {
        "id": "i-cv-3-3",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 77): \"他做兼职翻译，每翻译一千字收费150元。\" — Nếu anh ấy dịch 2.000 chữ thì nhận được bao nhiêu tiền?",
        "options": [
          "150 tệ",
          "200 tệ",
          "300 tệ",
          "450 tệ"
        ],
        "correctAnswer": "300 tệ",
        "explanation": "1.000 chữ thu phí 150 tệ -> 2.000 chữ là 300 tệ."
      },
      {
        "id": "i-cv-3-4",
        "type": "matching",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng học tập & nghề nghiệp HSK 3–4:",
        "pairs": [
          {
            "id": "p1",
            "left": "翻译",
            "right": "Phiên dịch / Dịch thuật"
          },
          {
            "id": "p2",
            "left": "律师",
            "right": "Luật sư"
          },
          {
            "id": "p3",
            "left": "数学",
            "right": "Môn Toán"
          },
          {
            "id": "p4",
            "left": "成绩",
            "right": "Thành tích"
          }
        ],
        "correctAnswer": {
          "p1": "Phiên dịch / Dịch thuật",
          "p2": "Luật sư",
          "p3": "Môn Toán",
          "p4": "Thành tích"
        },
        "explanation": "Các từ trích từ H31001 (Câu 26, 75) và H41001 (Câu 74, 77)."
      },
      {
        "id": "i-cv-3-5",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-cong-viec",
        "tags": [
          "h31001",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 38 · H31001) — Cô ấy từng học ở đâu?",
        "chineseText": "她大学毕业后在国外读书读了三年，现在刚回国工作。",
        "pinyin": "Tā dàxué bìyè hòu zài guówài dúshū dú le sān nián, xiànzài gāng huíguó gōngzuò.",
        "options": [
          "Học ở nước ngoài 3 năm",
          "Làm việc ở nước ngoài 5 năm",
          "Chưa tốt nghiệp đại học",
          "Sắp đi du học"
        ],
        "correctAnswer": "Học ở nước ngoài 3 năm",
        "explanation": "在国外读书读了三年 = học ở nước ngoài 3 năm."
      },
      {
        "id": "i-cv-3-6",
        "type": "pinyin_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của nghề nghiệp \"律师\" (luật sư, Câu 74 · H41001):",
        "options": [
          "lǜshī",
          "lùshī",
          "lǚshī",
          "lǜsī"
        ],
        "correctAnswer": "lǜshī",
        "explanation": "律 đọc là lǜ (vận mẫu ü, thanh 4), 师 đọc là shī (thanh 1)."
      },
      {
        "id": "i-cv-3-7",
        "type": "short_translate",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-cong-viec",
        "tags": [
          "h31001",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung (Câu 72 · H31001): \"Bài thi buổi sáng tương đối đơn giản.\"",
        "correctAnswer": [
          "上午的考试比较简单",
          "上午的考试比较简单。"
        ],
        "explanation": "上午的考试 (bài thi buổi sáng) + 比较简单 (tương đối đơn giản)."
      },
      {
        "id": "i-cv-3-8",
        "type": "listen_word_order",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-cong-viec",
        "tags": [
          "h31001",
          "xếp_câu"
        ],
        "chineseText": "其他班的成绩也有很大提高。",
        "pinyin": "Qítā bān de chéngjì yě yǒu hěn dà tígāo.",
        "prompt": "Nghe (Câu 75 · H31001) và sắp xếp lại câu:",
        "tiles": [
          "也有",
          "其他班的",
          "很大提高",
          "成绩",
          "。"
        ],
        "correctAnswer": [
          "其他班的",
          "成绩",
          "也有",
          "很大提高",
          "。"
        ],
        "explanation": "其他班 (các lớp khác), 成绩 (thành tích), 有很大提高 (có sự nâng cao lớn)."
      },
      {
        "id": "i-cv-3-9",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 90): \"今年活动报名人数已经超过了900。\" — Số người đăng ký tham gia năm nay thế nào?",
        "options": [
          "Dưới 900 người",
          "Vừa tròn 900 người",
          "Đã vượt quá 900 người",
          "Chưa có ai đăng ký"
        ],
        "correctAnswer": "Đã vượt quá 900 người",
        "explanation": "超过了900 = đã vượt quá 900."
      },
      {
        "id": "i-cv-3-10",
        "type": "word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu: \"Anh ấy muốn đổi một công việc mới.\"",
        "tiles": [
          "一份",
          "他想",
          "新工作",
          "换",
          "。"
        ],
        "correctAnswer": [
          "他想",
          "换",
          "一份",
          "新工作",
          "。"
        ],
        "explanation": "换一份新工作 = đổi một công việc mới (lượng từ 份 dùng cho công việc).",
        "pinyin": "Tā xiǎng huàn yí fèn xīn gōngzuò."
      }
    ]
  },
  {
    "id": "inter-cong-viec-4",
    "topicId": "inter-cong-viec",
    "levelId": "intermediate",
    "title": "Tổng hợp chuẩn HSK 3–4: Công việc, Hội họp & Nghề nghiệp",
    "description": "Câu hỏi trích xuất từ đề thi thật HSK 3 (H31001) & HSK 4 (H41001) về văn phòng, kinh doanh và trách nhiệm.",
    "questions": [
      {
        "id": "i-cv-4-1",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-cong-viec",
        "tags": [
          "h31001",
          "luyện_nghe",
          "văn_phòng"
        ],
        "prompt": "Nghe (Câu 12 · H31001) — Phòng họp ở tầng mấy?",
        "chineseText": "请问，今天的会议室在八层吗？",
        "pinyin": "Qǐngwèn, jīntiān de huìyìshì zài bā céng ma?",
        "options": [
          "Tầng 3",
          "Tầng 6",
          "Tầng 8",
          "Tầng 10"
        ],
        "correctAnswer": "Tầng 8",
        "explanation": "会议室在八层 = Phòng họp ở tầng 8."
      },
      {
        "id": "i-cv-4-2",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-cong-viec",
        "tags": [
          "h31001",
          "luyện_nghe",
          "công_việc"
        ],
        "prompt": "Nghe (Câu 19 · H31001) — Người nói yêu cầu gửi tài liệu qua đâu?",
        "chineseText": "请你把文件发到我的电子邮件里。",
        "pinyin": "Qǐng nǐ bǎ wénjiàn fā dào wǒ de diànzǐ yóujiàn lǐ.",
        "options": [
          "Gửi qua bưu điện",
          "Gửi vào email",
          "Mang lên phòng họp",
          "In ra giấy"
        ],
        "correctAnswer": "Gửi vào email",
        "explanation": "电子邮件 (diànzǐ yóujiàn) = thư điện tử (email)."
      },
      {
        "id": "i-cv-4-3",
        "type": "multiple_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-cong-viec",
        "tags": [
          "h31001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H31001 (Câu 61): \"今天工作不努力，明天努力找工作。\" — Câu này khuyên chúng ta điều gì?",
        "options": [
          "Ngày mai hãy tìm việc mới",
          "Hôm nay nên làm việc chăm chỉ để không mất việc",
          "Không cần cố gắng trong công việc",
          "Công việc nào cũng dễ tìm"
        ],
        "correctAnswer": "Hôm nay nên làm việc chăm chỉ để không mất việc",
        "explanation": "Nếu hôm nay không nỗ lực làm việc, ngày mai sẽ phải vất vả đi tìm việc."
      },
      {
        "id": "i-cv-4-4",
        "type": "matching",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng công sở trích từ H41001 với nghĩa tiếng Việt:",
        "pairs": [
          {
            "id": "p1",
            "left": "推迟",
            "right": "Hoãn lại"
          },
          {
            "id": "p2",
            "left": "抱歉",
            "right": "Áy náy / Xin lỗi"
          },
          {
            "id": "p3",
            "left": "辛苦",
            "right": "Vất vả"
          },
          {
            "id": "p4",
            "left": "工具",
            "right": "Công cụ"
          }
        ],
        "correctAnswer": {
          "p1": "Hoãn lại",
          "p2": "Áy náy / Xin lỗi",
          "p3": "Vất vả",
          "p4": "Công cụ"
        },
        "explanation": "Các từ trích từ phần Đọc hiểu H41001 (Câu 47, 52, 54, 55)."
      },
      {
        "id": "i-cv-4-5",
        "type": "fill_in_blank",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "từ_vựng_hsk4"
        ],
        "prompt": "Trích H41001 (Câu 47): \"因为天气原因，原定今天的比赛______到下周举行。\" (Vì lý do thời tiết, cuộc thi dự kiến hôm nay hoãn sang tuần sau.)",
        "options": [
          "推迟",
          "完成",
          "坚持",
          "负责"
        ],
        "correctAnswer": "推迟",
        "explanation": "推迟 (tuīchí) = hoãn lại, dời lại."
      },
      {
        "id": "i-cv-4-6",
        "type": "pinyin_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"责任感\" (tinh thần trách nhiệm, Câu 93 · H41001):",
        "options": [
          "zérèngǎn",
          "zérěngǎn",
          "zhérèngǎn",
          "zèrèngān"
        ],
        "correctAnswer": "zérèngǎn",
        "explanation": "责 (zé) + 任 (rèn) + 感 (gǎn)."
      },
      {
        "id": "i-cv-4-7",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 68): \"调查发现，阅读能力强的人，不仅工作表现更好，而且工资往往也更高。\" — Đoạn văn nói lên điều gì?",
        "options": [
          "Đọc sách không liên quan đến thu nhập",
          "Người có năng lực đọc hiểu tốt thường làm việc hiệu quả và lương cao hơn",
          "Chỉ cần lương cao là đọc hiểu tốt",
          "Mọi người đều không thích đọc sách"
        ],
        "correctAnswer": "Người có năng lực đọc hiểu tốt thường làm việc hiệu quả và lương cao hơn",
        "explanation": "不仅……而且…… (không những... mà còn...): biểu hiện công việc tốt hơn và mức lương thường cao hơn."
      },
      {
        "id": "i-cv-4-8",
        "type": "listen_word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "chineseText": "代表们决定结束会议。",
        "pinyin": "Dàibiǎomen juédìng jiéshù huìyì.",
        "prompt": "Nghe (Câu 94 · H41001) và sắp xếp lại câu:",
        "tiles": [
          "结束",
          "代表们",
          "会议",
          "决定",
          "。"
        ],
        "correctAnswer": [
          "代表们",
          "决定",
          "结束",
          "会议",
          "。"
        ],
        "explanation": "代表们 (các đại biểu) + 决定 (quyết định) + 结束会议 (kết thúc cuộc họp)."
      },
      {
        "id": "i-cv-4-9",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 76): \"做生意之前，一定要先做好市场调查，了解顾客真正需要什么。\" — Trước khi kinh doanh cần làm gì?",
        "options": [
          "Vay thật nhiều tiền ngay",
          "Khảo sát thị trường và tìm hiểu nhu cầu khách hàng",
          "Thuê thật nhiều nhân viên",
          "Mở cửa hàng thật lớn"
        ],
        "correctAnswer": "Khảo sát thị trường và tìm hiểu nhu cầu khách hàng",
        "explanation": "做好市场调查，了解顾客真正需要什么 = làm tốt khảo sát thị trường, hiểu rõ khách hàng thực sự cần gì."
      },
      {
        "id": "i-cv-4-10",
        "type": "word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-cong-viec",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu chuẩn HSK 4 (Câu 93 · H41001): \"Điều một cảnh sát đủ tiêu chuẩn cần nhất là tinh thần trách nhiệm.\"",
        "tiles": [
          "最需要的是",
          "一个合格的警察",
          "责任感",
          "。"
        ],
        "correctAnswer": [
          "一个合格的警察",
          "最需要的是",
          "责任感",
          "。"
        ],
        "explanation": "合格 (đủ tiêu chuẩn/đạt yêu cầu), 责任感 (tinh thần trách nhiệm).",
        "pinyin": "Yí gè hégé de jǐngchá zuì xūyào de shì zérèngǎn."
      }
    ]
  },

  // ==================== TOPIC: SỨC KHỎE & ĐỜI SỐNG ====================
  {
    id: "inter-suc-khoe-1",
    topicId: "inter-suc-khoe",
    levelId: "intermediate",
    title: "Đi khám bệnh & Triệu chứng thường gặp",
    description: "Học từ vựng y tế: 感冒, 发烧, 头疼, 打针, 吃药, 挂号.",
    questions: [
      {
        id: "i-sk-1-1",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["khám_bệnh"],
        prompt: "Sắp xếp câu: 'Bác sĩ, tôi cảm thấy hơi nhức đầu.'",
        tiles: ["医生", "，", "我有点儿头疼", "。"],
        correctAnswer: ["医生", "，", "我有点儿头疼", "。"],
        explanation: "有点儿 + Tính từ biểu thị trạng thái khó chịu, tiêu cực.",
        pinyin: "Yīshēng, wǒ yǒudiǎnr tóuténg.",
      },
      {
        id: "i-sk-1-2",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["triệu_chứng"],
        prompt: "Khi nhiệt độ cơ thể vượt quá 37.5 độ C, hiện tượng đó gọi là:",
        options: ["发烧 (fāshāo)", "流鼻涕 (liú bítì)", "肚子疼 (dùzi téng)", "咳嗽 (késou)"],
        correctAnswer: "发烧 (fāshāo)",
        explanation: "发烧 = sốt, 咳嗽 = ho, 流鼻涕 = sổ mũi.",
      },
      {
        id: "i-sk-1-3",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["uống_thuốc"],
        prompt: "Trong tiếng Trung, 'uống thuốc' dùng động từ nào? '记得按时___药。'",
        options: ["喝 (hē)", "吃 (chī)", "吞 (tūn)", "用 (yòng)"],
        correctAnswer: "吃 (chī)",
        explanation: "Người Trung Quốc dùng '吃药' (ăn thuốc), không nói '喝药' (uống thuốc - trừ thuốc bắc dạng nước).",
      },
      {
        id: "i-sk-1-4",
        type: "matching",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["y_tế"],
        prompt: "Ghép các thuật ngữ khám bệnh tại bệnh viện:",
        pairs: [
          { id: "cl1", left: "挂号 (guàhào)", right: "Đăng ký lấy số khám" },
          { id: "cl2", left: "打针 (dǎzhēn)", right: "Tiêm thuốc" },
          { id: "cl3", left: "检查 (jiǎnchá)", right: "Kiểm tra xét nghiệm" },
          { id: "cl4", left: "开药方 (kāi yàofāng)", right: "Kê đơn thuốc" },
        ],
        correctAnswer: { cl1: "Đăng ký lấy số khám", cl2: "Tiêm thuốc", cl3: "Kiểm tra xét nghiệm", cl4: "Kê đơn thuốc" },
        explanation: "Quy trình khám chữa bệnh tại các bệnh viện Trung Quốc.",
      },
      {
        id: "i-sk-1-5",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["luyện_nghe"],
        prompt: "听医嘱，关于服药的正确方式是：",
        chineseText: "这种药一天吃三次，每次两片，饭后吃。",
        pinyin: "Zhè zhǒng yào yì tiān chī sān cì, měi cì liǎng piàn, fànhòu chī.",
        options: ["需要温水冲服，随餐吃", "一天吃两次，每次三片，饭前吃", "一天吃三次，每次两片，饭后吃", "每天一次，睡前服用"],
        correctAnswer: "一天吃三次，每次两片，饭后吃",
        explanation: "一天三次 (ngày 3 lần), 两片 (2 viên), 饭后 (sau bữa ăn).",
      },
      {
        id: "i-sk-1-6",
        type: "pinyin_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của từ '健康' (sức khỏe, lành mạnh) là:",
        options: ["jiànkān", "jiànkǎng", "jiānkāng", "jiànkāng"],
        correctAnswer: "jiànkāng",
        explanation: "健 (jiàn, thanh 4) + 康 (kāng, thanh 1).",
      },
      {
        id: "i-sk-1-7",
        type: "short_translate",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Bạn cần uống nhiều nước và nghỉ ngơi nhiều hơn.'",
        correctAnswer: ["你要多喝水多休息", "你需要多喝水，多休息", "你要多喝温水多休息"],
        explanation: "多 + Động từ: làm việc gì nhiều hơn (多喝水, 多休息).",
      },
      {
        id: "i-sk-1-8",
        type: "listen_word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["luyện_nghe"],
        chineseText: "祝你早日康复！",
        pinyin: "Zhù nǐ zǎorì kāngfù!",
        prompt: "Nghe và sắp xếp:",
        tiles: ["早日康复", "祝你", "！"],
        correctAnswer: ["祝你", "早日康复", "！"],
        explanation: "'早日康复' (Sớm ngày bình phục/khỏi bệnh) là câu chúc thăm người ốm phổ biến nhất.",
      },
      {
        id: "i-sk-1-9",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["lối_nói"],
        prompt: "短语 '对身体好' 的意思是：",
        options: ["有益于身体健康", "身体状况不佳", "进行健康体检", "做体育运动锻炼"],
        correctAnswer: "有益于身体健康",
        explanation: "Cấu trúc: 对...好 (Tốt cho cái gì).",
      },
      {
        id: "i-sk-1-10",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Ăn nhiều rau xanh rất tốt cho sức khỏe.'",
        tiles: ["多吃新鲜蔬菜", "对身体很好", "。"],
        correctAnswer: ["多吃新鲜蔬菜", "对身体很好", "。"],
        explanation: "新鲜蔬菜 (rau xanh tươi sạch). Cả câu: Duō chī xīnxiān shūcài duì shēntǐ hěn hǎo.",
      },
    ],
  },
  {
    id: "inter-suc-khoe-2",
    topicId: "inter-suc-khoe",
    levelId: "intermediate",
    title: "Thói quen lành mạnh & Tập thể dục",
    description: "Lối sống lành mạnh: 锻炼, 健身房, 散步, 熬夜, 习惯.",
    questions: [
      {
        id: "i-sk-2-1",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["thể_dục"],
        prompt: "Sắp xếp: 'Tôi kiên trì chạy bộ 40 phút mỗi ngày.'",
        tiles: ["我每天坚持", "跑步四十分钟", "。"],
        correctAnswer: ["我每天坚持", "跑步四十分钟", "。"],
        explanation: "坚持 (kiên trì) + Động từ + Bổ ngữ thời lượng (四十分钟).",
        pinyin: "Wǒ měitiān jiānchí pǎobù sìshí fēnzhōng.",
      },
      {
        id: "i-sk-2-2",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["thói_quen_xấu"],
        prompt: "生活习惯 '熬夜' 的含义是：",
        options: ["早晨不吃早餐", "深夜还不睡觉", "早晨很早起床", "深夜吃夜宵"],
        correctAnswer: "深夜还不睡觉",
        explanation: "熬夜 = thức thâu đêm/thức khuya.",
      },
      {
        id: "i-sk-2-3",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["khuyên_nhủ"],
        prompt: "Chọn từ khuyên can: '为了身体健康，你千万不要___。'",
        options: ["喝水 (hēshuǐ)", "休息 (xiūxi)", "熬夜 (áoyè)", "运动 (yùndòng)"],
        correctAnswer: "熬夜 (áoyè)",
        explanation: "千万不要 (tuyệt đối đừng) + 熬夜 (thức khuya).",
      },
      {
        id: "i-sk-2-4",
        type: "matching",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["môn_thể_thao"],
        prompt: "Ghép các môn thể dục thể thao:",
        pairs: [
          { id: "sp1", left: "游泳 (yóuyǒng)", right: "Bơi lội" },
          { id: "sp2", left: "打篮球 (dǎ lánqiú)", right: "Chơi bóng rổ" },
          { id: "sp3", left: "打羽毛球 (dǎ yǔmáoqiú)", right: "Đánh cầu lông" },
          { id: "sp4", left: "踢足球 (tī zúqiú)", right: "Đá bóng" },
        ],
        correctAnswer: { sp1: "Bơi lội", sp2: "Chơi bóng rổ", sp3: "Đánh cầu lông", sp4: "Đá bóng" },
        explanation: "Lưu ý: Dùng tay chơi bóng dùng động từ '打', dùng chân đá bóng dùng động từ '踢'.",
      },
      {
        id: "i-sk-2-5",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["luyện_nghe"],
        prompt: "听录音，这句民间健康俗语表达的是：",
        chineseText: "饭后百步走，活到九十九。",
        pinyin: "Fàn hòu bǎi bù zǒu, huó dào jiǔshíjiǔ.",
        options: ["饭后不要剧烈运动", "每天必须按时吃三餐", "早晨应该坚持晨跑", "饭后百步走，活到九十九"],
        correctAnswer: "饭后百步走，活到九十九",
        explanation: "Tục ngữ dưỡng sinh nổi tiếng của Trung Hoa: 饭后百步走，活到九十九.",
      },
      {
        id: "i-sk-2-6",
        type: "pinyin_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["phiên_âm"],
        prompt: "Pinyin đúng của từ '习惯' (thói quen) là:",
        options: ["xíguàn", "xìguàn", "xíguān", "xīguàn"],
        correctAnswer: "xíguàn",
        explanation: "习 (xí, thanh 2) + 惯 (guàn, thanh 4).",
      },
      {
        id: "i-sk-2-7",
        type: "short_translate",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Tôi đã quen với cuộc sống ở đây rồi.'",
        correctAnswer: ["我已经习惯这里的生活了", "我已经习惯这里的生活了。", "我习惯这里的生活了"],
        explanation: "习惯 (quen với), 生活 (cuộc sống). Cả câu: Wǒ yǐjīng xíguàn zhèlǐ de shēnghuó le.",
      },
      {
        id: "i-sk-2-8",
        type: "listen_word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["luyện_nghe"],
        chineseText: "生命在于运动。",
        pinyin: "Shēngmìng zàiyú yùndòng.",
        prompt: "Nghe và sắp xếp danh ngôn:",
        tiles: ["在于运动", "生命", "。"],
        correctAnswer: ["生命", "在于运动", "。"],
        explanation: "Danh ngôn Voltaire dịch sang tiếng Trung: Sự sống nằm ở sự vận động.",
      },
      {
        id: "i-sk-2-9",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["ngữ_pháp"],
        prompt: "句型 '越来越……' 表示事物程度的变化是：",
        options: ["因果前后的必然结果", "随着时间推移程度不断加深", "对状态的彻底否定", "两个动作同时进行"],
        correctAnswer: "随着时间推移程度不断加深",
        explanation: "越来越 + Tính từ: 越来越好 (càng ngày càng tốt), 越来越胖 (càng ngày càng béo).",
      },
      {
        id: "i-sk-2-10",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Sức khỏe của anh ấy ngày càng tốt hơn.'",
        tiles: ["他的身体", "越来越好", "了", "。"],
        correctAnswer: ["他的身体", "越来越好", "了", "。"],
        explanation: "Pinyin: Tā de shēntǐ yuè lái yuè hǎo le.",
      },
    ],
  },
  {
    "id": "inter-suc-khoe-3",
    "topicId": "inter-suc-khoe",
    "levelId": "intermediate",
    "title": "HSK 3–4 chuẩn: Tâm lý, Thói quen & Đối nhân xử thế",
    "description": "Câu hỏi luyện tập chuẩn HSK 3–4 (H31001 & H41001) về cảm xúc, thói quen sinh hoạt và cách ứng xử.",
    "questions": [
      {
        "id": "i-sk-3-1",
        "type": "listen_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 79 · H41001) — Khi trẻ con nổi nóng (发脾气), cha mẹ nên làm gì?",
        "chineseText": "孩子发脾气时，家长先不要批评，应该等他冷静下来再沟通。",
        "pinyin": "Háizi fā píqi shí, jiāzhǎng xiān búyào pīpíng, yīnggāi děng tā lěngjìng xiàlái zài gōutōng.",
        "options": [
          "Lập tức mắng mỏ thật nặng",
          "Đừng vội phê bình, đợi trẻ bình tĩnh lại rồi mới trao đổi",
          "Mặc kệ không quan tâm",
          "Mua đồ chơi ngay lập tức"
        ],
        "correctAnswer": "Đừng vội phê bình, đợi trẻ bình tĩnh lại rồi mới trao đổi",
        "explanation": "先不要批评 (trước tiên đừng phê bình), 等他冷静下来再沟通 (đợi trẻ bình tĩnh lại rồi mới giao tiếp)."
      },
      {
        "id": "i-sk-3-2",
        "type": "fill_in_blank",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Trích H41001 (Câu 75): \"人不可能不犯错，学会______自己，才能心情愉快地继续前进。\"",
        "options": [
          "原谅",
          "禁止",
          "推迟",
          "羡慕"
        ],
        "correctAnswer": "原谅",
        "explanation": "原谅 (yuánliàng) = tha thứ (原谅自己 = tha thứ cho bản thân)."
      },
      {
        "id": "i-sk-3-3",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 80): \"真正的朋友不仅在你成功时为你高兴，更会在你遇到困难时伸出援手。\" — Người bạn thực sự là người như thế nào?",
        "options": [
          "Chỉ xuất hiện khi bạn giàu có",
          "Chúc mừng khi bạn thành công và giúp đỡ khi bạn gặp khó khăn",
          "Luôn ghen tị với bạn",
          "Không bao giờ liên lạc"
        ],
        "correctAnswer": "Chúc mừng khi bạn thành công và giúp đỡ khi bạn gặp khó khăn",
        "explanation": "不仅……更…… (không những... mà còn hơn thế nữa...)."
      },
      {
        "id": "i-sk-3-4",
        "type": "matching",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng tâm lý & sinh hoạt chuẩn HSK 3–4:",
        "pairs": [
          {
            "id": "p1",
            "left": "冷静",
            "right": "Bình tĩnh"
          },
          {
            "id": "p2",
            "left": "原谅",
            "right": "Tha thứ"
          },
          {
            "id": "p3",
            "left": "密码",
            "right": "Mật khẩu"
          },
          {
            "id": "p4",
            "left": "害羞",
            "right": "Ngại ngùng / Nhút nhát"
          }
        ],
        "correctAnswer": {
          "p1": "Bình tĩnh",
          "p2": "Tha thứ",
          "p3": "Mật khẩu",
          "p4": "Ngại ngùng / Nhút nhát"
        },
        "explanation": "Các từ trích từ H41001 (Câu 74, 75, 79, 85)."
      },
      {
        "id": "i-sk-3-5",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h31001",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 69 · H31001) — Người nói đã mua những loại quả gì?",
        "chineseText": "我今天去水果店买了香蕉、葡萄和西瓜。",
        "pinyin": "Wǒ jīntiān qù shuǐguǒdiàn mǎi le xiāngjiāo, pútao hé xīguā.",
        "options": [
          "Táo và cam",
          "Chuối, nho và dưa hấu",
          "Dâu tây và lê",
          "Xoài và dứa"
        ],
        "correctAnswer": "Chuối, nho và dưa hấu",
        "explanation": "香蕉 (chuối), 葡萄 (nho), 西瓜 (dưa hấu)."
      },
      {
        "id": "i-sk-3-6",
        "type": "pinyin_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"原谅\" (tha thứ):",
        "options": [
          "yuánliàng",
          "yuǎnliàng",
          "yuánliáng",
          "yánliàng"
        ],
        "correctAnswer": "yuánliàng",
        "explanation": "原 (yuán, thanh 2) + 谅 (liàng, thanh 4)."
      },
      {
        "id": "i-sk-3-7",
        "type": "short_translate",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h31001",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung (Câu 71 · H31001): \"Em trai vui vẻ cười lên.\"",
        "correctAnswer": [
          "弟弟高兴地笑了",
          "弟弟高兴地笑了。"
        ],
        "explanation": "Trợ từ kết cấu \"地\" (de) nối trạng ngữ chỉ trạng thái với động từ: 高兴地笑了."
      },
      {
        "id": "i-sk-3-8",
        "type": "listen_word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "chineseText": "每天保持好心情对健康很重要。",
        "pinyin": "Měitiān bǎochí hǎo xīnqíng duì jiànkāng hěn zhòngyào.",
        "prompt": "Nghe và sắp xếp lại câu:",
        "tiles": [
          "对健康",
          "每天",
          "好心情",
          "保持",
          "很重要",
          "。"
        ],
        "correctAnswer": [
          "每天",
          "保持",
          "好心情",
          "对健康",
          "很重要",
          "。"
        ],
        "explanation": "保持好心情 (giữ tâm trạng tốt) + 对健康很重要 (rất quan trọng đối với sức khỏe)."
      },
      {
        "id": "i-sk-3-9",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 85): \"现在生活处处需要密码，密码太简单不安全，太复杂又容易忘记。\" — Nỗi phiền muộn được nhắc đến là gì?",
        "options": [
          "Không ai dùng điện thoại nữa",
          "Mật khẩu đơn giản thì kém an toàn, phức tạp lại dễ quên",
          "Mật khẩu quá dài không nhập được",
          "Mọi người đều dùng chung một mật khẩu"
        ],
        "correctAnswer": "Mật khẩu đơn giản thì kém an toàn, phức tạp lại dễ quên",
        "explanation": "太简单不安全，太复杂又容易忘记 = quá đơn giản thì không an toàn, quá phức tạp lại dễ quên."
      },
      {
        "id": "i-sk-3-10",
        "type": "word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu: \"Cậu con trai hồi nhỏ rất nhút nhát lớn lên lại trở thành luật sư.\"",
        "tiles": [
          "长大后",
          "小时候",
          "竟然成了律师",
          "很害羞的儿子",
          "。"
        ],
        "correctAnswer": [
          "小时候",
          "很害羞的儿子",
          "长大后",
          "竟然成了律师",
          "。"
        ],
        "explanation": "Trích ý Câu 74 · H41001: 竟然 (không ngờ lại).",
        "pinyin": "Xiǎoshíhou hěn hàixiū de érzi zhǎngdà hòu jìngrán chéng le lǜshī."
      }
    ]
  },
  {
    "id": "inter-suc-khoe-4",
    "topicId": "inter-suc-khoe",
    "levelId": "intermediate",
    "title": "Tổng hợp chuẩn HSK 3–4: Sức khỏe, Y tế & Thói quen sống",
    "description": "Câu hỏi trích xuất từ đề thi thật HSK 3 (H31001) & HSK 4 (H41001) về khám bệnh, thuốc men và chăm sóc sức khỏe.",
    "questions": [
      {
        "id": "i-sk-4-1",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h31001",
          "luyện_nghe",
          "bệnh_tật"
        ],
        "prompt": "Nghe (Câu 21 · H31001) — Anh ấy bị làm sao?",
        "chineseText": "他有点儿感冒，而且还发烧了，得去医院看看。",
        "pinyin": "Tā yǒudiǎnr gǎnmào, érqiě hái fāshāo le, děi qù yīyuàn kànkan.",
        "options": [
          "Bị đau răng",
          "Bị cảm cúm và sốt",
          "Bị đau dạ dày",
          "Bị gãy chân"
        ],
        "correctAnswer": "Bị cảm cúm và sốt",
        "explanation": "感冒 (cảm cúm), 发烧 (sốt), 得去医院看看 (phải đi bệnh viện khám)."
      },
      {
        "id": "i-sk-4-2",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h31001",
          "luyện_nghe",
          "sinh_hoạt"
        ],
        "prompt": "Nghe (Câu 40 · H31001) — Tại sao người nói không nghe điện thoại?",
        "chineseText": "不好意思，刚才我在洗澡，没听见电话响。",
        "pinyin": "Bù hǎoyìsi, gāngcái wǒ zài xǐzǎo, méi tīngjiàn diànhuà xiǎng.",
        "options": [
          "Đang ngủ",
          "Đang tắm",
          "Đang ăn cơm",
          "Quên điện thoại ở công ty"
        ],
        "correctAnswer": "Đang tắm",
        "explanation": "刚才我在洗澡 = Vừa nãy tôi đang tắm."
      },
      {
        "id": "i-sk-4-3",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 66): \"医学研究证明，用35度左右的温水刷牙，对保护牙齿最有利。\" — Nên đánh răng bằng nước thế nào?",
        "options": [
          "Nước thật lạnh",
          "Nước sôi 100 độ",
          "Nước ấm khoảng 35 độ",
          "Nước muối đặc"
        ],
        "correctAnswer": "Nước ấm khoảng 35 độ",
        "explanation": "用35度左右的温水刷牙 = đánh răng bằng nước ấm khoảng 35 độ."
      },
      {
        "id": "i-sk-4-4",
        "type": "matching",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h31001",
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng sức khỏe chuẩn HSK 3–4 với nghĩa tiếng Việt:",
        "pairs": [
          {
            "id": "p1",
            "left": "感冒",
            "right": "Cảm cúm"
          },
          {
            "id": "p2",
            "left": "发烧",
            "right": "Sốt"
          },
          {
            "id": "p3",
            "left": "温水",
            "right": "Nước ấm"
          },
          {
            "id": "p4",
            "left": "脾气",
            "right": "Tính khí / Nóng nảy"
          }
        ],
        "correctAnswer": {
          "p1": "Cảm cúm",
          "p2": "Sốt",
          "p3": "Nước ấm",
          "p4": "Tính khí / Nóng nảy"
        },
        "explanation": "Các từ xuất hiện trong H31001 (Câu 21) và H41001 (Câu 66, 79)."
      },
      {
        "id": "i-sk-4-5",
        "type": "fill_in_blank",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h31001",
          "câu_bị_động"
        ],
        "prompt": "Trích H31001 (Câu 59): \"医院的房间每天都______护士打扫得很干净。\" (Phòng bệnh viện mỗi ngày đều được y tá quét dọn rất sạch sẽ.)",
        "options": [
          "被",
          "把",
          "对",
          "向"
        ],
        "correctAnswer": "被",
        "explanation": "Câu bị động với \"被\": Chủ thể chịu tác động (房间) + 被 + Tác nhân (护士) + Động từ + Bổ ngữ."
      },
      {
        "id": "i-sk-4-6",
        "type": "pinyin_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-suc-khoe",
        "tags": [
          "hsk3_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"健康\" (khỏe mạnh / sức khỏe):",
        "options": [
          "jiànkāng",
          "jiǎnkāng",
          "jiànkàng",
          "jiānkāng"
        ],
        "correctAnswer": "jiànkāng",
        "explanation": "健 (jiàn, thanh 4) + 康 (kāng, thanh 1)."
      },
      {
        "id": "i-sk-4-7",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 78): \"成年人每天睡7个小时左右，不仅有利于身体健康，白天的精力也更充沛。\" — Ngủ khoảng bao lâu mỗi ngày là hợp lý?",
        "options": [
          "4 tiếng",
          "Khoảng 7 tiếng",
          "Hơn 12 tiếng",
          "Không cần ngủ trưa"
        ],
        "correctAnswer": "Khoảng 7 tiếng",
        "explanation": "每天睡7个小时左右 = mỗi ngày ngủ khoảng 7 tiếng đồng hồ."
      },
      {
        "id": "i-sk-4-8",
        "type": "listen_word_order",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h31001",
          "xếp_câu"
        ],
        "chineseText": "那位医生送给他一个礼物。",
        "pinyin": "Nà wèi yīshēng sòng gěi tā yí gè lǐwù.",
        "prompt": "Nghe (Câu 74 · H31001) và sắp xếp lại câu:",
        "tiles": [
          "送给他",
          "那位医生",
          "一个礼物",
          "。"
        ],
        "correctAnswer": [
          "那位医生",
          "送给他",
          "一个礼物",
          "。"
        ],
        "explanation": "Câu hai tân ngữ với \"送给\": Ai đó + 送给 + người nhận + vật được tặng."
      },
      {
        "id": "i-sk-4-9",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 72): \"这种感冒药吃完后容易犯困，因此服药期间最好不要开车。\" — Cần lưu ý gì khi uống loại thuốc cảm này?",
        "options": [
          "Phải uống lúc đói",
          "Thuốc dễ gây buồn ngủ, không nên lái xe khi đang dùng thuốc",
          "Không được uống nước ấm",
          "Phải tập thể dục mạnh ngay"
        ],
        "correctAnswer": "Thuốc dễ gây buồn ngủ, không nên lái xe khi đang dùng thuốc",
        "explanation": "容易犯困 (dễ buồn ngủ), 最好不要开车 (tốt nhất không nên lái xe)."
      },
      {
        "id": "i-sk-4-10",
        "type": "word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-suc-khoe",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu chuẩn HSK 4 (Câu 88 · H41001): \"Chiếc ghế này được cung cấp dành riêng cho người cao tuổi.\"",
        "tiles": [
          "是专为",
          "这椅子",
          "提供的",
          "老年人",
          "。"
        ],
        "correctAnswer": [
          "这椅子",
          "是专为",
          "老年人",
          "提供的",
          "。"
        ],
        "explanation": "Cấu trúc nhấn mạnh \"是……的\" kết hợp với \"专为\" (dành riêng cho).",
        "pinyin": "Zhè yǐzi shì zhuānwèi lǎoniánrén tígōng de."
      }
    ]
  },

  // ==================== TOPIC: SỞ THÍCH & VĂN HÓA ====================
  {
    id: "inter-giai-tri-1",
    topicId: "inter-giai-tri",
    levelId: "intermediate",
    title: "Phim ảnh, Âm nhạc & Nghệ thuật biểu diễn",
    description: "Giải trí văn nghệ: 电影院, 导演, 演员, 流行音乐, 京剧.",
    questions: [
      {
        id: "i-gtri-1-1",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["xem_phim"],
        prompt: "Sắp xếp câu: 'Bộ phim này cảm động đến mức khiến tôi rơi nước mắt.'",
        tiles: ["这部电影", "感动得让我", "流下了眼泪", "。"],
        correctAnswer: ["这部电影", "感动得让我", "流下了眼泪", "。"],
        explanation: "Bổ ngữ trình độ: 感动得 + Phân câu kết quả (Cảm động đến nỗi...).",
        pinyin: "Zhè bù diànyǐng gǎndòng de ràng wǒ liúxià le yǎnlèi.",
      },
      {
        id: "i-gtri-1-2",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["kinh_kịch"],
        prompt: "被誉为中国国粹的传统戏曲代表剧种是：",
        options: ["京剧", "歌剧", "越剧", "话剧"],
        correctAnswer: "京剧",
        explanation: "京剧 (Kinh kịch) là di sản văn hóa phi vật thể thế giới của Trung Quốc.",
      },
      {
        id: "i-gtri-1-3",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["diễn_viên"],
        prompt: "Chọn từ: '这位___的演技非常出色。' (Kỹ năng diễn xuất của nam diễn viên này vô cùng xuất sắc.)",
        options: ["记者 (jìzhě)", "演员 (yǎnyuán)", "作家 (zuòjiā)", "观众 (guānzhòng)"],
        correctAnswer: "演员 (yǎnyuán)",
        explanation: "演员 (diễn viên), 演技 (kỹ năng diễn xuất).",
      },
      {
        id: "i-gtri-1-4",
        type: "matching",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["nghệ_thuật"],
        prompt: "Ghép các loại nhạc cụ truyền thống Trung Hoa:",
        pairs: [
          { id: "ins1", left: "二胡 (èrhú)", right: "Đàn Nhị" },
          { id: "ins2", left: "古筝 (gǔzhēng)", right: "Đàn Tranh cổ" },
          { id: "ins3", left: "琵琶 (pípá)", right: "Đàn Tỳ Bà" },
          { id: "ins4", left: "笛子 (dízi)", right: "Cây Sáo trúc" },
        ],
        correctAnswer: { ins1: "Đàn Nhị", ins2: "Đàn Tranh cổ", ins3: "Đàn Tỳ Bà", ins4: "Cây Sáo trúc" },
        explanation: "Bộ tứ nhạc cụ dân tộc cổ truyền Trung Hoa.",
      },
      {
        id: "i-gtri-1-5",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["luyện_nghe"],
        prompt: "听录音，说话人对这首歌曲的评价是：",
        chineseText: "这首歌的旋律非常优美动听。",
        pinyin: "Zhè shǒu gē de xuánlǜ fēicháng yōuměi dòngtīng.",
        options: ["这首歌的歌词太难理解了", "歌手唱歌的节奏不够准确", "这首歌的旋律非常优美动听", "这首歌曲已经有些过时了"],
        correctAnswer: "这首歌的旋律非常优美动听",
        explanation: "旋律 (giai điệu), 优美动听 (êm tai du dương).",
      },
      {
        id: "i-gtri-1-6",
        type: "pinyin_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của từ '精彩' (đặc sắc/tuyệt vời) là:",
        options: ["jǐngcǎi", "jīngcái", "jìngcǎi", "jīngcǎi"],
        correctAnswer: "jīngcǎi",
        explanation: "精 (jīng, thanh 1) + 彩 (cǎi, thanh 3).",
      },
      {
        id: "i-gtri-1-7",
        type: "short_translate",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Tối nay bạn có rảnh đi xem phim không?'",
        correctAnswer: ["今晚你有空去看电影吗", "今天晚上你有空去看电影吗", "今晚你有时间去看电影吗"],
        explanation: "有空 (rảnh rỗi), 看电影 (xem phim).",
      },
      {
        id: "i-gtri-1-8",
        type: "listen_word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["luyện_nghe"],
        chineseText: "台上一分钟，台下十年功。",
        pinyin: "Tái shàng yì fēnzhōng, tái xià shí nián gōng.",
        prompt: "Nghe và sắp xếp châm ngôn nghệ thuật:",
        tiles: ["台上一分钟", "，", "台下十年功", "。"],
        correctAnswer: ["台上一分钟", "，", "台下十年功", "。"],
        explanation: "Thành ngữ: Để tỏa sáng một phút trên sân khấu đòi hỏi 10 năm rèn luyện khổ công dưới khán đài.",
      },
      {
        id: "i-gtri-1-9",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["thể_loại_phim"],
        prompt: "影视作品分类中的 '纪录片' 是指：",
        options: ["纪实性质的影视影片", "让人发笑的喜剧片", "刺激的打斗动作片", "卡通动画影片"],
        correctAnswer: "纪实性质的影视影片",
        explanation: "纪录片 = phim tài liệu, 动画片 = phim hoạt hình, 喜剧片 = phim hài.",
      },
      {
        id: "i-gtri-1-10",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Buổi biểu diễn tối qua vô cùng tuyệt vời.'",
        tiles: ["昨晚的演出", "精彩极了", "！"],
        correctAnswer: ["昨晚的演出", "精彩极了", "！"],
        explanation: "演出 (buổi biểu diễn), 精彩极了 (tuyệt vời cực kỳ).",
        pinyin: "Zuówǎn de yǎnchū jīngcǎi jí le!",
      },
    ],
  },
  {
    id: "inter-giai-tri-2",
    topicId: "inter-giai-tri",
    levelId: "intermediate",
    title: "Tết truyền thống & Phong tục lễ hội",
    description: "Lễ hội Trung Hoa: 春节, 中秋节, 端午节, 拜年, 红包, 团圆.",
    questions: [
      {
        id: "i-gtri-2-1",
        type: "word_order",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["tết_nguyên_đán"],
        prompt: "Sắp xếp câu: 'Đêm giao thừa cả gia đình quây quần bên nhau ăn bữa cơm tất niên.'",
        tiles: ["除夕夜全家人", "团聚在一起", "吃年夜饭", "。"],
        correctAnswer: ["除夕夜全家人", "团聚在一起", "吃年夜饭", "。"],
        explanation: "除夕夜 (đêm 30 Tết), 团聚 (đoàn tụ quây quần), 年夜饭 (cơm tất niên).",
        pinyin: "Chúxī yè quán jiā rén tuánjù zài yìqǐ chī niányèfàn.",
      },
      {
        id: "i-gtri-2-2",
        type: "multiple_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["tết_trung_thu"],
        prompt: "中秋佳节阖家团聚时最具代表性的传统节令糕点是：",
        options: ["粽子", "月饼", "饺子", "汤圆"],
        correctAnswer: "月饼",
        explanation: "Tết Trung Thu ăn bánh Trung thu (月饼) và ngắm trăng tròn (赏月).",
      },
      {
        id: "i-gtri-2-3",
        type: "fill_in_blank",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["lì_xì"],
        prompt: "Vào dịp Tết, người lớn thường tặng trẻ em bao lì xì gọi là: '长辈给小孩子发___。'",
        options: ["糖果 (tángguǒ)", "卡片 (kǎpiàn)", "红包 (hóngbāo)", "礼物 (lǐwù)"],
        correctAnswer: "红包 (hóngbāo)",
        explanation: "红包 = bao lì xì đỏ chứa tiền may mắn (压岁钱).",
      },
      {
        id: "i-gtri-2-4",
        type: "matching",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["lễ_hội_truyền_thống"],
        prompt: "Ghép lễ hội truyền thống với ngày âm lịch tương ứng:",
        pairs: [
          { id: "fst1", left: "春节 (Chūnjié - Tết Nguyên Đán)", right: "Mùng 1 tháng 1 Âm lịch" },
          { id: "fst2", left: "元宵节 (Yuánxiāojié - Tết Nguyên Tiêu)", right: "Rằm tháng Giêng (15/1 ÂL)" },
          { id: "fst3", left: "端午节 (Duānwǔjié - Tết Đoan Ngọ)", right: "Mùng 5 tháng 5 Âm lịch" },
          { id: "fst4", left: "中秋节 (Zhōngqiūjié - Tết Trung Thu)", right: "Rằm tháng 8 (15/8 ÂL)" },
        ],
        correctAnswer: { fst1: "Mùng 1 tháng 1 Âm lịch", fst2: "Rằm tháng Giêng (15/1 ÂL)", fst3: "Mùng 5 tháng 5 Âm lịch", fst4: "Rằm tháng 8 (15/8 ÂL)" },
        explanation: "Bốn lễ hội truyền thống lớn nhất trong năm của văn hóa Á Đông.",
      },
      {
        id: "i-gtri-2-5",
        type: "listen_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["luyện_nghe"],
        prompt: "听录音，这是一句表达什么祝愿的春节贺词？",
        chineseText: "祝您在新的一年里阖家幸福，万事如意！",
        pinyin: "Zhù nín zài xīn de yì nián lǐ héjiā xìngfú, wànshì rúyì!",
        options: ["祝公司生意兴隆，签订大单", "祝春游旅途平安顺遂", "祝生日快乐并取得优异成绩", "祝在新的一年阖家幸福，万事如意"],
        correctAnswer: "祝在新的一年阖家幸福，万事如意",
        explanation: "阖家幸福 (cả nhà hạnh phúc), 万事如意 (vạn sự như ý).",
      },
      {
        id: "i-gtri-2-6",
        type: "pinyin_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của từ '团圆' (đoàn tụ sum vầy) là:",
        options: ["tuányuán", "tuánluán", "tuǎnyuán", "tuángyuán"],
        correctAnswer: "tuányuán",
        explanation: "团 (tuán, thanh 2) + 圆 (yuán, thanh 2).",
      },
      {
        id: "i-gtri-2-7",
        type: "short_translate",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Chúc mừng năm mới!'",
        correctAnswer: ["新年快乐", "新年快乐！", "过年好"],
        explanation: "新年快乐 (Xīnnián kuàilè) hoặc 过年好 (Guònián hǎo).",
      },
      {
        id: "i-gtri-2-8",
        type: "listen_word_order",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["luyện_nghe"],
        chineseText: "大年初一去拜年。",
        pinyin: "Dà nián chūyī qù bàinián.",
        prompt: "Nghe và sắp xếp:",
        tiles: ["去拜年", "大年初一", "。"],
        correctAnswer: ["大年初一", "去拜年", "。"],
        explanation: "大年初一 (mùng 1 Tết), 拜年 (chúc Tết).",
      },
      {
        id: "i-gtri-2-9",
        type: "multiple_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["phong_tục_chữ_phúc"],
        prompt: "春节贴春联时人们常把 '福' 字倒着贴，其文化寓意是：",
        options: ["书法书写的固定规范", "'倒' 谐音 '到'，寓意 '福到家门'", "不小心贴错了方向", "用来吓退妖魔鬼怪"],
        correctAnswer: "'倒' 谐音 '到'，寓意 '福到家门'",
        explanation: "Chơi chữ hài âm truyền thống: '福倒了' (Phúc ngược rồi) nghe giống hệt '福到了' (Hạnh phúc tới nhà rồi).",
      },
      {
        id: "i-gtri-2-10",
        type: "word_order",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Tết Đoan Ngọ có phong tục đua thuyền rồng và ăn bánh ú.'",
        tiles: ["端午节有赛龙舟", "和吃粽子的", "风俗", "。"],
        correctAnswer: ["端午节有赛龙舟", "和吃粽子的", "风俗", "。"],
        explanation: "赛龙舟 (đua thuyền rồng), 吃粽子 (ăn bánh ú/bánh tro).",
        pinyin: "Duānwǔjié yǒu sài lóngzhōu hé chī zòngzi de fēngsú.",
      },
    ],
  },
  {
    "id": "inter-giai-tri-3",
    "topicId": "inter-giai-tri",
    "levelId": "intermediate",
    "title": "HSK 3–4 chuẩn: Đọc sách, Trang phục & Tính cách",
    "description": "Câu hỏi luyện tập chuẩn HSK 3–4 (H31001 & H41001) về đọc báo, màu sắc trang phục, sở thích và giao lưu.",
    "questions": [
      {
        "id": "i-gtri-3-1",
        "type": "listen_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 83 · H41001) — Màu sắc quần áo phản ánh điều gì?",
        "chineseText": "人们选择衣服的颜色，往往能反映出一个人的性格特点。",
        "pinyin": "Rénmen xuǎnzé yīfu de yánsè, wǎngwǎng néng fǎnyìng chū yí gè rén de xìnggé tèdiǎn.",
        "options": [
          "Giá tiền của bộ quần áo",
          "Đặc điểm tính cách của một người",
          "Thời tiết của ngày hôm đó",
          "Nghề nghiệp của người bán hàng"
        ],
        "correctAnswer": "Đặc điểm tính cách của một người",
        "explanation": "反映出一个人的性格特点 = phản ánh đặc điểm tính cách của một người."
      },
      {
        "id": "i-gtri-3-2",
        "type": "fill_in_blank",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giai-tri",
        "tags": [
          "h31001",
          "lượng_từ"
        ],
        "prompt": "Trích H31001 (Câu 60): \"今天下午我们只有两______音乐课。\"",
        "options": [
          "节",
          "刻",
          "件",
          "张"
        ],
        "correctAnswer": "节",
        "explanation": "Lượng từ \"节\" (jié) dùng cho tiết học (一节课 / 两节课)."
      },
      {
        "id": "i-gtri-3-3",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 71): \"爷爷每天早上都要一边喝茶，一边读报纸，这已经成了他的习惯。\" — Thói quen buổi sáng của ông nội là gì?",
        "options": [
          "Vừa uống trà vừa đọc báo",
          "Chạy bộ trong công viên",
          "Nghe nhạc cổ điển",
          "Đi câu cá"
        ],
        "correctAnswer": "Vừa uống trà vừa đọc báo",
        "explanation": "一边……一边…… (vừa... vừa...) diễn tả hai hành động xảy ra đồng thời."
      },
      {
        "id": "i-gtri-3-4",
        "type": "matching",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h31001",
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng giải trí & đời sống chuẩn HSK 3–4:",
        "pairs": [
          {
            "id": "p1",
            "left": "故事",
            "right": "Câu chuyện"
          },
          {
            "id": "p2",
            "left": "报纸",
            "right": "Báo chí"
          },
          {
            "id": "p3",
            "left": "性格",
            "right": "Tính cách"
          },
          {
            "id": "p4",
            "left": "葡萄酒",
            "right": "Rượu vang nho"
          }
        ],
        "correctAnswer": {
          "p1": "Câu chuyện",
          "p2": "Báo chí",
          "p3": "Tính cách",
          "p4": "Rượu vang nho"
        },
        "explanation": "Các từ xuất hiện trong H31001 (Câu 62) và H41001 (Câu 67, 71, 83)."
      },
      {
        "id": "i-gtri-3-5",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giai-tri",
        "tags": [
          "h31001",
          "luyện_nghe"
        ],
        "prompt": "Nghe (Câu 62 · H31001) — Người viết cần hoàn thành bài viết dài bao nhiêu chữ?",
        "chineseText": "老师要求我们用中文写一个一百字左右的小故事。",
        "pinyin": "Lǎoshī yāoqiú wǒmen yòng Zhōngwén xiě yí gè yìbǎi zì zuǒyòu de xiǎo gùshi.",
        "options": [
          "Khoảng 50 chữ",
          "Khoảng 100 chữ",
          "Khoảng 500 chữ",
          "Khoảng 1.000 chữ"
        ],
        "correctAnswer": "Khoảng 100 chữ",
        "explanation": "一百字左右的小故事 = câu chuyện nhỏ khoảng 100 chữ."
      },
      {
        "id": "i-gtri-3-6",
        "type": "pinyin_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"性格\" (tính cách):",
        "options": [
          "xìnggé",
          "xīnggé",
          "xìnggě",
          "xínggè"
        ],
        "correctAnswer": "xìnggé",
        "explanation": "性 (xìng, thanh 4) + 格 (gé, thanh 2)."
      },
      {
        "id": "i-gtri-3-7",
        "type": "short_translate",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giai-tri",
        "tags": [
          "h31001",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Tôi thích uống cà phê ở quán bên cạnh công ty.\"",
        "correctAnswer": [
          "我喜欢在公司旁边喝咖啡",
          "我喜欢在公司旁边喝咖啡。",
          "我喜欢在公司旁边的咖啡馆喝咖啡",
          "我喜欢在公司旁边的咖啡馆喝咖啡。"
        ],
        "explanation": "Trích ý Câu 66 · H31001: 在公司旁边喝咖啡."
      },
      {
        "id": "i-gtri-3-8",
        "type": "listen_word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "chineseText": "那本小说的作者很有名。",
        "pinyin": "Nà běn xiǎoshuō de zuòzhě hěn yǒumíng.",
        "prompt": "Nghe (Câu 92 · H41001) và sắp xếp lại câu:",
        "tiles": [
          "作者",
          "那本小说的",
          "很有名",
          "。"
        ],
        "correctAnswer": [
          "那本小说的",
          "作者",
          "很有名",
          "。"
        ],
        "explanation": "那本小说的作者 = tác giả của cuốn tiểu thuyết kia."
      },
      {
        "id": "i-gtri-3-9",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 67): \"大多数葡萄酒的酒瓶底部都有一个凹进去的设计，这样放起来更稳。\" — Thiết kế lõm ở đáy chai rượu vang nhằm mục đích gì?",
        "options": [
          "Để chai đứng vững hơn",
          "Để giảm lượng rượu",
          "Để dễ mở nắp hơn",
          "Để chai nhẹ hơn"
        ],
        "correctAnswer": "Để chai đứng vững hơn",
        "explanation": "放起来更稳 = đặt xuống vững vàng hơn."
      },
      {
        "id": "i-gtri-3-10",
        "type": "word_order",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giai-tri",
        "tags": [
          "h31001",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu: \"Ông ấy luôn luôn rất thích đọc sách.\"",
        "tiles": [
          "喜欢",
          "他",
          "看书",
          "一直很",
          "。"
        ],
        "correctAnswer": [
          "他",
          "一直很",
          "喜欢",
          "看书",
          "。"
        ],
        "explanation": "Phó từ \"一直\" (luôn luôn, suốt) trích từ Câu 57 · H31001.",
        "pinyin": "Tā yìzhí hěn xǐhuan kànshū."
      }
    ]
  },
  {
    "id": "inter-giai-tri-4",
    "topicId": "inter-giai-tri",
    "levelId": "intermediate",
    "title": "Tổng hợp chuẩn HSK 3–4: Giải trí, Thể thao & Nghệ thuật",
    "description": "Câu hỏi trích xuất từ đề thi thật HSK 3 (H31001) & HSK 4 (H41001) về bóng đá, biểu diễn, Kinh kịch, điện ảnh và tiểu thuyết.",
    "questions": [
      {
        "id": "i-gtri-4-1",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giai-tri",
        "tags": [
          "h31001",
          "luyện_nghe",
          "thể_thao"
        ],
        "prompt": "Nghe (Câu 27 · H31001) — Tối mai có sự kiện gì?",
        "chineseText": "明天晚上八点有一场精彩的足球比赛。",
        "pinyin": "Míngtiān wǎnshang bā diǎn yǒu yì chǎng jīngcǎi de zúqiú bǐsài.",
        "options": [
          "Buổi hòa nhạc",
          "Trận đấu bóng đá",
          "Cuộc thi bơi lội",
          "Buổi triển lãm tranh"
        ],
        "correctAnswer": "Trận đấu bóng đá",
        "explanation": "一场足球比赛 = một trận đấu bóng đá (lượng từ 场 chǎng dùng cho trận đấu, buổi diễn)."
      },
      {
        "id": "i-gtri-4-2",
        "type": "listen_choice",
        "hskLevel": 3,
        "version": 1,
        "difficulty": 3,
        "topicId": "inter-giai-tri",
        "tags": [
          "h31001",
          "luyện_nghe",
          "biểu_diễn"
        ],
        "prompt": "Nghe (Câu 37 · H31001) — Buổi biểu diễn bắt đầu lúc mấy giờ?",
        "chineseText": "演出下午两点半准时开始，我们早点儿去吧。",
        "pinyin": "Yǎnchū xiàwǔ liǎng diǎn bàn zhǔnshí kāishǐ, wǒmen zǎodiǎnr qù ba.",
        "options": [
          "2:00 chiều",
          "2:30 chiều",
          "3:30 chiều",
          "7:30 tối"
        ],
        "correctAnswer": "2:30 chiều",
        "explanation": "下午两点半 = 2 giờ 30 chiều."
      },
      {
        "id": "i-gtri-4-3",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "đọc_hiểu",
          "nghệ_thuật"
        ],
        "prompt": "Trích H41001 (Câu 73): \"京剧是中国著名的传统艺术，对不少现代音乐的创作也产生了重要影响。\" — Nhận định nào đúng về Kinh kịch?",
        "options": [
          "Kinh kịch chỉ mới xuất hiện gần đây",
          "Kinh kịch có ảnh hưởng quan trọng đến sáng tác âm nhạc hiện đại",
          "Kinh kịch không liên quan đến âm nhạc",
          "Hiện nay không còn ai xem Kinh kịch"
        ],
        "correctAnswer": "Kinh kịch có ảnh hưởng quan trọng đến sáng tác âm nhạc hiện đại",
        "explanation": "对……产生了重要影响 = tạo ra ảnh hưởng quan trọng đối với..."
      },
      {
        "id": "i-gtri-4-4",
        "type": "matching",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h31001",
          "h41001",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng văn hóa – giải trí chuẩn HSK 3–4:",
        "pairs": [
          {
            "id": "p1",
            "left": "表演",
            "right": "Biểu diễn"
          },
          {
            "id": "p2",
            "left": "京剧",
            "right": "Kinh kịch"
          },
          {
            "id": "p3",
            "left": "小说",
            "right": "Tiểu thuyết"
          },
          {
            "id": "p4",
            "left": "无声电影",
            "right": "Phim câm"
          }
        ],
        "correctAnswer": {
          "p1": "Biểu diễn",
          "p2": "Kinh kịch",
          "p3": "Tiểu thuyết",
          "p4": "Phim câm"
        },
        "explanation": "Từ vựng trích từ H31001 (Câu 37) và H41001 (Câu 73, 81, 92)."
      },
      {
        "id": "i-gtri-4-5",
        "type": "fill_in_blank",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "điện_ảnh"
        ],
        "prompt": "Trích H41001 (Câu 81): \"早期的电影几乎都是______电影，没有声音，只靠画面讲故事。\" (Phim thời kỳ đầu hầu như đều là phim câm.)",
        "options": [
          "无声",
          "彩色",
          "流行",
          "热情"
        ],
        "correctAnswer": "无声",
        "explanation": "无声电影 = phim câm (phim không tiếng)."
      },
      {
        "id": "i-gtri-4-6",
        "type": "pinyin_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của động từ \"羡慕\" (ngưỡng mộ / ghen tị, Câu 86 · H41001):",
        "options": [
          "xiànmù",
          "xiánmù",
          "xuànmù",
          "xiǎnmǔ"
        ],
        "correctAnswer": "xiànmù",
        "explanation": "羡慕 đọc là xiànmù (cả hai âm tiết thanh 4)."
      },
      {
        "id": "i-gtri-4-7",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 81): \"无声电影虽然没有声音，但演员的动作和表情非常丰富，同样很吸引观众。\" — Phim câm thu hút khán giả nhờ điều gì?",
        "options": [
          "Âm thanh sống động",
          "Động tác và biểu cảm phong phú của diễn viên",
          "Giá vé rất rẻ",
          "Kỹ xảo máy tính hiện đại"
        ],
        "correctAnswer": "Động tác và biểu cảm phong phú của diễn viên",
        "explanation": "演员的动作和表情非常丰富 = động tác và biểu cảm của diễn viên rất phong phú."
      },
      {
        "id": "i-gtri-4-8",
        "type": "listen_word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "chineseText": "她很羡慕会弹钢琴的人。",
        "pinyin": "Tā hěn xiànmù huì tán gāngqín de rén.",
        "prompt": "Nghe (Câu 86 · H41001) và sắp xếp lại câu:",
        "tiles": [
          "会弹钢琴",
          "很羡慕",
          "她",
          "的人",
          "。"
        ],
        "correctAnswer": [
          "她",
          "很羡慕",
          "会弹钢琴",
          "的人",
          "。"
        ],
        "explanation": "弹钢琴 (chơi đàn piano); 会弹钢琴的人 (người biết chơi piano)."
      },
      {
        "id": "i-gtri-4-9",
        "type": "multiple_choice",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "đọc_hiểu"
        ],
        "prompt": "Trích H41001 (Câu 92 & ngữ cảnh): \"那本小说的作者很有名，他的作品语言幽默，深受年轻读者欢迎。\" — Tác phẩm của tác giả này có đặc điểm gì?",
        "options": [
          "Ngôn ngữ hài hước, rất được độc giả trẻ yêu thích",
          "Rất khó đọc và buồn chán",
          "Chỉ dành cho trẻ em",
          "Chưa từng được xuất bản"
        ],
        "correctAnswer": "Ngôn ngữ hài hước, rất được độc giả trẻ yêu thích",
        "explanation": "语言幽默 (ngôn ngữ hài hước), 深受……欢迎 (rất được... đón nhận/yêu thích)."
      },
      {
        "id": "i-gtri-4-10",
        "type": "word_order",
        "hskLevel": 4,
        "version": 1,
        "difficulty": 4,
        "topicId": "inter-giai-tri",
        "tags": [
          "h41001",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu chuẩn HSK 4 (Câu 89 · H41001): \"Tiếng Trung của anh ấy nói rất lưu loát.\"",
        "tiles": [
          "说得",
          "他的中文",
          "很流利",
          "。"
        ],
        "correctAnswer": [
          "他的中文",
          "说得",
          "很流利",
          "。"
        ],
        "explanation": "Bổ ngữ trình độ với \"得\": Động từ (说) + 得 + Tính từ (很流利).",
        "pinyin": "Tā de Zhōngwén shuō de hěn liúlì."
      }
    ]
  },
];

export const intermediateLevelTestSampleExams: Exam[] = [
  {
    id: "inter-h31001-sample",
    topicId: "inter-giao-thong",
    levelId: "intermediate",
    title: "Đề mẫu chuẩn HSK 3",
    description: "15 câu chuẩn HSK 3 trích từ bộ đề H31001 phục vụ bài kiểm tra vượt cấp Trung cấp.",
    questions: [
      {
        id: "i-h31001-1",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe", "hsk3_h31001"],
        chineseText: "我以前以为北京话就是普通话，到北京两年后，我才发现不是这样的。",
        pinyin: "Wǒ yǐqián yǐwéi Běijīnghuà jiù shì Pǔtōnghuà, dào Běijīng liǎng nián hòu, wǒ cái fāxiàn bú shì zhèyàng de.",
        prompt: "Nghe đoạn ghi âm và chọn nhận định Đúng hay Sai: ★ 北京话和普通话是相同的。",
        options: ["Đúng (√)", "Sai (×)"],
        correctAnswer: "Sai (×)",
        explanation: "Người nói chia sẻ sau 2 năm đến Bắc Kinh mới phát hiện tiếng Bắc Kinh và tiếng Phổ thông không giống nhau ('不是这样的') → Sai (×).",
      },
      {
        id: "i-h31001-2",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe", "hsk3_h31001"],
        chineseText: "这辆车现在能卖十万块钱吧，我两年前买的时候花了二十多万。",
        pinyin: "Zhè liàng chē xiànzài néng mài shí wàn kuài qián ba, wǒ liǎng nián qián mǎi de shíhou huāle èrshí duō wàn.",
        prompt: "Nghe đoạn ghi âm và chọn nhận định Đúng hay Sai: ★ 这是辆旧车。",
        options: ["Đúng (√)", "Sai (×)"],
        correctAnswer: "Đúng (√)",
        explanation: "Chiếc xe mua từ 2 năm trước ('两年前买的') và hiện giá bán lại giảm còn 10 vạn tệ → Đây là xe cũ (旧车) → Đúng (√).",
      },
      {
        id: "i-h31001-3",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["luyện_nghe", "hsk3_h31001"],
        chineseText: "女：大家都很关心您的身体，现在好些了吗？男：没事，不用担心。就是感冒发烧，很快就会好的。问：男的怎么了？",
        pinyin: "Dàjiā dōu hěn guānxīn nín de shēntǐ, xiànzài hǎoxiē le ma? — Méishì, búyòng dānxīn. Jiùshì gǎnmào fāshāo, hěn kuài jiù huì hǎo de.",
        prompt: "Nghe hội thoại và chọn đáp án đúng:",
        options: ["迟到了", "生病了", "生气了"],
        correctAnswer: "生病了",
        explanation: "Anh ấy bị '感冒发烧' (cảm cúm và sốt), tức là bị ốm (生病了).",
      },
      {
        id: "i-h31001-4",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe", "hsk3_h31001"],
        chineseText: "女：我现在就在学校西门，但我没找到你说的书店。男：你再向南走两百米就能看到了，我就在书店门口等你。问：女的要去哪儿？",
        pinyin: "Wǒ xiànzài jiù zài xuéxiào xīmén, dàn wǒ méi zhǎodào nǐ shuō de shūdiàn. — Nǐ zài xiàng nán zǒu liǎngbǎi mǐ jiù néng kàndào le.",
        prompt: "Nghe hội thoại và chọn đáp án đúng:",
        options: ["商店", "书店", "学校东门"],
        correctAnswer: "书店",
        explanation: "Cô ấy đang tìm hiệu sách ('没找到你说的书店') và anh ấy đang đợi trước cửa hiệu sách → Đích đến là 书店.",
      },
      {
        id: "i-h31001-5",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["luyện_nghe", "hsk3_h31001"],
        chineseText: "女：现在天“短”了。男：天“短”了是什么意思？我没听懂。女：就是说白天的时间短了，天黑的时间早了，明白了？问：天“短”了表示什么意思？",
        pinyin: "Xiànzài tiān duǎn le. — Jiùshì shuō báitiān de shíjiān duǎn le, tiānhēi de shíjiān zǎo le.",
        prompt: "Nghe hội thoại và chọn đáp án đúng:",
        options: ["夏天来了", "月亮出来了", "天黑得早了"],
        correctAnswer: "天黑得早了",
        explanation: "Người nữ giải thích: ngày ngắn lại nghĩa là thời gian ban ngày ngắn hơn và trời tối sớm hơn ('天黑的时间早了').",
      },
      {
        id: "i-h31001-6",
        type: "listen_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["luyện_nghe", "hsk3_h31001"],
        chineseText: "女：你在忙什么呢？刚才打你的手机你也不接。男：对不起，我刚洗了个澡，没听见，有什么事吗？问：男的刚才为什么没接电话？",
        pinyin: "Gāngcái dǎ nǐ de shǒujī nǐ yě bù jiē. — Duìbuqǐ, wǒ gāng xǐle ge zǎo, méi tīngjiàn.",
        prompt: "Nghe hội thoại và chọn đáp án đúng:",
        options: ["在洗澡", "在睡觉", "在看新闻"],
        correctAnswer: "在洗澡",
        explanation: "Anh ấy nói '我刚洗了个澡，没听见' (Tôi vừa đi tắm nên không nghe thấy).",
      },
      {
        id: "i-h31001-7",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["điền_từ", "hsk3_h31001"],
        chineseText: "电影马上就要开始了，（ ）手机关了吧。",
        pinyin: "Diànyǐng mǎshàng jiù yào kāishǐ le, ( ) shǒujī guān le ba.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '电影马上就要开始了，（ ）手机关了吧。'",
        options: ["把", "其实", "感冒", "附近"],
        correctAnswer: "把",
        explanation: "Câu chữ 把: 把 + Tân ngữ (手机) + Động từ + Thành phần khác (关了吧). 'Phim sắp bắt đầu rồi, tắt điện thoại đi thôi.'",
      },
      {
        id: "i-h31001-8",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["điền_từ", "hsk3_h31001"],
        chineseText: "您可以选择火车站（ ）的宾馆，住那儿会更方便。",
        pinyin: "Nín kěyǐ xuǎnzé huǒchēzhàn ( ) de bīnguǎn, zhù nàr huì gèng fāngbiàn.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '您可以选择火车站（ ）的宾馆，住那儿会更方便。'",
        options: ["附近", "舒服", "声音", "把"],
        correctAnswer: "附近",
        explanation: "火车站附近 (gần ga tàu hỏa): 'Quý khách có thể chọn khách sạn ở gần ga tàu hỏa, ở đó sẽ thuận tiện hơn.'",
      },
      {
        id: "i-h31001-9",
        type: "fill_in_blank",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["điền_từ", "hsk3_h31001"],
        chineseText: "A：牛奶呢？ B：一定是（ ）猫喝了。",
        pinyin: "Niúnǎi ne? — Yídìng shì ( ) māo hē le.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống: '牛奶呢？— 一定是（ ）猫喝了。'",
        options: ["被", "一直", "打扫", "刻"],
        correctAnswer: "被",
        explanation: "Câu bị động chữ 被: 'Chắc chắn là bị con mèo uống mất rồi.'",
      },
      {
        id: "i-h31001-10",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["đọc_hiểu", "hsk3_h31001"],
        chineseText: "人们常说：今天工作不努力，明天努力找工作。",
        pinyin: "Rénmen cháng shuō: Jīntiān gōngzuò bù nǔlì, míngtiān nǔlì zhǎo gōngzuò.",
        prompt: "Đọc câu trên và chọn ý chính: ★ 这句话的意思主要是：",
        options: ["要努力工作", "明天会更好", "时间过得太快"],
        correctAnswer: "要努力工作",
        explanation: "'Hôm nay làm việc không nỗ lực, ngày mai nỗ lực đi tìm việc' → Khuyên mọi người phải cố gắng làm việc (要努力工作).",
      },
      {
        id: "i-h31001-11",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-suc-khoe",
        tags: ["đọc_hiểu", "hsk3_h31001"],
        chineseText: "我对这儿很满意，虽然没有花园，但是离河边很近，那里有草地，有大树，还有鸟；虽然冬天天气很冷，但是空气新鲜，而且房间里一点儿也不冷。",
        pinyin: "Wǒ duì zhèr hěn mǎnyì, suīrán méiyǒu huāyuán, dànshì lí hébiān hěn jìn...",
        prompt: "Đọc đoạn văn và chọn đáp án đúng: ★ 使他觉得满意的是：",
        options: ["没有花园", "房间很大", "离河很近"],
        correctAnswer: "离河很近",
        explanation: "Đoạn văn nêu rõ '虽然没有花园，但是离河边很近...' (tuy không có vườn nhưng rất gần bờ sông) → 离河很近.",
      },
      {
        id: "i-h31001-12",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["đọc_hiểu", "hsk3_h31001"],
        chineseText: "我去年春节去过一次上海，今年再去的时候，发现那里的变化非常大。经过那条街道时，我几乎不认识了。",
        pinyin: "Wǒ qùnián Chūnjié qùguo yí cì Shànghǎi, jīnnián zài qù de shíhou, fāxiàn nàlǐ de biànhuà fēicháng dà.",
        prompt: "Đọc đoạn văn và chọn đáp án đúng: ★ 根据这段话，可以知道：",
        options: ["现在是春节", "上海变化很大", "上海人很热情"],
        correctAnswer: "上海变化很大",
        explanation: "Câu văn ghi rõ '发现那里的变化非常大' (phát hiện sự thay đổi ở Thượng Hải rất lớn).",
      },
      {
        id: "i-h31001-13",
        type: "multiple_choice",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-cong-viec",
        tags: ["đọc_hiểu", "hsk3_h31001"],
        chineseText: "小刘是一位小学老师，教三年级的数学，他虽然很年轻，但是课讲得很好，同学们都很喜欢他。",
        pinyin: "Xiǎo Liú shì yí wèi xiǎoxué lǎoshī... tā suīrán hěn niánqīng, dànshì kè jiǎng de hěn hǎo.",
        prompt: "Đọc đoạn văn và chọn đáp án đúng: ★ 学生为什么喜欢刘老师？",
        options: ["很年轻", "课讲得好", "对学生要求高"],
        correctAnswer: "课讲得好",
        explanation: "Vì thầy giảng bài rất hay ('课讲得很好') nên học sinh đều yêu quý thầy.",
      },
      {
        id: "i-h31001-14",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giai-tri",
        tags: ["sắp_xếp_câu", "hsk3_h31001"],
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        tiles: ["弟弟", "高兴地", "笑了", "。"],
        correctAnswer: ["弟弟", "高兴地", "笑了", "。"],
        explanation: "Trạng ngữ + 地 + Động từ: 弟弟高兴地笑了。(Em trai vui vẻ cười rồi.)",
      },
      {
        id: "i-h31001-15",
        type: "word_order",
        hskLevel: 3,
        version: 1,
        difficulty: 3,
        topicId: "inter-giao-thong",
        tags: ["sắp_xếp_câu", "hsk3_h31001"],
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        tiles: ["这个城市的环境", "变得", "越来越好", "了", "。"],
        correctAnswer: ["这个城市的环境", "变得", "越来越好", "了", "。"],
        explanation: "Chủ ngữ + 变得 + 越来越 + Tính từ + 了: 这个城市的环境变得越来越好了。(Môi trường của thành phố này ngày càng trở nên tốt đẹp hơn.)",
      },
    ],
  },
  {
    id: "inter-h41001-sample",
    topicId: "inter-cong-viec",
    levelId: "intermediate",
    title: "Đề mẫu chuẩn HSK 4",
    description: "15 câu chuẩn HSK 4 trích từ bộ đề H41001 phục vụ bài kiểm tra vượt cấp Trung cấp.",
    questions: [
      {
        id: "i-h41001-1",
        type: "listen_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe", "hsk4_h41001"],
        chineseText: "男：请问，附近有超市吗？女：前面那儿有个银行，银行对面有一个小超市。问：超市在哪儿？",
        pinyin: "Qǐngwèn, fùjìn yǒu chāoshì ma? — Qiánmiàn nàr yǒu ge yínháng, yínháng duìmiàn yǒu yí ge xiǎo chāoshì.",
        prompt: "Nghe hội thoại và chọn vị trí chính xác:",
        options: ["银行对面", "银行右边", "车站附近", "使馆西边"],
        correctAnswer: "银行对面",
        explanation: "Người nữ chỉ dẫn: '银行对面有一个小超市' (Đối diện ngân hàng có một siêu thị nhỏ).",
      },
      {
        id: "i-h41001-2",
        type: "listen_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["luyện_nghe", "hsk4_h41001"],
        chineseText: "女：听说你准备出国读博士？男：是啊，已经申请了。如果顺利的话，下个月就可以出发了。问：男的打算做什么？",
        pinyin: "Tīngshuō nǐ zhǔnbèi chūguó dú bóshì? — Shì a, yǐjīng shēnqǐng le.",
        prompt: "Nghe hội thoại và chọn đáp án đúng:",
        options: ["结婚", "去旅游", "出国工作", "出国读书"],
        correctAnswer: "出国读书",
        explanation: "Anh ấy chuẩn bị '出国读博士' (ra nước ngoài học tiến sĩ) → 出国读书.",
      },
      {
        id: "i-h41001-3",
        type: "listen_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["luyện_nghe", "hsk4_h41001"],
        chineseText: "男：明天的面试很重要，你千万不要迟到。女：我知道，你别担心了，我一定会准时到的。问：男的希望女的怎么样？",
        pinyin: "Míngtiān de miànshì hěn zhòngyào, nǐ qiānwàn búyào chídào.",
        prompt: "Nghe hội thoại và chọn đáp án đúng:",
        options: ["请客", "按时到", "别生气", "换一个航班"],
        correctAnswer: "按时到",
        explanation: "'千万不要迟到' (tuyệt đối đừng đến muộn) đồng nghĩa với hy vọng cô ấy đến đúng giờ (按时到).",
      },
      {
        id: "i-h41001-4",
        type: "listen_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["luyện_nghe", "hsk4_h41001"],
        chineseText: "女：你对小李的印象怎么样？男：他的优点是有礼貌，诚实，能吃苦，就是太马虎、太粗心了，不适合我们的工作。问：小李为什么被拒绝了？",
        pinyin: "Tā de yōudiǎn shì yǒu lǐmào, chéngshí, néng chīkǔ, jiùshì tài mǎhu, tài cūxīn le.",
        prompt: "Nghe hội thoại và chọn đáp án đúng:",
        options: ["很穷", "很粗心", "不专业", "不友好"],
        correctAnswer: "很粗心",
        explanation: "Lý do không phù hợp với công việc là '太马虎、太粗心了' (quá cẩu thả, bất cẩn).",
      },
      {
        id: "i-h41001-5",
        type: "listen_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giao-thong",
        tags: ["luyện_nghe", "hsk4_h41001"],
        chineseText: "这房子家具全，电视、空调、冰箱都有并且都很新；离火车站也很近，交通方便，离您公司也不远，价格也比较便宜，真的很值得考虑。问：关于这房子，下列哪个正确？",
        pinyin: "Zhè fángzi jiājù quán... lí huǒchēzhàn yě hěn jìn, jiāotōng fāngbiàn.",
        prompt: "Nghe đoạn giới thiệu và chọn thông tin đúng:",
        options: ["很贵", "离机场近", "交通方便", "周围风景不错"],
        correctAnswer: "交通方便",
        explanation: "Đoạn văn nói rõ ngôi nhà gần ga tàu, '交通方便' (giao thông thuận tiện) và giá khá rẻ.",
      },
      {
        id: "i-h41001-6",
        type: "fill_in_blank",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giao-thong",
        tags: ["điền_từ", "hsk4_h41001"],
        chineseText: "你去买啤酒吗？（ ）帮我买一盒牛奶吧。",
        pinyin: "Nǐ qù mǎi píjiǔ ma? ( ) bāng wǒ mǎi yì hé niúnǎi ba.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống:",
        options: ["顺便", "禁止", "推迟", "坚持"],
        correctAnswer: "顺便",
        explanation: "顺便 (tiện thể): 'Bạn đi mua bia à? Tiện thể mua giúp tôi một hộp sữa nhé.'",
      },
      {
        id: "i-h41001-7",
        type: "fill_in_blank",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["điền_từ", "hsk4_h41001"],
        chineseText: "刚才听广播说明天可能会下大雨，足球比赛恐怕要（ ）了。",
        pinyin: "Gāngcái tīng guǎngbō shuō míngtiān kěnéng huì xià dàyǔ, zúqiú bǐsài kǒngpà yào ( ) le.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống:",
        options: ["推迟", "禁止", "估计", "坚持"],
        correctAnswer: "推迟",
        explanation: "推迟 (hoãn lại): 'Vừa nghe đài báo ngày mai có thể mưa to, trận bóng đá e rằng phải hoãn lại rồi.'",
      },
      {
        id: "i-h41001-8",
        type: "fill_in_blank",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giao-thong",
        tags: ["điền_từ", "hsk4_h41001"],
        chineseText: "飞机上（ ）使用手机，飞行过程中手机也要关上。",
        pinyin: "Fēijī shàng ( ) shǐyòng shǒujī, fēixíng guòchéng zhōng shǒujī yě yào guānshang.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống:",
        options: ["禁止", "推迟", "顺便", "海洋"],
        correctAnswer: "禁止",
        explanation: "禁止 (nghiêm cấm): 'Trên máy bay cấm sử dụng điện thoại.'",
      },
      {
        id: "i-h41001-9",
        type: "fill_in_blank",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["điền_từ", "hsk4_h41001"],
        chineseText: "语言是交流的（ ），只记字典、词典里的字、词是不够的，要多听多说。",
        pinyin: "Yǔyán shì jiāoliú de ( ), zhǐ jì zìdiǎn, cídiǎn lǐ de zì, cí shì búgòu de.",
        prompt: "Chọn từ thích hợp điền vào chỗ trống:",
        options: ["工具", "温度", "辛苦", "抱歉"],
        correctAnswer: "工具",
        explanation: "交流的工具 (công cụ giao tiếp): 'Ngôn ngữ là công cụ để giao tiếp.'",
      },
      {
        id: "i-h41001-10",
        type: "multiple_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-suc-khoe",
        tags: ["đọc_hiểu", "hsk4_h41001"],
        chineseText: "刷牙的时候，水太冷或者太热，都会给牙的健康带来不好的影响。研究发现，用35度的温水刷牙才是最合适的。",
        pinyin: "Shuāyá de shíhou, shuǐ tài lěng huòzhě tài rè, dōu huì gěi yá de jiànkāng dàilái bù hǎo de yǐngxiǎng.",
        prompt: "Đọc đoạn văn và chọn đáp án đúng: ★ 刷牙时，我们应该：",
        options: ["使用温水", "常换牙刷", "早晚各一次", "至少刷5分钟"],
        correctAnswer: "使用温水",
        explanation: "Đoạn văn kết luận: dùng nước ấm 35 độ ('用35度的温水刷牙') là thích hợp nhất → 使用温水.",
      },
      {
        id: "i-h41001-11",
        type: "multiple_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["đọc_hiểu", "hsk4_h41001"],
        chineseText: "有些人喜欢不停地换工作，他们总以为新工作一定比现在的好。实际上，一般情况下，完全适应一个新的工作需要一年时间，因此，经常换工作不一定好，根据自己的条件，把一份工作坚持做到最好才是正确的选择。",
        pinyin: "Yǒuxiē rén xǐhuan bùtíng de huàn gōngzuò, tāmen zǒng yǐwéi xīn gōngzuò yídìng bǐ xiànzài de hǎo.",
        prompt: "Đọc đoạn văn và chọn đáp án đúng: ★ 有些人经常换工作是因为他们：",
        options: ["极其努力", "非常得意", "工作不愉快", "相信新工作更好"],
        correctAnswer: "相信新工作更好",
        explanation: "Họ luôn cho rằng công việc mới nhất định tốt hơn hiện tại ('总以为新工作一定比现在的好') → 相信新工作更好.",
      },
      {
        id: "i-h41001-12",
        type: "multiple_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["đọc_hiểu", "hsk4_h41001"],
        chineseText: "原谅是一种美，我们常说要学会原谅别人，但也要试着原谅自己。我们都有缺点，不可能把每件事都做得很好。",
        pinyin: "Yuánliàng shì yì zhǒng měi, wǒmen cháng shuō yào xuéhuì yuánliàng biérén, dàn yě yào shìzhe yuánliàng zìjǐ.",
        prompt: "Đọc đoạn văn và chọn ý chính: ★ 这段话主要说，我们应该：",
        options: ["感谢别人", "尊重别人", "原谅自己", "成为优秀的人"],
        correctAnswer: "原谅自己",
        explanation: "Trọng tâm sau chữ '但' nhấn mạnh: ngoài tha thứ cho người khác, cũng phải tập tha thứ cho chính mình (原谅自己).",
      },
      {
        id: "i-h41001-13",
        type: "multiple_choice",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-giai-tri",
        tags: ["đọc_hiểu", "hsk4_h41001"],
        chineseText: "什么是真正的朋友？有些人觉得就是能和自己一起快乐的人，其实朋友应该像镜子，能帮你看清自己的缺点；无论你成功或者失败，永远都支持你。",
        pinyin: "Shénme shì zhēnzhèng de péngyou? ... Qíshí péngyou yīnggāi xiàng jìngzi, néng bāng nǐ kànqīng zìjǐ de quēdiǎn.",
        prompt: "Đọc đoạn văn và chọn ý chính: ★ 这段话主要谈：",
        options: ["谁能成功", "学会改变", "怎样支持朋友", "什么是真朋友"],
        correctAnswer: "什么是真朋友",
        explanation: "Toàn đoạn xoay quanh câu hỏi mở đầu '什么是真正的朋友？' (Thế nào là người bạn thực sự?).",
      },
      {
        id: "i-h41001-14",
        type: "word_order",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["sắp_xếp_câu", "hsk4_h41001"],
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        tiles: ["亚洲经济的", "增长速度", "正在", "逐渐", "提高", "。"],
        correctAnswer: ["亚洲经济的", "增长速度", "正在", "逐渐", "提高", "。"],
        explanation: "亚洲经济的增长速度正在逐渐提高。(Tốc độ tăng trưởng kinh tế châu Á đang dần nâng cao.)",
      },
      {
        id: "i-h41001-15",
        type: "word_order",
        hskLevel: 4,
        version: 1,
        difficulty: 4,
        topicId: "inter-cong-viec",
        tags: ["sắp_xếp_câu", "hsk4_h41001"],
        prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
        tiles: ["代表们", "决定", "结束", "会议", "。"],
        correctAnswer: ["代表们", "决定", "结束", "会议", "。"],
        explanation: "代表们决定结束会议。(Các đại biểu quyết định kết thúc cuộc họp.)",
      },
    ],
  },
];
