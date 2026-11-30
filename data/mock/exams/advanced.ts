import { Exam, Question } from "@/types";

export const advancedExams: Exam[] = [
  // ==================== TOPIC: XÃ HỘI & MÔI TRƯỜNG ====================
  {
    id: "adv-xa-hoi-1",
    topicId: "adv-xa-hoi",
    levelId: "advanced",
    title: "Phát triển bền vững & Năng lượng tái tạo",
    description: "Chủ đề môi trường HSK 5-6: 可持续发展, 低碳环保, 清洁能源, 碳中和, 保护生态.",
    questions: [
      {
        id: "a-xh-1-1",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["văn_phong_nghị_luận"],
        prompt: "Sắp xếp câu: 'Bảo vệ môi trường sinh thái là trách nhiệm và sứ mệnh chung của toàn nhân loại.'",
        tiles: ["保护","生态环境","是","全人类","共同的","责任","与","使命","。"],
        distractors: ["保障","并非","使命感"],
        correctAnswer: ["保护","生态环境","是","全人类","共同的","责任","与","使命","。"],
        explanation: "Cấu trúc định - trung: 全人类 (toàn nhân loại) + 共同的 (chung) + 责任与使命 (trách nhiệm và sứ mệnh). '保护' là động từ làm chủ ngữ trong phân câu thứ nhất.",
        pinyin: "Bǎohù shēngtài huánjìng shì quán rénlèi gòngtóng de zérèn yǔ shǐmìng.",
      },
      {
        id: "a-xh-1-2",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["thuật_ngữ_môi_trường"],
        prompt: "在应对全球气候变化的行动中，'碳中和' 目标是指：",
        options: ["净零排放（碳排放与吸收平衡）", "生产活性炭", "大量燃烧煤炭", "加速开采天然气"],
        correctAnswer: "净零排放（碳排放与吸收平衡）",
        explanation: "碳中和 = Carbon Neutrality / Trung hòa lượng carbon thải ra môi trường.",
      },
      {
        id: "a-xh-1-3",
        type: "fill_in_blank",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["liên_từ_chính_luận"],
        prompt: "选用书面语连接词：'开发新能源___解决能源危机，更关系到地球的未来。'",
        options: ["尽管", "不仅旨在", "宁可", "虽然"],
        correctAnswer: "不仅旨在",
        explanation: "'旨在' (zhǐzài) là từ thư diện ngữ cao cấp có nghĩa là 'nhằm mục đích'.",
      },
      {
        id: "a-xh-1-4",
        type: "matching",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["thuật_ngữ"],
        prompt: "Ghép các thuật ngữ phát triển xanh với nội hàm tương ứng:",
        pairs: [ { "id": "gr1", "left": "低碳生活 (dītàn shēnghuó)", "right": "减少个人碳足迹与能源消耗的日常方式" }, { "id": "gr2", "left": "清洁能源 (qīngjié néngyuán)", "right": "风能、太阳能等零排放的可再生能源" }, { "id": "gr3", "left": "生态平衡 (shēngtài pínghéng)", "right": "生物与自然环境之间协调稳定的状态" }, { "id": "gr4", "left": "可持续发展 (kěchíxù fāzhǎn)", "right": "既满足当代需求又不损害后代利益的模式" } ],
        correctAnswer: {"gr1":"减少个人碳足迹与能源消耗的日常方式","gr2":"风能、太阳能等零排放的可再生能源","gr3":"生物与自然环境之间协调稳定的状态","gr4":"既满足当代需求又不损害后代利益的模式"},
        explanation: "Định nghĩa chuẩn thuật ngữ bảo vệ môi trường HSK 5-6.",
      },
      {
        id: "a-xh-1-5",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe_thời_sự"],
        prompt: "听录音，关于绿色转型的观点是：",
        chineseText: "我们绝不能以牺牲生态环境为代价来换取一时的经济增长。",
        pinyin: "Wǒmen jué bùnéng yǐ xīshēng shēngtài huánjìng wéi dàijià lái huànqǔ yìshí de jīngjì zēngzhǎng.",
        options: ["经济增长后生态环境自然会得到恢复", "应当优先发展重工业之后再治理环境", "绝不能以牺牲生态环境为代价换取一时经济增长", "政府应当暂停所有企业的生产经营活动"],
        correctAnswer: "绝不能以牺牲生态环境为代价换取一时经济增长",
        explanation: "以...为代价 (lấy cái gì làm cái giá phải trả), 换取 (đánh đổi lấy).",
      },
      {
        id: "a-xh-1-6",
        type: "pinyin_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của từ '负荷' (tải trọng/áp lực chịu tải của môi trường) là:",
        options: ["fùkē", "fùhé", "fǔhè", "fùhè"],
        correctAnswer: "fùhè",
        explanation: "Chữ 荷 là từ đa âm: 负荷 (fùhè - gánh vác tải trọng, thanh 4), phân biệt với 荷花 (héhuā - hoa sen, thanh 2).",
      },
      {
        id: "a-xh-1-7",
        type: "short_translate",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Bảo vệ môi trường là trách nhiệm của mỗi công dân.'",
        correctAnswer: ["保护环境是每个公民的责任","保护环境是每个公民的责任。","保护生态环境是每个公民的责任","保护生态环境是每个公民的责任。"],
        explanation: "公民 (công dân), 责任 (trách nhiệm). Cấu trúc câu vị ngữ danh từ chữ 是.",
      },
      {
        id: "a-xh-1-8",
        type: "listen_word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe"],
        chineseText: "绿水青山就是金山银山。",
        pinyin: "Lǜ shuǐ qīng shān jiù shì jīnshān yínshān.",
        prompt: "Nghe và sắp xếp khẩu hiệu văn minh sinh thái nổi tiếng:",
        tiles: ["绿水","青山","就是","金山","银山","。"],
        distractors: ["白山","也是","非"],
        correctAnswer: ["绿水","青山","就是","金山","银山","。"],
        explanation: "Khẩu hiệu văn minh sinh thái kinh điển trong văn nghị luận: '绿水青山就是金山银山'.",
      },
      {
        id: "a-xh-1-9",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["ngữ_pháp_thư_diện"],
        prompt: "书面语成语 '显而易见' 表达的意思是：",
        options: ["事情极其明显，极其容易看清楚", "难以预料未来的走向", "需要严格保守秘密", "情况极其复杂，难以理解"],
        correctAnswer: "事情极其明显，极其容易看清楚",
        explanation: "显 (hiện rõ) + 而易见 (mà dễ nhìn thấy).",
      },
      {
        id: "a-xh-1-10",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Rõ ràng là chuyển đổi năng lượng xanh là xu thế tất yếu của thời đại.'",
        tiles: ["显而易见","，","绿色转型","是","时代的","必然","趋势","。"],
        distractors: ["俨然","偶然","趋向"],
        correctAnswer: ["显而易见","，","绿色转型是","时代的","必然","趋势","。"],
        explanation: "显而易见 (thư diện ngữ: rõ ràng thấy rõ), 必然趋势 (xu thế tất yếu).",
        pinyin: "Xiǎn'éryìjiàn, lǜsè zhuǎnxíng shì bìrán qūshì.",
      },
    ],
  },
  {
    id: "adv-xa-hoi-2",
    topicId: "adv-xa-hoi",
    levelId: "advanced",
    title: "Trí tuệ nhân tạo & Kỷ nguyên số",
    description: "Khoa học công nghệ số: 人工智能, 大数据, 算法, 隐私保护, 自动化.",
    questions: [
      {
        id: "a-xh-2-1",
        type: "word_order",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["công_nghệ"],
        prompt: "Sắp xếp câu: 'Trí tuệ nhân tạo đang làm thay đổi sâu sắc phương thức sản xuất và sinh hoạt của con người.'",
        tiles: ["人工智能","正在","深刻改变","人类的","生产","生活","方式","。"],
        distractors: ["深化","而且","款式"],
        correctAnswer: ["人工智能","正在","深刻改变","人类的","生产","生活","方式","。"],
        explanation: "深刻改变 (thay đổi sâu sắc), 生产生活方式 (phương thức sản xuất và đời sống).",
        pinyin: "Réngōng zhìnéng zhèngzài shēnkè gǎibiàn rénlèi de shēngchǎn shēnghuó fāngshì.",
      },
      {
        id: "a-xh-2-2",
        type: "multiple_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["thuật_ngữ_ai"],
        prompt: "信息技术与人工智能领域中的核心概念 '算法' 是指：",
        options: ["古代算盘", "算法 (Algorithm)", "除法运算", "飞机硬件"],
        correctAnswer: "算法 (Algorithm)",
        explanation: "算法 = Thuật toán.",
      },
      {
        id: "a-xh-2-3",
        type: "fill_in_blank",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["từ_nối_chính_luận"],
        prompt: "选词填空：'在享受数字化便利的同时，我们___高度重视个人隐私保护。'",
        options: ["不妨", "决不", "也必须", "索性"],
        correctAnswer: "也必须",
        explanation: "Biểu thị sự cần thiết đi kèm đồng thời.",
      },
      {
        id: "a-xh-2-4",
        type: "matching",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["công_nghệ_số"],
        prompt: "Ghép các động từ cao cấp với tân ngữ tương ứng trong lĩnh vực công nghệ số:",
        pairs: [ { "id": "ai1", "left": "迭代 (diédài)", "right": "软件系统与算法模型" }, { "id": "ai2", "left": "采集 (cǎijí)", "right": "海量用户行为数据" }, { "id": "ai3", "left": "赋能 (fùnéng)", "right": "传统制造业智能化升级" }, { "id": "ai4", "left": "防范 (fángfàn)", "right": "个人隐私泄露风险" } ],
        correctAnswer: {"ai1":"软件系统与算法模型","ai2":"海量用户行为数据","ai3":"传统制造业智能化升级","ai4":"个人隐私泄露风险"},
        explanation: "Cụm động - tân kinh điển trong bài luận kinh tế số HSK 6.",
      },
      {
        id: "a-xh-2-5",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe"],
        prompt: "听录音，自动化对就业带来的影响是：",
        chineseText: "技术的迭代升级不可避免地会对传统就业结构带来巨大冲击。",
        pinyin: "Jìshù de diédài shēngjí bùkě bìmiǎn de huì duì chuántǒng jiùyè jiégòu dàilái jùdà chōngjī.",
        options: ["传统就业结构完全不受机器自动化的影响", "政府应该立法禁止工厂推行自动化", "新技术会帮助所有劳动者减少工作时长", "技术的迭代升级不可避免会对传统就业结构带来巨大冲击"],
        correctAnswer: "技术的迭代升级不可避免会对传统就业结构带来巨大冲击",
        explanation: "迭代升级 (nâng cấp lặp chu kỳ), 不可避免 (không thể tránh khỏi), 冲击 (cú sốc va đập).",
      },
      {
        id: "a-xh-2-6",
        type: "pinyin_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của từ '潜移默化' (thay đổi ngấm ngầm từng chút một) là:",
        options: ["qián yí mò huà", "qiǎn yí mò huà", "qián yí mè huà", "qián yī mò huà"],
        correctAnswer: "qián yí mò huà",
        explanation: "潜 (qián, thanh 2 - ẩn giấu), 移 (yí), 默 (mò - thầm lặng), 化 (huà - chuyển hóa). Bẫy thường đọc nhầm 潜 thành thanh 3 (qiǎn).",
      },
      {
        id: "a-xh-2-7",
        type: "short_translate",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Công nghệ là một con dao hai lưỡi.'",
        correctAnswer: ["科技是一把双刃剑","科技是一把双刃剑。","技术是一把双刃剑","技术是一把双刃剑。","科学技术是一把双刃剑","科学技术是一把双刃剑。"],
        explanation: "双刃剑 (shuāngrènjiàn - con dao hai lưỡi, lượng từ 把).",
      },
      {
        id: "a-xh-2-8",
        type: "listen_word_order",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe"],
        chineseText: "创新是引领发展的第一动力。",
        pinyin: "Chuàngxīn shì yǐnlǐng fāzhǎn de dì-yī dònglì.",
        prompt: "Nghe và sắp xếp phương châm phát triển khoa học công nghệ:",
        tiles: ["创新","是","引领","发展的","第一","动力","。"],
        distractors: ["动力学","初次","带领"],
        correctAnswer: ["创新","是","引领","发展的","第一","动力","。"],
        explanation: "引领发展 (dẫn dắt phát triển), 第一动力 (động lực số một).",
      },
      {
        id: "a-xh-2-9",
        type: "multiple_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["từ_vựng_chính_luận"],
        prompt: "成语 '毋庸置疑' 的同义成语是：",
        options: ["不可思议", "毫无疑问", "半信半疑", "难以置信"],
        correctAnswer: "毫无疑问",
        explanation: "毋庸 (không cần) + 置疑 (đặt câu hỏi nghi ngờ) = Không còn gì phải bàn cãi.",
      },
      {
        id: "a-xh-2-10",
        type: "word_order",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Không còn nghi ngờ gì nữa, tương lai thuộc về thế hệ nắm vững kỹ năng số.'",
        tiles: ["毋庸置疑","，","未来","属于","掌握","数字技能","的","人","。"],
        distractors: ["无可非议","属性","技能性"],
        correctAnswer: ["毋庸置疑","，","未来","属于","掌握","数字技能","的","人","。"],
        explanation: "毋庸置疑 = 毫无疑问 (không có gì phải nghi ngờ), 属于 (thuộc về).",
        pinyin: "Wúyōng-zhìyí, wèilái shǔyú zhǎngwò shùzì jìnéng de rén.",
      },
    ],
  },
  {
    "id": "adv-xa-hoi-3",
    "topicId": "adv-xa-hoi",
    "levelId": "advanced",
    "title": "HSK 5–6 khung mới: Năng lượng, Môi trường & Xã hội số",
    "description": "Luyện tập chuyên sâu từ vựng & ngữ pháp HSK 5–6 khung mới (2025-11): 即使/哪怕, 否则, 因此, 至于, 能源, 环保.",
    "questions": [
      {
        "id": "a-xh-3-1",
        "type": "listen_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe đoạn bình luận chuẩn HSK 5 và chọn nội dung đúng:",
        "chineseText": "发展清洁能源不仅能减少污染，而且有助于实现长期的环保目标。",
        "pinyin": "Fāzhǎn qīngjié néngyuán bùjǐn néng jiǎnshǎo wūrǎn, érqiě yǒuzhùyú shíxiàn chángqī de huánbǎo mùbiāo.",
        "options": [
          "Năng lượng sạch gây ô nhiễm nặng hơn",
          "Phát triển năng lượng sạch vừa giảm ô nhiễm vừa giúp đạt mục tiêu bảo vệ môi trường lâu dài",
          "Không cần đặt mục tiêu bảo vệ môi trường",
          "Năng lượng sạch chỉ dùng được ngắn hạn"
        ],
        "correctAnswer": "Phát triển năng lượng sạch vừa giảm ô nhiễm vừa giúp đạt mục tiêu bảo vệ môi trường lâu dài",
        "explanation": "清洁能源 (năng lượng sạch), 有助于 (có ích cho / góp phần vào), 环保目标 (mục tiêu bảo vệ môi trường)."
      },
      {
        "id": "a-xh-3-2",
        "type": "fill_in_blank",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_ngữ_pháp"
        ],
        "prompt": "Chọn liên từ HSK 5 đúng: \"我们必须从现在开始节约用水，______未来将面临严重的水资源短缺。\"",
        "options": [
          "否则",
          "从而",
          "况且",
          "既然"
        ],
        "correctAnswer": "否则",
        "explanation": "否则 (fǒuzé) = nếu không thì (chỉ hậu quả xảy ra nếu không làm theo vế trước)."
      },
      {
        "id": "a-xh-3-3",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk6_ngữ_pháp"
        ],
        "prompt": "Trong văn bản HSK 6: \"关于新政策的实施时间，目前已经确定；至于具体的补贴标准，相关部门还在讨论中。\" — Từ \"至于\" có tác dụng gì?",
        "options": [
          "Dẫn ra nguyên nhân trực tiếp",
          "Chuyển sang đề cập một khía cạnh/vấn đề liên quan khác",
          "Biểu thị sự nhượng bộ",
          "Tổng kết toàn bộ bài viết"
        ],
        "correctAnswer": "Chuyển sang đề cập một khía cạnh/vấn đề liên quan khác",
        "explanation": "至于 (zhìyú - ngữ pháp HSK 6) = còn về phần..., dùng để chuyển sang một nội dung/khía cạnh khác."
      },
      {
        "id": "a-xh-3-4",
        "type": "matching",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_6_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng xã hội – môi trường HSK 5–6:",
        "pairs": [
          {
            "id": "p1",
            "left": "能源",
            "right": "Năng lượng"
          },
          {
            "id": "p2",
            "left": "环保",
            "right": "Bảo vệ môi trường"
          },
          {
            "id": "p3",
            "left": "衣食住行",
            "right": "Ăn mặc ở đi lại (đời sống)"
          },
          {
            "id": "p4",
            "left": "居然",
            "right": "Không ngờ lại"
          }
        ],
        "correctAnswer": {
          "p1": "Năng lượng",
          "p2": "Bảo vệ môi trường",
          "p3": "Ăn mặc ở đi lại (đời sống)",
          "p4": "Không ngờ lại"
        },
        "explanation": "Các từ và thành ngữ nằm trong Đề cương HSK 5–6 khung mới."
      },
      {
        "id": "a-xh-3-5",
        "type": "listen_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk6_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe đoạn tin xã hội chuẩn HSK 6 và chọn đáp án đúng:",
        "chineseText": "在大家的共同努力下，这条原本污染严重的河流总算恢复了清澈。",
        "pinyin": "Zài dàjiā de gòngtóng nǔlì xià, zhè tiáo yuánběn wūrǎn yánzhòng de héliú zǒngsuàn huīfù le qīngchè.",
        "options": [
          "Con sông vẫn bị ô nhiễm nặng hơn",
          "Nhờ nỗ lực chung, con sông ô nhiễm nặng cuối cùng đã trong xanh trở lại",
          "Không ai quan tâm đến con sông nữa",
          "Con sông đã bị lấp bỏ"
        ],
        "correctAnswer": "Nhờ nỗ lực chung, con sông ô nhiễm nặng cuối cùng đã trong xanh trở lại",
        "explanation": "总算 (zǒngsuàn - phó từ HSK 6) = cuối cùng cũng, rốt cuộc cũng (biểu thị mong đợi thành hiện thực)."
      },
      {
        "id": "a-xh-3-6",
        "type": "pinyin_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"能源\" (năng lượng):",
        "options": [
          "néngyuán",
          "něngyuán",
          "néngyuǎn",
          "nèngyuán"
        ],
        "correctAnswer": "néngyuán",
        "explanation": "能 (néng, thanh 2) + 源 (yuán, thanh 2)."
      },
      {
        "id": "a-xh-3-7",
        "type": "short_translate",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_khung_mới",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Mọi người đều biết rằng bảo vệ môi trường rất quan trọng.\"",
        "correctAnswer": [
          "众所周知，保护环境非常重要",
          "众所周知，保护环境非常重要。",
          "众所周知，保护环境很重要",
          "众所周知，保护环境很重要。"
        ],
        "explanation": "众所周知 (zhòngsuǒzhōuzhī) = mọi người đều biết."
      },
      {
        "id": "a-xh-3-8",
        "type": "listen_word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_khung_mới",
          "xếp_câu"
        ],
        "chineseText": "人工智能正在改变我们的生活方式。",
        "pinyin": "Réngōng zhìnéng zhèngzài gǎibiàn wǒmen de shēnghuó fāngshì.",
        "prompt": "Nghe và sắp xếp lại câu:",
        "tiles": [
          "改变",
          "人工智能",
          "我们的生活方式",
          "正在",
          "。"
        ],
        "correctAnswer": [
          "人工智能",
          "正在",
          "改变",
          "我们的生活方式",
          "。"
        ],
        "explanation": "人工智能 (trí tuệ nhân tạo), 生活方式 (phương thức sinh hoạt/lối sống)."
      },
      {
        "id": "a-xh-3-9",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk6_ngữ_pháp"
        ],
        "prompt": "Chọn câu dùng đúng cấu trúc HSK 6 \"就算……也……\":",
        "options": [
          "就算任务再艰巨，我们也要按时完成。",
          "就算任务再艰巨，所以我们完成了。",
          "就算任务再艰巨，因此大家很开心。",
          "就算任务再艰巨，而且非常容易。"
        ],
        "correctAnswer": "就算任务再艰巨，我们也要按时完成。",
        "explanation": "\"就算……也……\" = cho dù... cũng... (nhượng bộ giả thiết)."
      },
      {
        "id": "a-xh-3-10",
        "type": "word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_ngữ_pháp",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu với phó từ \"究竟\" (HSK 5): \"Rốt cuộc vì sao xảy ra vấn đề này?\"",
        "tiles": [
          "为什么",
          "究竟",
          "这个问题",
          "会发生",
          "？"
        ],
        "correctAnswer": [
          "这个问题",
          "究竟",
          "为什么",
          "会发生",
          "？"
        ],
        "explanation": "究竟 (rốt cuộc) dùng trong câu hỏi để truy tìm nguyên nhân/sự thật.",
        "pinyin": "Zhè gè wèntí jiūjìng wèishénme huì fāshēng?"
      }
    ]
  },
  {
    "id": "adv-xa-hoi-4",
    "topicId": "adv-xa-hoi",
    "levelId": "advanced",
    "title": "Tổng hợp HSK 5–6 khung mới: Xã hội, Môi trường & Đô thị",
    "description": "Bộ câu hỏi bám sát Đề cương từ vựng & ngữ pháp HSK 5–6 khung mới (2025-11) về sinh thái, đô thị hóa và an sinh xã hội.",
    "questions": [
      {
        "id": "a-xh-4-1",
        "type": "listen_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_khung_mới",
          "luyện_nghe",
          "môi_trường"
        ],
        "prompt": "Nghe đoạn tin chuẩn HSK 5–6 và chọn nhận định đúng:",
        "chineseText": "随着城市化的快速发展，如何保护生态环境已成为至关重要的问题。",
        "pinyin": "Suízhe chéngshìhuà de kuàisù fāzhǎn, rúhé bǎohù shēngtài huánjìng yǐ chéngwéi zhìguān zhòngyào de wèntí.",
        "options": [
          "Đô thị hóa không ảnh hưởng đến môi trường",
          "Bảo vệ môi trường sinh thái đã trở thành vấn đề vô cùng quan trọng",
          "Tốc độ đô thị hóa đang chậm lại",
          "Không cần quan tâm đến vấn đề sinh thái"
        ],
        "correctAnswer": "Bảo vệ môi trường sinh thái đã trở thành vấn đề vô cùng quan trọng",
        "explanation": "至关重要 (zhìguān zhòngyào - thành ngữ HSK 6 khung mới) = vô cùng quan trọng, có tính quyết định."
      },
      {
        "id": "a-xh-4-2",
        "type": "fill_in_blank",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_ngữ_pháp",
          "liên_từ"
        ],
        "prompt": "Chọn liên từ HSK 5 thích hợp: \"各地大力推广新能源汽车，______有效减少了城市空气污染。\"",
        "options": [
          "从而",
          "否则",
          "既然",
          "即使"
        ],
        "correctAnswer": "从而",
        "explanation": "从而 (cóng’ér) biểu thị kết quả hoặc mục đích tiếp nối từ vế nguyên nhân/biện pháp phía trước (\"từ đó mà...\")."
      },
      {
        "id": "a-xh-4-3",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk6_ngữ_pháp",
          "câu_điều_kiện"
        ],
        "prompt": "Câu nào sử dụng đúng cấu trúc điều kiện duy nhất HSK 6 \"除非……才……\"?",
        "options": [
          "除非大家共同努力，环境问题才能得到根本改善。",
          "除非大家共同努力，所以环境问题改善了。",
          "除非天气很冷，否则我才不去。",
          "除非他努力了，但是没成功。"
        ],
        "correctAnswer": "除非大家共同努力，环境问题才能得到根本改善。",
        "explanation": "\"除非 A，才 B\" biểu thị A là điều kiện duy nhất để B xảy ra (Trừ phi mọi người cùng nỗ lực, vấn đề môi trường mới được cải thiện căn bản)."
      },
      {
        "id": "a-xh-4-4",
        "type": "matching",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_6_khung_mới",
          "thành_ngữ"
        ],
        "prompt": "Nối từ vựng & thành ngữ HSK 5–6 khung mới với nghĩa tiếng Việt:",
        "pairs": [
          {
            "id": "p1",
            "left": "可持续发展",
            "right": "Phát triển bền vững"
          },
          {
            "id": "p2",
            "left": "千家万户",
            "right": "Muôn nhà / Hàng vạn hộ dân"
          },
          {
            "id": "p3",
            "left": "至关重要",
            "right": "Vô cùng quan trọng"
          },
          {
            "id": "p4",
            "left": "众所周知",
            "right": "Mọi người đều biết"
          }
        ],
        "correctAnswer": {
          "p1": "Phát triển bền vững",
          "p2": "Muôn nhà / Hàng vạn hộ dân",
          "p3": "Vô cùng quan trọng",
          "p4": "Mọi người đều biết"
        },
        "explanation": "Các cụm từ và thành ngữ trọng tâm trong Đề cương HSK 5–6 khung mới."
      },
      {
        "id": "a-xh-4-5",
        "type": "listen_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk6_khung_mới",
          "luyện_nghe",
          "xã_hội"
        ],
        "prompt": "Nghe đoạn phát biểu chuẩn HSK 6 và chọn ý chính:",
        "chineseText": "面对人口老龄化带来的挑战，社区养老服务正逐步覆盖千家万户。",
        "pinyin": "Miànduì rénkǒu lǎolínghuà dàilái de tiǎozhàn, shèqū yǎnglǎo fúwù zhèng zhúbù fùgài qiānjiāwànhù.",
        "options": [
          "Dân số trẻ hóa đang gây áp lực lớn",
          "Dịch vụ chăm sóc người cao tuổi tại cộng đồng đang dần phủ khắp mọi nhà",
          "Người cao tuổi không cần dịch vụ cộng đồng",
          "Các khu dân cư đang đóng cửa trung tâm dưỡng lão"
        ],
        "correctAnswer": "Dịch vụ chăm sóc người cao tuổi tại cộng đồng đang dần phủ khắp mọi nhà",
        "explanation": "人口老龄化 (già hóa dân số), 社区养老服务 (dịch vụ dưỡng lão cộng đồng), 覆盖千家万户 (phủ khắp muôn nhà)."
      },
      {
        "id": "a-xh-4-6",
        "type": "pinyin_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của cụm từ \"可持续发展\" (phát triển bền vững):",
        "options": [
          "kě chíxù fāzhǎn",
          "kě chǐxù fāzhǎn",
          "kě shíxù fāzhǎn",
          "kè chíxù fāzhàn"
        ],
        "correctAnswer": "kě chíxù fāzhǎn",
        "explanation": "持续 đọc là chíxù (chí thanh 2, xù thanh 4)."
      },
      {
        "id": "a-xh-4-7",
        "type": "fill_in_blank",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_ngữ_pháp",
          "liên_từ"
        ],
        "prompt": "Hoàn thành cấu trúc HSK 5 \"不但不……反而……\": \"垃圾分类实施以来，居民不但没有觉得麻烦，______积极参与其中。\"",
        "options": [
          "反而",
          "因而",
          "甚至",
          "况且"
        ],
        "correctAnswer": "反而",
        "explanation": "\"不但不……反而……\" biểu thị kết quả trái ngược với dự đoán ban đầu (không những không thấy phiền mà trái lại còn tích cực tham gia)."
      },
      {
        "id": "a-xh-4-8",
        "type": "listen_word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk5_khung_mới",
          "xếp_câu"
        ],
        "chineseText": "环保意识已经深入人心。",
        "pinyin": "Huánbǎo yìshí yǐjīng shēnrù rénxīn.",
        "prompt": "Nghe và sắp xếp lại câu chuẩn HSK 5:",
        "tiles": [
          "已经",
          "深入人心",
          "环保意识",
          "。"
        ],
        "correctAnswer": [
          "环保意识",
          "已经",
          "深入人心",
          "。"
        ],
        "explanation": "环保意识 (ý thức bảo vệ môi trường), 深入人心 (ăn sâu vào lòng người)."
      },
      {
        "id": "a-xh-4-9",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk6_đọc_hiểu",
          "đời_sống"
        ],
        "prompt": "Đọc đoạn văn HSK 6: \"如今，数字化技术已融入人们的衣食住行。无论是出门乘车还是在线就医，一部手机就能轻松解决。可见，科技确实极大提升了生活便利度。\" — Từ \"可见\" dùng để làm gì?",
        "options": [
          "Nêu giả thiết chưa xảy ra",
          "Rút ra kết luận dựa trên các dẫn chứng vừa nêu",
          "Phủ định toàn bộ ý kiến trước đó",
          "Đặt câu hỏi tu từ"
        ],
        "correctAnswer": "Rút ra kết luận dựa trên các dẫn chứng vừa nêu",
        "explanation": "可见 (kějiàn - ngữ pháp HSK 5) = có thể thấy rằng / qua đó đủ thấy, dùng để kết luận từ thực tế vừa trình bày."
      },
      {
        "id": "a-xh-4-10",
        "type": "word_order",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-xa-hoi",
        "tags": [
          "hsk6_ngữ_pháp",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu sử dụng cấu trúc HSK 6 \"凡是……都……\": \"Phàm là biện pháp có lợi cho bảo vệ sinh thái, chúng ta đều nên ủng hộ.\"",
        "tiles": [
          "我们",
          "凡是",
          "都应当支持",
          "有利生态保护的措施，",
          "。"
        ],
        "correctAnswer": [
          "凡是",
          "有利生态保护的措施，",
          "我们",
          "都应当支持",
          "。"
        ],
        "explanation": "\"凡是……都……\" = Hễ là / Phàm là... thì đều...",
        "pinyin": "Fánshì yǒulì shēngtài bǎohù de cuòshī, wǒmen dōu yīngdāng zhīchí."
      }
    ]
  },

  // ==================== TOPIC: KINH TẾ & THƯƠNG MẠI ====================
  {
    id: "adv-kinh-te-1",
    topicId: "adv-kinh-te",
    levelId: "advanced",
    title: "Đàm phán thương mại & Hợp đồng quốc tế",
    description: "Thương mại quốc tế: 谈判, 协议, 索赔, 违约责任, 关税, 离岸价.",
    questions: [
      {
        id: "a-kt-1-1",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["đàm_phán"],
        prompt: "Sắp xếp câu: 'Hai bên đã đạt được thỏa thuận trên cơ sở bình đẳng và cùng có lợi.'",
        tiles: ["双方","在","平等互利","的基础上","达成了","一致协议","。"],
        distractors: ["均等","基准","达到了"],
        correctAnswer: ["双方","在","平等互利","的基础上","达成了","一致协议","。"],
        explanation: "在……的基础上 (trên cơ sở...), 达成协议 (đạt được thỏa thuận).",
        pinyin: "Shuāngfāng zài hùlì gòngyíng de jīchǔ shàng dáchéng le xiéyì.",
      },
      {
        id: "a-kt-1-2",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["hợp_đồng"],
        prompt: "未能按照合同约定履行义务的商业行为称为：",
        options: ["违约", "履约", "续约", "解约"],
        correctAnswer: "违约",
        explanation: "违约 = bội ước / vi phạm hợp đồng, 违约金 = tiền phạt vi phạm hợp đồng.",
      },
      {
        id: "a-kt-1-3",
        type: "fill_in_blank",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["điều_khoản"],
        prompt: "选词填空：'如遇不可抗力，本合同可___中止或延期履行。'",
        options: ["盲目", "协商", "强制", "私自"],
        correctAnswer: "协商",
        explanation: "不可抗力 (bất khả kháng), 协商中止 (thương lượng tạm hoãn).",
      },
      {
        id: "a-kt-1-4",
        type: "matching",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["thuật_ngữ_thương_mại"],
        prompt: "Ghép các điều khoản hợp đồng quốc tế với định nghĩa chuẩn:",
        pairs: [ { "id": "ht1", "left": "不可抗力 (bùkěkànglì)", "right": "地震、自然灾害等不能预见避免的客观情况" }, { "id": "ht2", "left": "违约责任 (wéiyuē zérèn)", "right": "不按合同履约一方须向守约方支付赔偿" }, { "id": "ht3", "left": "争议解决 (zhēngyì jiějué)", "right": "双方发生分歧时选择仲裁机构或诉讼方式" }, { "id": "ht4", "left": "商业保密 (shāngyè bǎomì)", "right": "双方对商务条款及技术机密负有保密义务" } ],
        correctAnswer: {"ht1":"地震、自然灾害等不能预见避免的客观情况","ht2":"不按合同履约一方须向守约方支付赔偿","ht3":"双方发生分歧时选择仲裁机构或诉讼方式","ht4":"双方对商务条款及技术机密负有保密义务"},
        explanation: "Các điều khoản pháp lý thương mại cơ bản trong HSK 5-6.",
      },
      {
        id: "a-kt-1-5",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["luyện_nghe"],
        prompt: "听录音，商务谈判中的优惠条件是：",
        chineseText: "如果您方能够增加订购数量，我们可以在价格上给予百分之五的优惠。",
        pinyin: "Rúguǒ nín fāng nénggòu zēngjiā dìnggòu shùliàng, wǒmen kěyǐ zài jiàgé shàng jǐyǔ bǎi fēn zhī wǔ de yōuhuì.",
        options: ["本公司只接受现金全款结算交易", "当前报价已经固定无法再做任何让利", "增加订购数量可以在价格上给予百分之五优惠", "订购数量过少因此价格需要上调百分之五"],
        correctAnswer: "增加订购数量可以在价格上给予百分之五优惠",
        explanation: "增加订购数量 (tăng lượng đặt hàng), 百分之五的优惠 (ưu đãi 5%).",
      },
      {
        id: "a-kt-1-6",
        type: "pinyin_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của từ '供给' (cung ứng hàng hóa/nguồn cung thị trường) là:",
        options: ["gònggěi", "gōnggěi", "gòngjǐ", "gōngjǐ"],
        correctAnswer: "gōngjǐ",
        explanation: "Chữ 供 là từ đa âm: 供给 (gōngjǐ - cung cấp/cung ứng), 供不应求 (gōng bù yìng qiú). Khác với 供品 (gòngpǐn - đồ cúng tế).",
      },
      {
        id: "a-kt-1-7",
        type: "short_translate",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Chúc cho sự hợp tác giữa hai công ty chúng ta diễn ra vui vẻ và thành công!'",
        correctAnswer: ["祝我们两家公司合作愉快！","祝我们两家公司合作愉快","祝两家公司合作愉快！","祝两家公司合作愉快","祝我们双方合作愉快！","祝我们双方合作愉快"],
        explanation: "合作愉快 (hợp tác vui vẻ), 两家公司 (hai công ty).",
      },
      {
        id: "a-kt-1-8",
        type: "listen_word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["luyện_nghe"],
        chineseText: "商场如战场，诚信为本。",
        pinyin: "Shāngchǎng rú zhànchǎng, chéngxìn wéi běn.",
        prompt: "Nghe và sắp xếp phương châm kinh doanh trung thực giữ chữ tín:",
        tiles: ["人无信不立","，","业无信不兴","。"],
        distractors: ["商无信","兴旺","立业"],
        correctAnswer: ["人无信不立","，","业无信不兴","。"],
        explanation: "Danh ngôn thương mại: Người không có chữ tín không thể đứng vững, sự nghiệp không có chữ tín không thể phồn thịnh.",
      },
      {
        id: "a-kt-1-9",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["kinh_doanh"],
        prompt: "商务合作中的倡导理念 '互利共赢' 是指：",
        options: ["双方紧密合作，共同享有利益实现双赢", "低价倾销积压的商品存货", "其中一方独占全部的商业利润", "进行恶意的非良性市场竞争"],
        correctAnswer: "双方紧密合作，共同享有利益实现双赢",
        explanation: "互利 (lợi cho nhau) + 共赢 (cùng chiến thắng).",
      },
      {
        id: "a-kt-1-10",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Bản hợp đồng này chính thức có hiệu lực pháp lý kể từ ngày đại diện hai bên ký kết.'",
        tiles: ["本合同","自","签字之日起","正式","具有","法律效力","。"],
        distractors: ["由","效益","生效于"],
        correctAnswer: ["本合同","自","签字之日起","正式","具有","法律效力","。"],
        explanation: "自……之日起 (kể từ ngày...), 具有法律效力 (có hiệu lực pháp lý).",
        pinyin: "Běn hétong zì qiānzì zhī rì qǐ zhèngshì shēngxiào.",
      },
    ],
  },
  {
    id: "adv-kinh-te-2",
    topicId: "adv-kinh-te",
    levelId: "advanced",
    title: "Thị trường vốn, Đầu tư & Quản trị rủi ro",
    description: "Tài chính ngân hàng: 股票, 基金, 宏观调控, 通货膨胀, 风险防范.",
    questions: [
      {
        id: "a-kt-2-1",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["đầu_tư"],
        prompt: "Sắp xếp câu: 'Đầu tư tài chính luôn đi kèm với rủi ro thị trường nhất định.'",
        tiles: ["金融投资","往往","伴随着","一定的","市场","波动与","风险","。"],
        distractors: ["随从","冒着","不定"],
        correctAnswer: ["金融投资","往往","伴随着","一定的","市场","波动与","风险","。"],
        explanation: "伴随着 (kèm theo đó là), 市场波动与风险 (biến động và rủi ro thị trường).",
        pinyin: "Jīnróng tóuzī wǎngwǎng bànsuí zhe yídìng de shìchǎng fēngxiǎn.",
      },
      {
        id: "a-kt-2-2",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["kinh_tế_học"],
        prompt: "市场上货币供应过多导致物价全面持续上涨的现象是：",
        options: ["资产泡沫", "通货膨胀", "经济衰退", "通货紧缩"],
        correctAnswer: "通货膨胀",
        explanation: "通货膨胀 = Lạm phát tiền tệ.",
      },
      {
        id: "a-kt-2-3",
        type: "fill_in_blank",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["quản_trị"],
        prompt: "选词填空：'不要把所有的鸡蛋放在同一个___里。'",
        options: ["箱子", "包", "篮子", "碗"],
        correctAnswer: "篮子",
        explanation: "Nguyên lý đa dạng hóa danh mục đầu tư nổi tiếng.",
      },
      {
        id: "a-kt-2-4",
        type: "matching",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["tài_chính"],
        prompt: "Ghép thuật ngữ tài chính ngân hàng với nghĩa tương ứng:",
        pairs: [ { "id": "tz1", "left": "资产配置 (zīchǎn pèizhì)", "right": "在股票、债券、现金间分散投资比例" }, { "id": "tz2", "left": "止损策略 (zhǐsǔn cèlüè)", "right": "亏损达到一定限度时及时平仓出局" }, { "id": "tz3", "left": "流动性 (liúdòngxìng)", "right": "资产在不发生损失情况下迅速变现的能力" }, { "id": "tz4", "left": "避险资产 (bìxiǎn zīchǎn)", "right": "黄金等市场下挫时保值抗通胀的品种" } ],
        correctAnswer: {"tz1":"在股票、债券、现金间分散投资比例","tz2":"亏损达到一定限度时及时平仓出局","tz3":"资产在不发生损失情况下迅速变现的能力","tz4":"黄金等市场下挫时保值抗通胀的品种"},
        explanation: "Thuật ngữ cốt lõi trong phân tích thị trường chứng khoán tài chính HSK 6.",
      },
      {
        id: "a-kt-2-5",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["luyện_nghe"],
        prompt: "听财经新闻，中央银行发布的重要举措是：",
        chineseText: "中央银行宣布将存贷款基准利率下调二十五个基点。",
        pinyin: "Zhōngyāng yínháng xuānbù jiāng cún-dàikuǎn jīzhǔn lìlǜ xiàtiáo èrshíwǔ ge jīdiǎn.",
        options: ["本国法定货币汇率出现持续单边上涨", "商业银行全面上调个人储蓄存款利率", "国内股票交易市场指数出现大幅下挫", "央行宣布下调存贷款基准利率二十五个基点"],
        correctAnswer: "央行宣布下调存贷款基准利率二十五个基点",
        explanation: "基准利率 (lãi suất cơ sở), 下调 (điều chỉnh giảm), 基点 (điểm cơ bản - basis points).",
      },
      {
        id: "a-kt-2-6",
        type: "pinyin_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của thành ngữ '量入为出' (cân đối thu chi, chi tiêu dựa trên thu nhập) là:",
        options: ["liàng rù wéi chū", "liàng rù wèi chū", "liáng rù wèi chū", "liáng rù wéi chū"],
        correctAnswer: "liàng rù wéi chū",
        explanation: "量 (liàng, thanh 4 - đo lường mức thu nhập mà chi), 为 (wéi, thanh 2 - làm thành quy tắc).",
      },
      {
        id: "a-kt-2-7",
        type: "short_translate",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung: 'Đầu tư cần phải duy trì sự tỉnh táo và lý trí.'",
        correctAnswer: ["投资需要保持清醒与理智","投资需要保持清醒与理智。","投资必须保持理智与清醒","投资必须保持理智与清醒。"],
        explanation: "保持清醒与理智 (giữ tỉnh táo và lý trí).",
      },
      {
        id: "a-kt-2-8",
        type: "listen_word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["luyện_nghe"],
        chineseText: "控制风险是长期盈利的基石。",
        pinyin: "Kòngzhì fēngxiǎn shì chángqī yínglì de jīshí.",
        prompt: "Nghe và sắp xếp quy tắc vàng trong đầu tư tài chính:",
        tiles: ["控制风险","是","长期盈利的","首要","基石","。"],
        distractors: ["基准","亏损","短期"],
        correctAnswer: ["控制风险","是","长期盈利的","首要","基石","。"],
        explanation: "控制风险 (kiểm soát rủi ro), 首要基石 (nền móng hàng đầu).",
      },
      {
        id: "a-kt-2-9",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["thành_ngữ"],
        prompt: "成语 '防患未然' 的含义是：",
        options: ["事到临头迫在眉睫才匆忙应对", "在灾祸事故尚未发生前做好防范准备", "任凭命运摆布不作任何规划", "得过且过不做长远打算"],
        correctAnswer: "在灾祸事故尚未发生前做好防范准备",
        explanation: "防 (phòng bị) + 患 (mối họa) + 未然 (chưa xảy ra).",
      },
      {
        id: "a-kt-2-10",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Doanh nghiệp phải thiết lập cơ chế kiểm soát rủi ro toàn diện và hữu hiệu.'",
        tiles: ["企业","必须","建立健全","全面有效的","风险","防范机制","。"],
        distractors: ["建设","冒险","有机"],
        correctAnswer: ["企业","必须","建立健全","全面有效的","风险","防范机制","。"],
        explanation: "建立健全 (thiết lập và hoàn thiện), 防范机制 (cơ chế phòng ngừa).",
        pinyin: "Qǐyè bìxū jiànlì wánshàn de fēngxiǎn fángkòng jīzhì.",
      },
    ],
  },
  {
    "id": "adv-kinh-te-3",
    "topicId": "adv-kinh-te",
    "levelId": "advanced",
    "title": "HSK 5–6 khung mới: Chiến lược, Hợp đồng & Quản trị",
    "description": "Luyện tập chuyên sâu từ vựng & ngữ pháp HSK 5–6 khung mới: 毕竟, 总之, 要么……要么……, 一再/再三, 干脆.",
    "questions": [
      {
        "id": "a-kt-3-1",
        "type": "listen_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe đoạn trao đổi thương mại và chọn ý đúng:",
        "chineseText": "我们一再强调产品质量，因为这是企业长期发展的根本。",
        "pinyin": "Wǒmen yízài qiángdiào chǎnpǐn zhìliàng, yīnwèi zhè shì qǐyè chángqī fāzhǎn de gēnběn.",
        "options": [
          "Doanh nghiệp chỉ quan tâm giá rẻ",
          "Họ nhiều lần nhấn mạnh chất lượng sản phẩm là nền tảng phát triển lâu dài",
          "Chất lượng sản phẩm không quan trọng",
          "Doanh nghiệp muốn ngừng sản xuất"
        ],
        "correctAnswer": "Họ nhiều lần nhấn mạnh chất lượng sản phẩm là nền tảng phát triển lâu dài",
        "explanation": "一再 (yízài - phó từ HSK 6) = hết lần này đến lần khác, nhiều lần."
      },
      {
        "id": "a-kt-3-2",
        "type": "fill_in_blank",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_ngữ_pháp"
        ],
        "prompt": "Chọn phó từ HSK 5 phù hợp: \"他刚入职不久，经验还不够丰富，但______非常努力，值得培养。\"",
        "options": [
          "毕竟",
          "居然",
          "难道",
          "简直"
        ],
        "correctAnswer": "毕竟",
        "explanation": "毕竟 (bìjìng) = suy cho cùng, rốt cuộc thì (nhấn mạnh lý do khách quan không thể phủ nhận)."
      },
      {
        "id": "a-kt-3-3",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk6_ngữ_pháp"
        ],
        "prompt": "Trong câu \"在商业决策中，要么迅速抓住机遇，要么被竞争对手超越。\", cấu trúc \"要么……要么……\" biểu thị:",
        "options": [
          "Hai hành động xảy ra song song cùng lúc",
          "Quan hệ lựa chọn: hoặc là A, hoặc là B",
          "Quan hệ nguyên nhân – kết quả",
          "Quan hệ điều kiện duy nhất"
        ],
        "correctAnswer": "Quan hệ lựa chọn: hoặc là A, hoặc là B",
        "explanation": "\"要么……要么……\" (ngữ pháp HSK 6) = hoặc là... hoặc là..."
      },
      {
        "id": "a-kt-3-4",
        "type": "matching",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_6_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng quản trị & đàm phán HSK 5–6:",
        "pairs": [
          {
            "id": "p1",
            "left": "经验",
            "right": "Kinh nghiệm"
          },
          {
            "id": "p2",
            "left": "一再",
            "right": "Nhiều lần / Hết lần này đến lần khác"
          },
          {
            "id": "p3",
            "left": "干脆",
            "right": "Dứt khoát / Thẳng thắn luôn"
          },
          {
            "id": "p4",
            "left": "总之",
            "right": "Tóm lại"
          }
        ],
        "correctAnswer": {
          "p1": "Kinh nghiệm",
          "p2": "Nhiều lần / Hết lần này đến lần khác",
          "p3": "Dứt khoát / Thẳng thắn luôn",
          "p4": "Tóm lại"
        },
        "explanation": "经验, 总之 (HSK 5); 一再, 干脆 (HSK 6)."
      },
      {
        "id": "a-kt-3-5",
        "type": "listen_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk6_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe cuộc thảo luận và chọn giải pháp được đưa ra:",
        "chineseText": "既然旧方案的成本太高，我们干脆重新设计一套方案吧。",
        "pinyin": "Jìrán jiù fāng’àn de chéngběn tài gāo, wǒmen gāncuì chóngxīn shèjì yí tào fāng’àn ba.",
        "options": [
          "Tiếp tục dùng phương án cũ",
          "Dứt khoát thiết kế lại một phương án mới",
          "Hủy bỏ hoàn toàn dự án",
          "Tăng thêm chi phí cho phương án cũ"
        ],
        "correctAnswer": "Dứt khoát thiết kế lại một phương án mới",
        "explanation": "干脆 (gāncuì) = dứt khoát làm luôn, khỏi do dự."
      },
      {
        "id": "a-kt-3-6",
        "type": "pinyin_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"效率\" (hiệu suất):",
        "options": [
          "xiàolǜ",
          "xiǎolǜ",
          "xiàolù",
          "jiàolǜ"
        ],
        "correctAnswer": "xiàolǜ",
        "explanation": "效 (xiào, thanh 4) + 率 (lǜ, vận mẫu ü, thanh 4)."
      },
      {
        "id": "a-kt-3-7",
        "type": "short_translate",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_khung_mới",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Tóm lại, nâng cao hiệu suất làm việc rất quan trọng.\"",
        "correctAnswer": [
          "总之，提高工作效率很重要",
          "总之，提高工作效率很重要。",
          "总之，提高工作效率非常重要",
          "总之，提高工作效率非常重要。"
        ],
        "explanation": "总之 (tóm lại), 提高工作效率 (nâng cao hiệu suất công việc)."
      },
      {
        "id": "a-kt-3-8",
        "type": "listen_word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_khung_mới",
          "xếp_câu"
        ],
        "chineseText": "双方终于达成了合作协议。",
        "pinyin": "Shuāngfāng zhōngyú dáchéng le hézuò xiéyì.",
        "prompt": "Nghe và sắp xếp lại câu:",
        "tiles": [
          "达成了",
          "双方",
          "合作协议",
          "终于",
          "。"
        ],
        "correctAnswer": [
          "双方",
          "终于",
          "达成了",
          "合作协议",
          "。"
        ],
        "explanation": "达成合作协议 = đạt được thỏa thuận hợp tác."
      },
      {
        "id": "a-kt-3-9",
        "type": "multiple_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_ngữ_pháp"
        ],
        "prompt": "Chọn liên từ thích hợp: \"______市场需求发生了变化，公司及时调整了营销策略。\"",
        "options": [
          "因此",
          "由于",
          "否则",
          "哪怕"
        ],
        "correctAnswer": "由于",
        "explanation": "由于 (yóuyú) đứng ở vế đầu để nêu nguyên nhân (\"Do / Bởi vì nhu cầu thị trường thay đổi...\")."
      },
      {
        "id": "a-kt-3-10",
        "type": "word_order",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk6_ngữ_pháp",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu: \"Ông chủ đã nhiều lần cân nhắc kỹ lưỡng đề nghị này.\"",
        "tiles": [
          "考虑了",
          "老板",
          "这个建议",
          "再三",
          "。"
        ],
        "correctAnswer": [
          "老板",
          "再三",
          "考虑了",
          "这个建议",
          "。"
        ],
        "explanation": "再三 (zàisān - HSK 6) = hết lần này đến lần khác, cân nhắc kỹ đi kỹ lại.",
        "pinyin": "Lǎobǎn zàisān kǎolǜ le zhè gè jiànyì."
      }
    ]
  },
  {
    "id": "adv-kinh-te-4",
    "topicId": "adv-kinh-te",
    "levelId": "advanced",
    "title": "Tổng hợp HSK 5–6 khung mới: Kinh tế, Doanh nghiệp & Đổi mới",
    "description": "Bộ câu hỏi chuẩn HSK 5–6 khung mới kết hợp chủ đề tăng trưởng kinh tế châu Á (H41001), hợp đồng, hiệu suất và cạnh tranh.",
    "questions": [
      {
        "id": "a-kt-4-1",
        "type": "listen_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_khung_mới",
          "luyện_nghe",
          "kinh_tế"
        ],
        "prompt": "Nghe đoạn tin kinh tế và chọn đáp án đúng:",
        "chineseText": "近年来，亚洲经济的增长速度正在逐渐提高，区域合作也更加紧密。",
        "pinyin": "Jìnniánlái, Yàzhōu jīngjì de zēngzhǎng sùdù zhèngzài zhújiàn tígāo, qūyù hézuò yě gèngjiā jǐnmì.",
        "options": [
          "Kinh tế châu Á đang suy thoái nghiêm trọng",
          "Tốc độ tăng trưởng kinh tế châu Á đang dần nâng cao, hợp tác khu vực chặt chẽ hơn",
          "Hợp tác khu vực đang giảm sút",
          "Châu Á không có thay đổi nào về kinh tế"
        ],
        "correctAnswer": "Tốc độ tăng trưởng kinh tế châu Á đang dần nâng cao, hợp tác khu vực chặt chẽ hơn",
        "explanation": "经济增长速度逐渐提高 (tốc độ tăng trưởng kinh tế dần tăng cao), 区域合作更加紧密 (hợp tác khu vực ngày càng chặt chẽ)."
      },
      {
        "id": "a-kt-4-2",
        "type": "fill_in_blank",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_ngữ_pháp",
          "liên_từ"
        ],
        "prompt": "Chọn liên từ HSK 5 thích hợp: \"______签订了正式合同，双方就必须严格履行各自的义务。\"",
        "options": [
          "一旦",
          "难道",
          "究竟",
          "哪怕"
        ],
        "correctAnswer": "一旦",
        "explanation": "\"一旦……就……\" (một khi đã... thì...) dùng cho điều kiện có tính bước ngoặt hoặc cam kết."
      },
      {
        "id": "a-kt-4-3",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk6_ngữ_pháp",
          "mục_đích"
        ],
        "prompt": "Trong câu \"企业不断改进生产技术，以便提高效率并降低成本。\", liên từ \"以便\" biểu thị ý nghĩa gì?",
        "options": [
          "Nhượng bộ (\"cho dù\")",
          "Mục đích (\"để / nhằm thuận tiện cho việc...\")",
          "Nguyên nhân (\"bởi vì\")",
          "Chuyển ngoặt (\"nhưng mà\")"
        ],
        "correctAnswer": "Mục đích (\"để / nhằm thuận tiện cho việc...\")",
        "explanation": "\"……以便……\" là cấu trúc mục đích trong Đề cương HSK 6: làm việc A để thuận tiện đạt được kết quả B."
      },
      {
        "id": "a-kt-4-4",
        "type": "matching",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_6_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối thuật ngữ kinh tế – thương mại HSK 5–6 với nghĩa tiếng Việt:",
        "pairs": [
          {
            "id": "p1",
            "left": "效率",
            "right": "Hiệu suất"
          },
          {
            "id": "p2",
            "left": "竞争",
            "right": "Cạnh tranh"
          },
          {
            "id": "p3",
            "left": "合同",
            "right": "Hợp đồng"
          },
          {
            "id": "p4",
            "left": "一帆风顺",
            "right": "Thuận buồm xuôi gió"
          }
        ],
        "correctAnswer": {
          "p1": "Hiệu suất",
          "p2": "Cạnh tranh",
          "p3": "Hợp đồng",
          "p4": "Thuận buồm xuôi gió"
        },
        "explanation": "效率 (xiàolǜ), 竞争 (jìngzhēng), 合同 (hétong), 一帆风顺 (yìfānfēngshùn - thành ngữ HSK 6)."
      },
      {
        "id": "a-kt-4-5",
        "type": "listen_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk6_khung_mới",
          "luyện_nghe",
          "đổi_mới"
        ],
        "prompt": "Nghe nhận định về cạnh tranh doanh nghiệp và chọn kết luận đúng:",
        "chineseText": "在激烈的市场竞争中，企业如果只是一味模仿而缺乏创新，最终必然会被淘汰。",
        "pinyin": "Zài jīliè de shìchǎng jìngzhēng zhōng, qǐyè rúguǒ zhǐshì yíwèi mófǎng ér quēfá chuàngxīn, zuìzhōng bìrán huì bèi táotài.",
        "options": [
          "Doanh nghiệp chỉ cần bắt chước đối thủ là đủ",
          "Trong cạnh tranh khốc liệt, thiếu đổi mới sáng tạo sẽ tất yếu bị đào thải",
          "Đổi mới sáng tạo không giúp ích cho doanh nghiệp",
          "Thị trường hiện nay không có sự cạnh tranh"
        ],
        "correctAnswer": "Trong cạnh tranh khốc liệt, thiếu đổi mới sáng tạo sẽ tất yếu bị đào thải",
        "explanation": "一味模仿 (chỉ biết bắt chước một chiều), 缺乏创新 (thiếu sáng tạo), 被淘汰 (bị đào thải)."
      },
      {
        "id": "a-kt-4-6",
        "type": "pinyin_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"竞争\" (cạnh tranh):",
        "options": [
          "jìngzhēng",
          "jǐngzhēng",
          "jìngzhèng",
          "qìngzhēng"
        ],
        "correctAnswer": "jìngzhēng",
        "explanation": "竞 đọc là jìng (thanh 4), 争 đọc là zhēng (thanh 1)."
      },
      {
        "id": "a-kt-4-7",
        "type": "fill_in_blank",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_ngữ_pháp"
        ],
        "prompt": "Hoàn thành cấu trúc HSK 5 \"由……组成\": \"这个跨国项目团队______来自五个国家的专家______。\"",
        "options": [
          "由……组成",
          "从……来看",
          "为……着想",
          "对……负责"
        ],
        "correctAnswer": "由……组成",
        "explanation": "\"由 + thành phần + 组成\" biểu thị cấu thành, tổ hợp từ những bộ phận/thành viên nào."
      },
      {
        "id": "a-kt-4-8",
        "type": "listen_word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "h41001",
          "hsk5_khung_mới",
          "xếp_câu"
        ],
        "chineseText": "亚洲经济的增长速度正在逐渐提高。",
        "pinyin": "Yàzhōu jīngjì de zēngzhǎng sùdù zhèngzài zhújiàn tígāo.",
        "prompt": "Nghe (Câu 87 · H41001) và sắp xếp lại câu:",
        "tiles": [
          "增长速度",
          "亚洲经济的",
          "逐渐提高",
          "正在",
          "。"
        ],
        "correctAnswer": [
          "亚洲经济的",
          "增长速度",
          "正在",
          "逐渐提高",
          "。"
        ],
        "explanation": "经济增长速度 (tốc độ tăng trưởng kinh tế), 逐渐提高 (dần nâng cao)."
      },
      {
        "id": "a-kt-4-9",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk6_đọc_hiểu",
          "thành_ngữ"
        ],
        "prompt": "Đọc đoạn văn: \"某公司在宣传中一方面声称产品采用最昂贵的进口原料，另一方面又承诺价格全网最低，这种说法显然______。\" — Điền thành ngữ HSK 6 phù hợp:",
        "options": [
          "自相矛盾",
          "一模一样",
          "众所周知",
          "一帆风顺"
        ],
        "correctAnswer": "自相矛盾",
        "explanation": "自相矛盾 (tự mâu thuẫn với chính mình): vừa nói nguyên liệu đắt nhất, vừa hứa giá rẻ nhất."
      },
      {
        "id": "a-kt-4-10",
        "type": "word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-kinh-te",
        "tags": [
          "hsk5_ngữ_pháp",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu sử dụng cấu trúc HSK 5 \"哪怕……也……\": \"Cho dù gặp khó khăn lớn đến đâu, người khởi nghiệp cũng không nên dễ dàng bỏ cuộc.\"",
        "tiles": [
          "也不应轻易放弃",
          "遇到再大的困难，",
          "哪怕",
          "创业者",
          "。"
        ],
        "correctAnswer": [
          "哪怕",
          "遇到再大的困难，",
          "创业者",
          "也不应轻易放弃",
          "。"
        ],
        "explanation": "\"哪怕……也……\" biểu thị giả thiết nhượng bộ (\"cho dù... cũng...\").",
        "pinyin": "Nǎpà yùdào zài dà de kùnnan, chuàngyèzhě yě bù yīng qīngyì fàngqì."
      }
    ]
  },

  // ==================== TOPIC: TRIẾT LÝ & THÀNH NGỮ ====================
  {
    id: "adv-van-hoa-1",
    topicId: "adv-van-hoa",
    levelId: "advanced",
    title: "Thành ngữ Ngụ ngôn & Bài học xử thế",
    description: "Thành ngữ ngụ ngôn kinh điển: 拔苗助长, 掩耳盗铃, 守株待兔, 亡羊补牢, 画蛇添足.",
    questions: [
      {
        id: "a-vh-1-1",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["thành_ngữ_ngụ_ngôn"],
        prompt: "Sắp xếp câu: 'Học tập phải tuần tự từng bước, tuyệt đối không được nóng vội đốt cháy giai đoạn.'",
        pairs: [
          { id: "idl1", left: "拔苗助长 (bámiáo zhùzhǎng)", right: "Kéo mạ giúp lớn (Nóng vội đốt cháy giai đoạn gây hại)" },
          { id: "idl2", left: "掩耳盗铃 (yǎn'ěr dàolíng)", right: "Bịt tai trộm chuông (Tự dối mình, lừa mình dối người)" },
          { id: "idl3", left: "守株待兔 (shǒuzhū dàitù)", right: "Ôm cây đợi thỏ (Trông chờ may mắn ngẫu nhiên, không chịu làm việc)" },
          { id: "idl4", left: "亡羊补牢 (wángyáng bǔláo)", right: "Mất bò mới lo làm chuồng (Khắc phục kịp thời thì chưa muộn)" },
        ],
        correctAnswer: ["学习","必须","循序渐进","，","切不可","拔苗助长","。"],
        explanation: "循序渐进 (làm việc theo trình tự bước đi), 切不可 (tuyệt đối không được), 拔苗助长 (kéo lúa cho mau lớn = dục tốc bất đạt).",
      },
      {
        id: "a-vh-1-2",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["thành_ngữ"],
        prompt: "成语 '画蛇添足' 所讽刺的不当行为是：",
        options: ["做了多余的事反而把原本的事情弄糟了", "缺乏野生动物保护意识", "在日常工作中消极怠工", "绘画造型不够写实逼真"],
        correctAnswer: "做了多余的事反而把原本的事情弄糟了",
        explanation: "Vẽ rắn mà vẽ thêm chân thì không còn là con rắn nữa -> vẽ chuyện thừa thãi hỏng việc.",
      },
      {
        id: "a-vh-1-3",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Tuy rằng lần này gặp thất bại, nhưng chỉ cần biết rút kinh nghiệm làm lại thì vẫn chưa muộn.'",
        tiles: ["亡羊补牢","，","犹未为晚","。"],
        distractors: ["亡国","守株待兔","晚上"],
        correctAnswer: ["亡羊补牢","，","犹未为晚","。"],
        explanation: "Thành ngữ: 亡羊补牢，未为迟也 (Mất bò mới lo làm chuồng vẫn chưa muộn - biết sửa sai kịp thời).",
        pinyin: "Xuéxí bìxū xúnxù-jiànjìn, qiè bù kě bámiáo-zhùzhǎng.",
      },
      {
        id: "a-vh-1-4",
        type: "fill_in_blank",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["thành_ngữ_ứng_dụng"],
        prompt: "Ghép các ngụ ngôn thành ngữ nổi tiếng với bài học triết lý nhân sinh:",
        options: ["亡羊补牢","守株待兔","掩耳盗铃","叶公好龙"],
        correctAnswer: {"ng1":"自欺欺人，企图用可笑谎言掩盖事实真相","ng2":"心存侥幸，妄想不劳而获坐享其成","ng3":"拘泥成法，不知道随客观环境变化而变通","ng4":"祸福相依，在顺境与逆境中都应保持平常心"},
        needsReview: true,
        explanation: "Nội hàm triết lý 4 đại ngụ ngôn kinh điển HSK 5-6.",
      },
      {
        id: "a-vh-1-5",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe"],
        prompt: "听寓言故事，其讽喻的哲理是：",
        chineseText: "自欺欺人的人最终只会害了自己。",
        pinyin: "Zìqīqīrén de rén zuìzhōng zhǐ huì hài le zìjǐ.",
        options: ["虚心听取别人的批评是美德", "善良的人终究会获得福报", "自欺欺人的人最终只会害了自己", "在人际交往中需提防欺诈"],
        correctAnswer: "自欺欺人的人最终只会害了自己",
        explanation: "自欺欺人 (tự lừa dối mình rồi lừa gạt người khác).",
      },
      {
        id: "a-vh-1-6",
        type: "pinyin_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của thành ngữ '挑拨离间' (chia rẽ, xúi giục kích động nội bộ) là:",
        options: ["tiǎobō lǐjiān", "tiāobō líjiān", "tiǎobō líjiàn", "tiǎobó líjiàn"],
        correctAnswer: "tiǎobō líjiàn",
        explanation: "挑: tiǎo (khiêu khích, thanh 3); 间: jiàn (kẽ hở/ly gián, thanh 4).",
      },
      {
        id: "a-vh-1-7",
        type: "short_translate",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung câu danh ngôn: 'Thất bại là mẹ của thành công.'",
        correctAnswer: ["失败乃成功之母","失败乃成功之母。","失败是成功之母","失败是成功之母。"],
        explanation: "乃 (thư diện ngữ = 是: chính là), 成功之母 (mẹ của thành công).",
      },
      {
        id: "a-vh-1-8",
        type: "listen_word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe"],
        chineseText: "千里之行，始于足下。",
        pinyin: "Qiān lǐ zhī xíng, shǐ yú zú xià.",
        prompt: "Nghe và sắp xếp câu châm ngôn Lão Tử về sự khởi đầu kiên trì:",
        tiles: ["千里之行","，","始于足下","。"],
        distractors: ["始于足心","万里之遥","行程"],
        correctAnswer: ["千里之行","，","始于足下","。"],
        explanation: "Hành trình ngàn dặm bắt đầu từ một bước chân dưới gót giày.",
      },
      {
        id: "a-vh-1-9",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["thành_ngữ"],
        prompt: "成语 '井底之蛙' 比喻的是哪一类人？",
        options: ["游泳潜水技能非常熟练的人", "热心于生态环境保护的人", "喜欢隐居在荒郊野外的人", "见识狭隘、目光短浅却盲目自大的人"],
        correctAnswer: "见识狭隘、目光短浅却盲目自大的人",
        explanation: "井底之蛙 = Ếch đáy giếng (chỉ thấy bầu trời to bằng miệng giếng).",
      },
      {
        id: "a-vh-1-10",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Chúng ta tuyệt đối không thể làm con ếch ngồi đáy giếng, mà phải dũng cảm vươn ra thế giới.'",
        tiles: ["我们","绝不能做","井底之蛙","，","要勇于","走向世界","。"],
        distractors: ["青蛙","井然","勇猛"],
        correctAnswer: ["我们","绝不能做","井底之蛙","，","要勇于","走向世界","。"],
        explanation: "井底之蛙 (ếch ngồi đáy giếng), 勇于走向世界 (dũng cảm bước ra thế giới).",
        pinyin: "Wǒmen jué bùnéng zuò jǐngdǐzhīwā, yào yǒngyú zǒuxiàng shìjiè.",
      },
    ],
  },
  {
    id: "adv-van-hoa-2",
    topicId: "adv-van-hoa",
    levelId: "advanced",
    title: "Tư tưởng Nho gia: Nhân, Nghĩa, Lễ, Trí, Tín",
    description: "Ngũ thường Nho học: 仁爱, 礼仪, 诚信, 孝道, 修身齐家.",
    questions: [
      {
        id: "a-vh-2-1",
        type: "word_order",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luận_ngữ"],
        prompt: "Sắp xếp lời dạy của Khổng Tử: 'Điều mình không muốn thì chớ làm cho người khác.'",
        tiles: ["己所不欲","，","勿施于人","。"],
        distractors: ["何施","不愿","施舍"],
        correctAnswer: ["己所不欲","，","勿施于人","。"],
        explanation: "己所不欲，勿施于人: Nguyên tắc đối nhân xử thế vàng trong Nho giáo.",
        pinyin: "Jǐ suǒ bú yù, wù shī yú rén.",
      },
      {
        id: "a-vh-2-2",
        type: "multiple_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["ngũ_thường"],
        prompt: "儒家学说中，孔子核心思想 '仁' 的基本内涵是：",
        options: ["仁者爱人（关爱尊重他人）", "崇尚严刑峻法治理国家", "不择手段夺取统治权力", "超脱世俗隐退避世山林"],
        correctAnswer: "仁者爱人（关爱尊重他人）",
        explanation: "Khổng Tử định nghĩa: 仁者爱人 (Người có lòng nhân thì biết yêu thương con người).",
      },
      {
        id: "a-vh-2-3",
        type: "fill_in_blank",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["châm_ngôn"],
        prompt: "《论语》填空：'人而无___，不知其可也。'",
        options: ["力", "信", "钱", "才"],
        correctAnswer: "信",
        explanation: "Chữ '信' (Thành tín, uy tín) là phẩm hạnh căn bản nhất để lập thân giữa đời.",
      },
      {
        id: "a-vh-2-4",
        type: "matching",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["tam_cương_ngũ_thường"],
        prompt: "Ghép 5 đức tính cốt lõi 'Ngũ Thường' của Nho gia với ý nghĩa:",
        pairs: [ { "id": "nc1", "left": "仁 (rén)", "right": "关爱他人，慈悲恻隐之心" }, { "id": "nc2", "left": "义 (yì)", "right": "行事合宜，坚守道义与担当" }, { "id": "nc3", "left": "礼 (lǐ)", "right": "遵守规矩秩序与礼节敬意" }, { "id": "nc4", "left": "信 (xìn)", "right": "诚实无欺，言出必践之准则" } ],
        correctAnswer: {"nc1":"关爱他人，慈悲恻隐之心","nc2":"行事合宜，坚守道义与担当","nc3":"遵守规矩秩序与礼节敬意","nc4":"诚实无欺，言出必践之准则"},
        explanation: "Học thuyết Nhân Nghĩa Lễ Trí Tín của Nho gia.",
      },
      {
        id: "a-vh-2-5",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe"],
        prompt: "听《大学》经典诵读，儒家传统的修身治世阶梯是：",
        chineseText: "修身、齐家、治国、平天下。",
        pinyin: "Xiūshēn, qíjiā, zhìguó, píng tiānxià.",
        options: ["尊师重道、友爱同窗同伴", "勤能补拙、坚持到底必将成功", "修身、齐家、治国、平天下", "勤奋读书、考取功名、升官发财"],
        correctAnswer: "修身、齐家、治国、平天下",
        explanation: "Trình tự lập công lập đức lý tưởng của văn nhân quân tử phương Đông.",
      },
      {
        id: "a-vh-2-6",
        type: "pinyin_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["phiên_âm"],
        prompt: "Pinyin chuẩn của thành ngữ '强词夺理' (đuối lý nhưng vẫn nói gượng ép ngang ngược) là:",
        options: ["qiáng cí duó lǐ", "qiàng cí duó lǐ", "qiǎng cí duò lǐ", "qiǎng cí duó lǐ"],
        correctAnswer: "qiǎng cí duó lǐ",
        explanation: "Chữ 强 ở đây có nghĩa là khiên cưỡng/ép buộc, đọc thanh 3: qiǎng. Phân biệt với 坚强 (jiānqiáng - kiên cường, thanh 2).",
      },
      {
        id: "a-vh-2-7",
        type: "short_translate",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["dịch_câu"],
        prompt: "Dịch sang tiếng Trung câu Luận Ngữ: 'Học mà không suy nghĩ thì mờ mịt, suy nghĩ mà không học thì nguy hại.'",
        correctAnswer: ["学而不思则罔，思而不学则殆","学而不思则罔，思而不学则殆。","学而不思则罔 思而不学则殆"],
        explanation: "罔 (wǎng - mờ mịt không thu được gì), 殆 (dài - nguy hại nghi hoặc).",
      },
      {
        id: "a-vh-2-8",
        type: "listen_word_order",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe"],
        chineseText: "三人行，必有我师焉。",
        pinyin: "Sān rén xíng, bì yǒu wǒ shī yān.",
        prompt: "Nghe và sắp xếp lời răn dạy khiêm tốn học hỏi trong Luận Ngữ:",
        tiles: ["三人行","，","必有我师焉","。"],
        distractors: ["必有其师","同行","老师"],
        correctAnswer: ["三人行","，","必有我师焉","。"],
        explanation: "三人行，必有我师焉: Trong ba người cùng đi, tất có người có thể làm thầy ta.",
      },
      {
        id: "a-vh-2-9",
        type: "multiple_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đối_nhân_xử_thế"],
        prompt: "《论语》中 '温良恭俭让' 概括的五种君子美德是：",
        options: ["温和、善良、恭敬、节俭、谦逊", "能言善辩、长于经商、精通武艺", "聪慧、富有、强健、幽默、奔放", "严苛、威严、果敢、刚断、冷峻"],
        correctAnswer: "温和、善良、恭敬、节俭、谦逊",
        explanation: "温 (ôn hòa) + 良 (lương thiện) + 恭 (cung kính) + 俭 (tiết kiệm) + 让 (nhường nhịn).",
      },
      {
        id: "a-vh-2-10",
        type: "word_order",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["xếp_câu"],
        prompt: "Sắp xếp: 'Trong trăm nết thiện của người đời, chữ Hiếu luôn đứng hàng đầu.'",
        tiles: ["百善","孝为先","。"],
        distractors: ["为重","孝道","千善"],
        correctAnswer: ["百善","孝为先","。"],
        explanation: "百善孝为先: Châm ngôn đạo hiếu truyền thống phương Đông.",
        pinyin: "Bǎi shàn xiào wéi xiān.",
      },
    ],
  },
  {
    "id": "adv-van-hoa-3",
    "topicId": "adv-van-hoa",
    "levelId": "advanced",
    "title": "HSK 5–6 khung mới: Tư duy, Ngôn ngữ & Di sản",
    "description": "Luyện tập chuyên sâu từ vựng & ngữ pháp HSK 5–6 khung mới: 彼此, 如此, 甚至, 为的是……, 不仅……而且…….",
    "questions": [
      {
        "id": "a-vh-3-1",
        "type": "listen_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe đoạn văn hóa chuẩn HSK 5 và chọn ý đúng:",
        "chineseText": "学习一门外语，不仅能掌握新的交流工具，还能帮助我们理解不同的文化。",
        "pinyin": "Xuéxí yì mén wàiyǔ, bùjǐn néng zhǎngwò xīn de jiāoliú gōngjù, hái néng bāngzhù wǒmen lǐjiě bùtóng de wénhuà.",
        "options": [
          "Học ngoại ngữ chỉ giúp thi lấy chứng chỉ",
          "Học ngoại ngữ vừa nắm được công cụ giao tiếp mới vừa giúp hiểu các nền văn hóa khác nhau",
          "Ngoại ngữ không liên quan đến văn hóa",
          "Chỉ cần học một ngôn ngữ là đủ"
        ],
        "correctAnswer": "Học ngoại ngữ vừa nắm được công cụ giao tiếp mới vừa giúp hiểu các nền văn hóa khác nhau",
        "explanation": "不仅……还…… (không những... mà còn...). 掌握交流工具 = nắm vững công cụ giao tiếp."
      },
      {
        "id": "a-vh-3-2",
        "type": "fill_in_blank",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_ngữ_pháp"
        ],
        "prompt": "Chọn đại từ chỉ thị HSK 5: \"我从未见过______壮丽的古代建筑，令人赞叹不已。\"",
        "options": [
          "如此",
          "彼此",
          "甚至",
          "究竟"
        ],
        "correctAnswer": "如此",
        "explanation": "如此 (rúcǐ) + Tính từ = ...như thế này, ...đến nhường này (trang trọng)."
      },
      {
        "id": "a-vh-3-3",
        "type": "multiple_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_ngữ_pháp"
        ],
        "prompt": "Trong câu \"博物馆免费向公众开放，为的是让更多人了解本地历史。\", cấu trúc \"为的是……\" diễn tả điều gì?",
        "options": [
          "Nguyên nhân khách quan",
          "Mục đích rõ ràng (\"mục đích là để...\")",
          "Sự tương phản",
          "Điều kiện giả định"
        ],
        "correctAnswer": "Mục đích rõ ràng (\"mục đích là để...\")",
        "explanation": "\"为的是……\" (ngữ pháp HSK 5) = mục đích là để..."
      },
      {
        "id": "a-vh-3-4",
        "type": "matching",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_6_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng văn hóa – học thuật HSK 5–6:",
        "pairs": [
          {
            "id": "p1",
            "left": "彼此",
            "right": "Lẫn nhau / Đôi bên"
          },
          {
            "id": "p2",
            "left": "如此",
            "right": "Như vậy / Đến thế"
          },
          {
            "id": "p3",
            "left": "甚至",
            "right": "Thậm chí"
          },
          {
            "id": "p4",
            "left": "遗产",
            "right": "Di sản"
          }
        ],
        "correctAnswer": {
          "p1": "Lẫn nhau / Đôi bên",
          "p2": "Như vậy / Đến thế",
          "p3": "Thậm chí",
          "p4": "Di sản"
        },
        "explanation": "彼此 (bǐcǐ), 如此 (rúcǐ), 甚至 (shènzhì), 遗产 (yíchǎn)."
      },
      {
        "id": "a-vh-3-5",
        "type": "listen_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk6_khung_mới",
          "luyện_nghe"
        ],
        "prompt": "Nghe câu nói về phong tục và chọn ý đúng:",
        "chineseText": "虽然时代在变化，但春节团聚的传统习俗依然代代相传。",
        "pinyin": "Suīrán shídài zài biànhuà, dàn Chūnjié tuánjù de chuántǒng xísú yīrán dàidài xiāngchuán.",
        "options": [
          "Tết Nguyên Đán không còn được tổ chức nữa",
          "Dù thời đại thay đổi, tập tục sum họp ngày Tết vẫn được truyền từ đời này sang đời khác",
          "Phong tục truyền thống đã bị lãng quên hoàn toàn",
          "Chỉ người trẻ mới giữ tập tục Tết"
        ],
        "correctAnswer": "Dù thời đại thay đổi, tập tục sum họp ngày Tết vẫn được truyền từ đời này sang đời khác",
        "explanation": "代代相传 = truyền từ thế hệ này sang thế hệ khác."
      },
      {
        "id": "a-vh-3-6",
        "type": "pinyin_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"彼此\" (lẫn nhau):",
        "options": [
          "bǐcǐ",
          "bícǐ",
          "pǐcǐ",
          "bǐchǐ"
        ],
        "correctAnswer": "bǐcǐ",
        "explanation": "彼 (bǐ, thanh 3) + 此 (cǐ, thanh 3; khi đọc liền biến điệu thanh 3 thứ nhất thành bícǐ, nhưng phiên âm chuẩn ghi bǐcǐ)."
      },
      {
        "id": "a-vh-3-7",
        "type": "short_translate",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_khung_mới",
          "dịch_câu"
        ],
        "prompt": "Dịch sang tiếng Trung: \"Chúng ta nên tôn trọng văn hóa truyền thống.\"",
        "correctAnswer": [
          "我们应该尊重传统文化",
          "我们应该尊重传统文化。",
          "我们应当尊重传统文化",
          "我们应当尊重传统文化。"
        ],
        "explanation": "尊重传统文化 = tôn trọng văn hóa truyền thống."
      },
      {
        "id": "a-vh-3-8",
        "type": "listen_word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_khung_mới",
          "xếp_câu"
        ],
        "chineseText": "保护文化遗产是每个人的责任。",
        "pinyin": "Bǎohù wénhuà yíchǎn shì měi gè rén de zérèn.",
        "prompt": "Nghe và sắp xếp lại câu:",
        "tiles": [
          "是",
          "保护文化遗产",
          "责任",
          "每个人的",
          "。"
        ],
        "correctAnswer": [
          "保护文化遗产",
          "是",
          "每个人的",
          "责任",
          "。"
        ],
        "explanation": "保护文化遗产 (bảo vệ di sản văn hóa) + 是每个人的责任 (là trách nhiệm của mỗi người)."
      },
      {
        "id": "a-vh-3-9",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk6_đọc_hiểu"
        ],
        "prompt": "Chọn câu có nghĩa gần nhất với: \"读万卷书，行万里路。\"",
        "options": [
          "Chỉ cần đọc sách trong phòng là đủ",
          "Cần kết hợp học kiến thức từ sách vở với trải nghiệm thực tế",
          "Đi du lịch thì không cần đọc sách",
          "Sách cổ rất khó mang theo khi đi xa"
        ],
        "correctAnswer": "Cần kết hợp học kiến thức từ sách vở với trải nghiệm thực tế",
        "explanation": "读万卷书 (đọc vạn cuốn sách - tri thức), 行万里路 (đi vạn dặm đường - trải nghiệm thực tế)."
      },
      {
        "id": "a-vh-3-10",
        "type": "word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_ngữ_pháp",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu với phó từ tăng tiến \"甚至\" (HSK 5): \"Anh ấy đọc rất nhiều sách lịch sử, thậm chí còn tự viết một cuốn.\"",
        "tiles": [
          "自己写了一本",
          "读了很多历史书，",
          "他",
          "甚至还",
          "。"
        ],
        "correctAnswer": [
          "他",
          "读了很多历史书，",
          "甚至还",
          "自己写了一本",
          "。"
        ],
        "explanation": "甚至 (thậm chí) nhấn mạnh mức độ tiến thêm một bước.",
        "pinyin": "Tā dú le hěn duō lìshǐ shū, shènzhì hái zìjǐ xiě le yì běn."
      }
    ]
  },
  {
    "id": "adv-van-hoa-4",
    "topicId": "adv-van-hoa",
    "levelId": "advanced",
    "title": "Tổng hợp HSK 5–6 khung mới: Văn hóa, Triết lý & Tác phẩm kinh điển",
    "description": "Bộ câu hỏi chuẩn HSK 5–6 khung mới (2025-11) về tác phẩm kinh điển, truyền thống văn hóa, dịch thuật và giao lưu văn minh.",
    "questions": [
      {
        "id": "a-vh-4-1",
        "type": "listen_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_khung_mới",
          "luyện_nghe",
          "kinh_điển"
        ],
        "prompt": "Nghe đoạn bình luận văn hóa và chọn ý đúng:",
        "chineseText": "那些流传千百年的经典著作，至今依然能给我们带来深刻的人生启示。",
        "pinyin": "Nàxiē liúchuán qiānbǎinián de jīngdiǎn zhùzuò, zhìjīn yīrán néng gěi wǒmen dàilái shēnkè de rénshēng qǐshì.",
        "options": [
          "Sách cổ không còn giá trị trong thời đại mới",
          "Những tác phẩm kinh điển lưu truyền ngàn năm đến nay vẫn mang lại gợi mở sâu sắc",
          "Chỉ có sách hiện đại mới đáng đọc",
          "Tác phẩm kinh điển rất khó lưu truyền"
        ],
        "correctAnswer": "Những tác phẩm kinh điển lưu truyền ngàn năm đến nay vẫn mang lại gợi mở sâu sắc",
        "explanation": "经典著作 (tác phẩm kinh điển), 至今依然 (đến nay vẫn), 人生启示 (bài học/gợi mở nhân sinh)."
      },
      {
        "id": "a-vh-4-2",
        "type": "fill_in_blank",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_ngữ_pháp"
        ],
        "prompt": "Hoàn thành cụm thời gian HSK 5 \"自……以来\": \"自古______，中国人民就十分重视礼仪与茶道文化。\"",
        "options": [
          "以来",
          "以后",
          "之前",
          "为止"
        ],
        "correctAnswer": "以来",
        "explanation": "自古以来 (từ xưa đến nay) là cấu trúc chuẩn trong Đề cương ngữ pháp HSK 5 \"（自）……以来\"."
      },
      {
        "id": "a-vh-4-3",
        "type": "multiple_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_ngữ_pháp"
        ],
        "prompt": "Trong câu \"从历史发展的角度来看，不同文明之间的交流推动了人类进步。\", cụm từ \"从……来看\" có nghĩa là:",
        "options": [
          "Nhìn từ góc độ / xét từ phương diện...",
          "Sau khi kết thúc...",
          "Trái ngược hoàn toàn với...",
          "Bất chấp hậu quả của..."
        ],
        "correctAnswer": "Nhìn từ góc độ / xét từ phương diện...",
        "explanation": "\"从……来看\" là cấu trúc đánh giá, phân tích vấn đề theo một góc độ cụ thể trong HSK 5."
      },
      {
        "id": "a-vh-4-4",
        "type": "matching",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_6_khung_mới",
          "từ_vựng"
        ],
        "prompt": "Nối từ vựng & thành ngữ văn hóa HSK 5–6 với nghĩa tiếng Việt:",
        "pairs": [
          {
            "id": "p1",
            "left": "经典",
            "right": "Kinh điển"
          },
          {
            "id": "p2",
            "left": "传统",
            "right": "Truyền thống"
          },
          {
            "id": "p3",
            "left": "一模一样",
            "right": "Giống hệt nhau"
          },
          {
            "id": "p4",
            "left": "成千上万",
            "right": "Hàng nghìn hàng vạn"
          }
        ],
        "correctAnswer": {
          "p1": "Kinh điển",
          "p2": "Truyền thống",
          "p3": "Giống hệt nhau",
          "p4": "Hàng nghìn hàng vạn"
        },
        "explanation": "经典 (jīngdiǎn), 传统 (chuántǒng), 一模一样 (yìmúyíyàng), 成千上万 (chéngqiānshàngwàn)."
      },
      {
        "id": "a-vh-4-5",
        "type": "listen_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk6_khung_mới",
          "luyện_nghe",
          "dịch_thuật"
        ],
        "prompt": "Nghe nhận xét về dịch thuật văn học và chọn đáp án đúng:",
        "chineseText": "优秀的文学翻译不仅要忠实于原文的意思，更要传达出原作的风格与神韵。",
        "pinyin": "Yōuxiù de wénxué fānyì bùjǐn yào zhōngshí yú yuánwén de yìsi, gèng yào chuándá chū yuánzuò de fēnggé yǔ shényùn.",
        "options": [
          "Dịch văn học chỉ cần dịch đúng từng chữ",
          "Bản dịch xuất sắc cần trung thành với nguyên tác và truyền tải được phong cách, thần thái",
          "Người dịch nên tự ý thay đổi nội dung tác phẩm",
          "Không thể dịch tác phẩm văn học sang ngôn ngữ khác"
        ],
        "correctAnswer": "Bản dịch xuất sắc cần trung thành với nguyên tác và truyền tải được phong cách, thần thái",
        "explanation": "忠实于原文 (trung thành với nguyên văn), 传达出风格与神韵 (truyền tải phong cách và thần thái)."
      },
      {
        "id": "a-vh-4-6",
        "type": "pinyin_choice",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_khung_mới",
          "phiên_âm"
        ],
        "prompt": "Chọn pinyin đúng của từ \"哲学\" (triết học):",
        "options": [
          "zhéxué",
          "zhēxué",
          "zhěxuè",
          "zhèxué"
        ],
        "correctAnswer": "zhéxué",
        "explanation": "哲 đọc là zhé (thanh 2), 学 đọc là xué (thanh 2)."
      },
      {
        "id": "a-vh-4-7",
        "type": "fill_in_blank",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk6_ngữ_pháp"
        ],
        "prompt": "Chọn phó từ HSK 6 biểu thị phải trải qua nhiều khó khăn mới đạt được: \"考古学者______才找到这本失传已久的古籍。\"",
        "options": [
          "好不容易",
          "干脆",
          "总算",
          "一再"
        ],
        "correctAnswer": "好不容易",
        "explanation": "\"好（不）容易\" nhấn mạnh sự việc rất khó khăn, vất vả mới làm được (\"khó khăn lắm mới...\")."
      },
      {
        "id": "a-vh-4-8",
        "type": "listen_word_order",
        "hskLevel": 5,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk5_khung_mới",
          "xếp_câu"
        ],
        "chineseText": "经典著作值得我们反复阅读。",
        "pinyin": "Jīngdiǎn zhùzuò zhídé wǒmen fǎnfù yuèdú.",
        "prompt": "Nghe và sắp xếp lại câu chuẩn HSK 5:",
        "tiles": [
          "值得",
          "经典著作",
          "反复阅读",
          "我们",
          "。"
        ],
        "correctAnswer": [
          "经典著作",
          "值得",
          "我们",
          "反复阅读",
          "。"
        ],
        "explanation": "值得 + người/hành động = đáng để làm gì đó; 反复阅读 = đọc đi đọc lại."
      },
      {
        "id": "a-vh-4-9",
        "type": "multiple_choice",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk6_đọc_hiểu",
          "văn_hóa"
        ],
        "prompt": "Đọc đoạn văn HSK 6: \"不同民族在长期历史中形成了各自独特的风俗。只有相互尊重、彼此理解，甚至欣赏对方的差异，世界文化才能更加丰富多彩。\" — Theo đoạn văn, điều gì giúp văn hóa thế giới phong phú hơn?",
        "options": [
          "Mọi dân tộc đều phải có phong tục giống hệt nhau",
          "Tôn trọng lẫn nhau, thấu hiểu và trân trọng sự khác biệt",
          "Xóa bỏ các phong tục truyền thống",
          "Chỉ học tập một nền văn hóa duy nhất"
        ],
        "correctAnswer": "Tôn trọng lẫn nhau, thấu hiểu và trân trọng sự khác biệt",
        "explanation": "相互尊重、彼此理解，甚至欣赏对方的差异 (tôn trọng lẫn nhau, thấu hiểu lẫn nhau, thậm chí trân trọng sự khác biệt của đối phương)."
      },
      {
        "id": "a-vh-4-10",
        "type": "word_order",
        "hskLevel": 6,
        "version": 1,
        "difficulty": 5,
        "topicId": "adv-van-hoa",
        "tags": [
          "hsk6_ngữ_pháp",
          "xếp_câu"
        ],
        "prompt": "Sắp xếp câu sử dụng cấu trúc HSK 6 \"虽……但/却……\": \"Tuy bối cảnh văn hóa khác nhau, nhưng khát vọng về cuộc sống tốt đẹp của con người lại giống nhau.\"",
        "tiles": [
          "但人们对美好生活的向往",
          "文化背景不同，",
          "虽说",
          "却是一样的",
          "。"
        ],
        "correctAnswer": [
          "虽说",
          "文化背景不同，",
          "但人们对美好生活的向往",
          "却是一样的",
          "。"
        ],
        "explanation": "\"虽（说）……但……却……\" biểu thị quan hệ chuyển ngoặt trang trọng trong văn viết HSK 6.",
        "pinyin": "Suīshuō wénhuà bèijǐng bùtóng, dàn rénmen duì měihǎo shēnghuó de xiàngwǎng què shì yíyàng de."
      }
    ]
  },
];

export const advancedLevelTestSampleExams: Exam[] = [
  {
    id: "adv-hsk5-new-sample",
    topicId: "adv-xa-hoi",
    levelId: "advanced",
    title: "Đề mẫu chuẩn HSK 5 (新版 HSK)",
    description: "15 câu chuẩn HSK 5 trích từ tài liệu 新版 HSK (1-6 级) 考试结构与样题示例.",
    questions: [
      {
        id: "a-hsk5new-1",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe", "hsk5_official"],
        chineseText: "男：国庆节我想去参观国家博物馆，要提前买门票吗？女：不用，那儿免费开放，但一定要先在线上预约。男：具体怎么弄？女：在手机上搜索“国家博物馆”小程序，点进去根据提示操作就行。问：女的提醒男的怎么做？",
        pinyin: "Guóqìngjié wǒ xiǎng qù cānguān Guójiā Bówùguǎn... dàn yídìng yào xiān zài xiànshàng yùyuē.",
        prompt: "Nghe hội thoại và chọn đáp án đúng:",
        options: ["现场排队购票", "自觉接受安检", "进行电话预订", "提前线上预约"],
        correctAnswer: "提前线上预约",
        explanation: "Người nữ nói Bảo tàng Quốc gia mở cửa miễn phí nhưng nhất định phải đặt lịch trực tuyến trước ('一定要先在线上预约').",
      },
      {
        id: "a-hsk5new-2",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe", "hsk5_official"],
        chineseText: "女：“留白”源于国画创作，是指为了使画面更有诗意，故意留下空白。男：你的意思是要留下更多想象的空间。女：没错，带给人想象的同时还要让人关注到照片的主题。问：关于“留白”，可以知道什么？",
        pinyin: "Liúbái yuányú guóhuà chuàngzuò... shì zhǐ wèile shǐ huàmiàn gèng yǒu shīyì, gùyì liúxià kòngbái.",
        prompt: "Nghe hội thoại về nghệ thuật nhiếp ảnh/hội họa và chọn đáp án đúng: ★ 关于“留白”，可以知道什么？",
        options: ["利于表达情感", "能让人发挥想象", "是一种写作方法", "意味着大范围删改"],
        correctAnswer: "能让人发挥想象",
        explanation: "Người nam tóm tắt '留下更多想象的空间' và người nữ khẳng định '没错，带给人想象的同时...'.",
      },
      {
        id: "a-hsk5new-3",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe", "hsk5_official"],
        chineseText: "女：比如这张落日的照片，要是你能把更多的画面留给天空和大海，那么照片会更有意境，主题也更突出。问：女的觉得那张落日的照片怎么样？",
        pinyin: "Yàoshi nǐ néng bǎ gèng duō de huàmiàn liúgěi tiānkōng hé dàhǎi, nàme zhàopiàn huì gèng yǒu yìjìng, zhǔtí yě gèng tūchū.",
        prompt: "Nghe tiếp đoạn hội thoại trên và chọn nhận xét của người nữ về bức ảnh hoàng hôn:",
        options: ["色彩对比弱", "主题不够突出", "背景比较模糊", "天空所占比例大"],
        correctAnswer: "主题不够突出",
        explanation: "Cô ấy góp ý nếu chừa nhiều khoảng trống hơn thì chủ đề mới nổi bật hơn ('主题也更突出'), suy ra ảnh hiện tại chủ đề chưa đủ nổi bật.",
      },
      {
        id: "a-hsk5new-4",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe", "hsk5_official"],
        chineseText: "苏洵少时不爱读书，只喜欢游山玩水，直到二十七岁才开始努力学习。问：苏洵年少时有什么爱好？",
        pinyin: "Sū Xún shàoshí bú ài dúshū, zhǐ xǐhuan yóushān-wánshuǐ.",
        prompt: "Nghe đoạn kể về Tô Tuân và chọn đáp án đúng: ★ 苏洵年少时有什么爱好？",
        options: ["弹琴", "游玩", "写诗", "练书法"],
        correctAnswer: "游玩",
        explanation: "'游山玩水' (du ngoạn núi sông) tương ứng với đáp án 游玩.",
      },
      {
        id: "a-hsk5new-5",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe", "hsk5_official"],
        chineseText: "苏洵每次看书时都故意躲到角落里去，而且只要两个孩子一靠近，他便赶紧把书藏起来。这激发了兄弟俩的好奇心。问：苏洵的哪种做法起了作用？",
        pinyin: "Zhǐyào liǎng ge háizi yí kàojìn, tā biàn gǎnjǐn bǎ shū cáng qǐlái.",
        prompt: "Nghe tiếp câu chuyện Tô Tuân và chọn đáp án đúng: ★ 苏洵的哪种做法起了作用？",
        options: ["把书藏起来", "制定阅读规则", "固定学习时间", "让儿子大声读书"],
        correctAnswer: "把书藏起来",
        explanation: "Cách giấu sách đi khi hai con lại gần ('把书藏起来') đã khơi dậy trí tò mò khiến Tô Thức và Tô Triệt tự tìm đọc.",
      },
      {
        id: "a-hsk5new-6",
        type: "listen_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe", "hsk5_official"],
        chineseText: "慢慢地，两个孩子对书产生了浓厚的兴趣，开始广泛阅读，为日后成为著名文学家打下了基础。问：苏洵的儿子后来怎么样了？",
        pinyin: "Wèi rìhòu chéngwéi zhùmíng wénxuéjiā dǎxià le jīchǔ.",
        prompt: "Nghe phần kết câu chuyện Tô Tuân và chọn đáp án đúng: ★ 苏洵的儿子后来怎么样了？",
        options: ["总是躲起来", "很信任父亲", "发起了改革", "成了文学家"],
        correctAnswer: "成了文学家",
        explanation: "Hai người con sau này đều trở thành những nhà văn học nổi tiếng ('成为著名文学家').",
      },
      {
        id: "a-hsk5new-7",
        type: "fill_in_blank",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["đọc_hiểu", "hsk5_official"],
        chineseText: "首先是方便。（ ），电动自行车在启动和停车时花费的时间最少。",
        prompt: "Chọn cụm từ phù hợp điền vào chỗ trống (Bài đọc Xe đạp điện):",
        options: ["也有人反映", "不用担心堵车", "比起其他交通工具", "电动自行车快速发展"],
        correctAnswer: "比起其他交通工具",
        explanation: "Câu có so sánh hơn/nhất ('花费的时间最少'), nên mở đầu bằng '比起其他交通工具' (So với các phương tiện giao thông khác).",
      },
      {
        id: "a-hsk5new-8",
        type: "fill_in_blank",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["đọc_hiểu", "hsk5_official"],
        chineseText: "直接用手机开锁就行，再加上占地（ ）小，车主也不再为找车位而发愁。",
        prompt: "Chọn danh từ phù hợp điền vào chỗ trống: '再加上占地（ ）小'",
        options: ["场所", "面积", "地区", "地面"],
        correctAnswer: "面积",
        explanation: "占地面积 (diện tích chiếm chỗ) là cụm cố định trong tiếng Trung.",
      },
      {
        id: "a-hsk5new-9",
        type: "fill_in_blank",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["đọc_hiểu", "hsk5_official"],
        chineseText: "其次是用途（ ）。电动自行车的使用体验好，适用于多种日常生活场景。",
        prompt: "Chọn tính từ phù hợp điền vào chỗ trống: '其次是用途（ ）。'",
        options: ["实用", "高档", "有利", "广泛"],
        correctAnswer: "广泛",
        explanation: "用途广泛 (công dụng rộng rãi, đa dạng) khớp với câu sau '适用于多种日常生活场景'.",
      },
      {
        id: "a-hsk5new-10",
        type: "fill_in_blank",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["đọc_hiểu", "hsk5_official"],
        chineseText: "上了年纪的人也可以驾驶，能（ ）多方面需求。",
        prompt: "Chọn động từ phù hợp điền vào chỗ trống: '能（ ）多方面需求。'",
        options: ["组合", "实施", "满足", "达成"],
        correctAnswer: "满足",
        explanation: "满足……需求 (đáp ứng nhu cầu) là kết hợp từ chuẩn HSK 5.",
      },
      {
        id: "a-hsk5new-11",
        type: "word_order",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["sắp_xếp_đoạn", "hsk5_official"],
        prompt: "Sắp xếp các câu sau thành đoạn văn hoàn chỉnh về Phạm Trọng Yêm (范仲淹):",
        tiles: [
          "范仲淹小时候父亲就去世了，他与母亲相依为命。",
          "因为家里穷，没钱吃饭，他每天晚上煮好一锅粥，一天两餐。",
          "范仲淹苦读的事情传开以后，留守官的儿子便从家里送来好菜好饭。",
          "范仲淹收下了饭菜，但是迟迟没有动筷子，饭菜都坏了。",
          "范仲淹解释说：“现在如果吃了好饭菜，将来就吃不下粥了。”",
        ],
        correctAnswer: [
          "范仲淹小时候父亲就去世了，他与母亲相依为命。",
          "因为家里穷，没钱吃饭，他每天晚上煮好一锅粥，一天两餐。",
          "范仲淹苦读的事情传开以后，留守官的儿子便从家里送来好菜好饭。",
          "范仲淹收下了饭菜，但是迟迟没有动筷子，饭菜都坏了。",
          "范仲淹解释说：“现在如果吃了好饭菜，将来就吃不下粥了。”",
        ],
        explanation: "Trình tự thời gian và nhân quả chuẩn: B (tuổi thơ cơ cực) → A (ăn cháo qua ngày) → E (được tặng cơm ngon) → D (nhận nhưng không ăn) → C (giải thích lý do).",
      },
      {
        id: "a-hsk5new-12",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đọc_hiểu", "hsk5_official"],
        chineseText: "1991年，桑国亚只身一人来到中国留学。随着在中国的时间越来越长，桑国亚对茶的兴趣越来越浓，认识也越来越深刻。他说，中国的茶文化总让他感觉“学而知不足”。",
        prompt: "Đọc đoạn văn trên và chọn ý đúng: ★ “学而知不足”的意思最可能是：",
        options: ["茶文化内容深厚", "茶文化有不足之处", "茶文化普及度不高", "很欣赏现在的茶文化"],
        correctAnswer: "茶文化内容深厚",
        explanation: "'学而知不足' (càng học càng thấy mình biết chưa đủ) nhấn mạnh văn hóa trà Trung Hoa vô cùng sâu sắc, phong phú ('茶文化内容深厚').",
      },
      {
        id: "a-hsk5new-13",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đọc_hiểu", "hsk5_official"],
        chineseText: "为了进一步增进了解，桑国亚开始正式学习茶艺，他走遍了中国各地茶园。在福建、广州、成都等地体验了不同的饮茶文化。",
        prompt: "Đọc đoạn văn và chọn đáp án đúng: ★ 桑国亚是如何学习茶艺的？",
        options: ["向名师请教", "参观制茶工厂", "浏览茶艺视频", "接触各地茶园"],
        correctAnswer: "接触各地茶园",
        explanation: "Đoạn văn nêu rõ '他走遍了中国各地茶园' (ông đi khắp các vườn trà ở Trung Quốc) → 接触各地茶园.",
      },
      {
        id: "a-hsk5new-14",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đọc_hiểu", "hsk5_official"],
        chineseText: "如今，对茶的热爱让桑国亚开始向更多的人分享中国茶文化。他回国后在学校里教茶文化课，在他的课堂上，有人对茶的种类、饮茶方法等感兴趣；有人则因喝茶有益健康而渴望了解茶。",
        prompt: "Đọc đoạn văn và chọn đáp án đúng: ★ 桑国亚为了分享中国茶文化做了什么？",
        options: ["举办茶文化节", "组织茶艺表演", "研制茶叶新品种", "担任茶文化课程老师"],
        correctAnswer: "担任茶文化课程老师",
        explanation: "Ông về nước dạy môn văn hóa trà tại trường học ('回国后在学校里教茶文化课') → 担任茶文化课程老师.",
      },
      {
        id: "a-hsk5new-15",
        type: "multiple_choice",
        hskLevel: 5,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đọc_hiểu", "hsk5_official"],
        chineseText: "桑国亚发现，陷入烦恼时，泡一杯茶细细品味能让人忘记那些令人头疼的问题。“需要提神选绿茶，需要暖胃选红茶。”",
        prompt: "Đọc đoạn văn và chọn nhận định đúng: ★ 根据上文，下列哪项正确？",
        options: ["福建人习惯饭前泡茶", "适当喝红茶可以提神", "喝茶让桑国亚忘记烦恼", "竹叶青是广州特有茶叶"],
        correctAnswer: "喝茶让桑国亚忘记烦恼",
        explanation: "Đoạn văn nói '陷入烦恼时，泡一杯茶细细品味能让人忘记那些令人头疼的问题' (uống trà giúp quên đi phiền muộn). Còn trà xanh mới giúp tỉnh táo (提神), hồng trà giúp ấm bụng (暖胃).",
      },
    ],
  },
  {
    id: "adv-hsk6-new-sample",
    topicId: "adv-xa-hoi",
    levelId: "advanced",
    title: "Đề mẫu chuẩn HSK 6 (新版 HSK)",
    description: "15 câu chuẩn HSK 6 trích từ tài liệu 新版 HSK (1-6 级) 考试结构与样题示例.",
    questions: [
      {
        id: "a-hsk6new-1",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe", "hsk6_official"],
        chineseText: "在巴黎奥运会跳水女子十米跳台决赛中，中国选手全红婵再现“水花消失术”，并以优异的成绩获得了奥运冠军。“挑战全红婵十米台无水花跳水”也在社交平台形成话题，不少网友晒出了自己跳水的视频，并表示亲身体验后更能理解跳水运动员的不易。",
        prompt: "Nghe bản tin trên và chọn đáp án đúng:",
        options: [
          "全红婵跳水技艺高超",
          "十米跳台决赛竞争激烈",
          "全红婵为网友示范跳水",
          "多人挑战无水花跳水成功",
        ],
        correctAnswer: "全红婵跳水技艺高超",
        explanation: "Toàn Hồng Thiền tái hiện 'kỹ thuật làm biến mất bọt nước' và giành huy chương vàng Olympic → kỹ thuật nhảy cầu điêu luyện (技艺高超).",
      },
      {
        id: "a-hsk6new-2",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe", "hsk6_official"],
        chineseText: "微专业，指的是高校在学生的主修专业目录之外，围绕某个特定学术领域、研究方向或职业素养开设的一组课程。微专业的关键课程一般包括五至十门，主要安排在周末或工作日晚上。",
        prompt: "Nghe đoạn giới thiệu về 'Vi chuyên ngành' (微专业) và chọn đáp án đúng: ★ 关于微专业的课程设置，可以知道什么？",
        options: ["工作日不开课", "实践课占比大", "一般包含五至十门课", "注重学科体系完整性"],
        correctAnswer: "一般包含五至十门课",
        explanation: "Đoạn nghe nêu rõ: '微专业的关键课程一般包括五至十门' (Các môn học cốt lõi thường gồm 5 đến 10 môn).",
      },
      {
        id: "a-hsk6new-3",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe", "hsk6_official"],
        chineseText: "有高校老师表示，能学到最时髦的真本事，是微专业受欢迎的原因之一。比如，北京林业大学开设的自然教育微专业，结业后学员能更好地掌握相关专业技能，为后续从事相关工作打好基础。",
        prompt: "Nghe tiếp đoạn về 微专业 và chọn đáp án đúng: ★ 这段话举北京林业大学的例子是想说明什么？",
        options: ["这所大学排名靠前", "微专业能学到真本领", "这所大学学术氛围浓厚", "自然教育专业就业前景好"],
        correctAnswer: "微专业能学到真本领",
        explanation: "Ví dụ Đại học Lâm nghiệp Bắc Kinh minh họa ngay cho câu chủ đề '能学到最时髦的真本事' (học được kỹ năng thực chất).",
      },
      {
        id: "a-hsk6new-4",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe", "hsk6_official"],
        chineseText: "微专业受到热捧，体现出当代青年水涨船高的精神文化需求。为了应对“知识爆炸”，对抗“知识老化”，越来越多的人通过微专业课程、慕课等途径主动学习，加快知识更新、优化知识结构。",
        prompt: "Nghe tiếp đoạn về 微专业 và chọn đáp án đúng: ★ 越来越多的人主动学习是为了什么？",
        options: ["提升学历", "拓展业余爱好", "应对“知识老化”", "消除“知识爆炸”"],
        correctAnswer: "应对“知识老化”",
        explanation: "Mục đích học tập chủ động là để ứng phó 'bùng nổ tri thức' và chống lại 'sự lão hóa tri thức' ('对抗“知识老化”').",
      },
      {
        id: "a-hsk6new-5",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["luyện_nghe", "hsk6_official"],
        chineseText: "近年来，不少高校都开设了微专业。这些课程受到许多学生和上班族的欢迎。",
        prompt: "Nghe đoạn về 微专业 và chọn nhận định đúng: ★ 关于微专业，下列哪项正确？",
        options: ["在线直播授课", "课程免费开放", "不光招收在校生", "多由职业院校开设"],
        correctAnswer: "不光招收在校生",
        explanation: "Khóa học thu hút cả sinh viên lẫn người đi làm ('受到许多学生和上班族的欢迎'), tức không chỉ tuyển sinh viên đang học.",
      },
      {
        id: "a-hsk6new-6",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe", "hsk6_official"],
        chineseText: "对于《我的阿勒泰》的创作，导演和编剧不是简单将原作影视化。他们延展阅读了大量有关新疆和哈萨克族的书籍，两次前往当地考察，感受当地风土人情。",
        prompt: "Nghe phỏng vấn về phim 《我的阿勒泰》 và chọn đáp án đúng: ★ 创作团队前期做了什么准备工作？",
        options: ["学习当地语言", "前往当地考察", "搜集民间传说", "录制民俗短片"],
        correctAnswer: "前往当地考察",
        explanation: "Đoàn làm phim đã hai lần đến địa phương khảo sát ('两次前往当地考察') để cảm nhận phong thổ nhân tình.",
      },
      {
        id: "a-hsk6new-7",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["luyện_nghe", "hsk6_official"],
        chineseText: "同时，创作团队中不乏新疆人，他们对当地文化有深刻理解。我们的民族顾问是哈萨克族学者、中央民族大学老师，他从台词、情节到服装、道具，都悉心给予指点，确保内容考究。",
        prompt: "Nghe tiếp phỏng vấn và chọn đáp án đúng: ★ 关于电视剧《我的阿勒泰》，下列哪项正确？",
        options: ["以生态治理为题材", "有民族顾问进行指导", "改编自导演的亲身经历", "获得了“年度最佳影片”"],
        correctAnswer: "有民族顾问进行指导",
        explanation: "Phim có cố vấn dân tộc là học giả người Kazakh hướng dẫn tỉ mỉ từ lời thoại đến trang phục, đạo cụ ('民族顾问...悉心给予指点').",
      },
      {
        id: "a-hsk6new-8",
        type: "listen_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-kinh-te",
        tags: ["luyện_nghe", "hsk6_official"],
        chineseText: "我们团队做了很多尝试，比如与阿勒泰地方政府、文旅局沟通，将电视剧周边产品销售产生的价值反哺、建设阿勒泰。我们还结合剧中经典场景设计旅游路线，带动当地旅游。",
        prompt: "Nghe tiếp phỏng vấn và chọn đáp án đúng: ★ 创作团队和当地文旅单位是如何推动阿勒泰旅游的？",
        options: ["联合举办文旅博览会", "邀请观众参观拍摄现场", "拍摄阿勒泰形象宣传片", "推出电视剧同款旅游路线"],
        correctAnswer: "推出电视剧同款旅游路线",
        explanation: "Họ kết hợp các cảnh kinh điển trong phim để thiết kế tuyến du lịch ('结合剧中经典场景设计旅游路线').",
      },
      {
        id: "a-hsk6new-9",
        type: "fill_in_blank",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đọc_hiểu", "hsk6_official"],
        chineseText: "梅兰芳是著名的京剧表演艺术家，他非常（ ），生活中的方方面面都是他观察学习的目标。",
        prompt: "Chọn từ HSK 6 chính xác nhất điền vào chỗ trống:",
        options: ["使劲", "好学", "优先", "发光"],
        correctAnswer: "好学",
        explanation: "好学 (hàoxué — hiếu học) khớp với vế sau '生活中的方方面面都是他观察学习的目标'.",
      },
      {
        id: "a-hsk6new-10",
        type: "fill_in_blank",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đọc_hiểu", "hsk6_official"],
        chineseText: "他在演出时头上戴的头面和身上穿的行头，都是很有（ ）的。",
        prompt: "Chọn từ HSK 6 phù hợp nhất điền vào chỗ trống: '都是很有（ ）的'",
        options: ["特长", "焦点", "讲究", "力度"],
        correctAnswer: "讲究",
        explanation: "很有讲究 (rất cầu kỳ, tinh tế, có quy cách) là cách dùng chuẩn mực khi nói về phục trang Kinh kịch.",
      },
      {
        id: "a-hsk6new-11",
        type: "fill_in_blank",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đọc_hiểu", "hsk6_official"],
        chineseText: "关于这些表演服饰颜色的搭配，梅兰芳从自家院中的牵牛花身上受到了很多（ ）。",
        prompt: "Chọn từ HSK 6 phù hợp nhất điền vào chỗ trống: '受到了很多（ ）'",
        options: ["困扰", "欺骗", "信赖", "启发"],
        correctAnswer: "启发",
        explanation: "受到启发 (nhận được gợi mở / cảm hứng) từ sắc hoa bìm bìm trong sân nhà.",
      },
      {
        id: "a-hsk6new-12",
        type: "fill_in_blank",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-van-hoa",
        tags: ["đọc_hiểu", "hsk6_official"],
        chineseText: "据说，他在演京剧《天女散花》时用到的长绸就（ ）了牵牛花的渐变色。",
        prompt: "Chọn từ HSK 6 phù hợp nhất điền vào chỗ trống: '就（ ）了牵牛花的渐变色'",
        options: ["关联", "借鉴", "备用", "运营"],
        correctAnswer: "借鉴",
        explanation: "借鉴 (học hỏi, tham khảo có chọn lọc) màu sắc chuyển sắc của hoa bìm bìm để ứng dụng vào dải lụa biểu diễn.",
      },
      {
        id: "a-hsk6new-13",
        type: "multiple_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["đọc_hiểu", "hsk6_official"],
        chineseText: "从2022年7月起，浙江省安吉县人民医院便正式启用无陪护病房。无陪护病房护理费分三档，按天收费：一对一服务160元、一对二服务120元、一对三服务100元。而在当地，如果患者家属自己请护工，提供一对一服务的护工价格至少每天230元。",
        prompt: "Đọc đoạn văn về 'Phòng bệnh không người nhà chăm sóc' (无陪护病房) và chọn đáp án đúng: ★ 安吉县人民医院的无陪护病房服务：",
        options: ["护理费定价低", "仅收治重症患者", "成为省级示范点", "护理员综合素质高"],
        correctAnswer: "护理费定价低",
        explanation: "Phí chăm sóc 1-1 của bệnh viện chỉ 160 tệ/ngày, thấp hơn nhiều so với thuê hộ lý ngoài (ít nhất 230 tệ/ngày) → 护理费定价低.",
      },
      {
        id: "a-hsk6new-14",
        type: "multiple_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["đọc_hiểu", "hsk6_official"],
        chineseText: "在福建省，今年无陪护病房试点范围将扩大到全省所有三级医院。无陪护病房护理员由试点医院统一聘用，或引入第三方提供服务。为了保证服务质量，护理员上岗前，须经过专业培训，上岗后，他们的工作质量还需要接受患者、医院和公司的多重监管。",
        prompt: "Đọc đoạn văn và chọn đáp án đúng: ★ 福建省的无陪护病房护理员：",
        options: ["工作福利好", "接受多方监管", "必须持证上岗", "每年定期考核"],
        correctAnswer: "接受多方监管",
        explanation: "Sau khi nhận việc, chất lượng công việc của hộ lý chịu sự giám sát đa chiều từ bệnh nhân, bệnh viện và công ty ('接受患者、医院和公司的多重监管').",
      },
      {
        id: "a-hsk6new-15",
        type: "multiple_choice",
        hskLevel: 6,
        version: 1,
        difficulty: 5,
        topicId: "adv-xa-hoi",
        tags: ["đọc_hiểu", "hsk6_official"],
        chineseText: "各地的试点表明，和家属自己请护工相比，医院统一安排的护理员更专业，患者支出也明显降低。业内人士认为，无陪护模式是解决陪护难、陪护贵的一项便民惠民措施。",
        prompt: "Đọc đoạn văn và chọn kết luận đúng: ★ 关于无陪护病房服务，可以知道什么？",
        options: ["已在全国推行", "可减轻病人负担", "不允许家属陪护", "不易产生医疗纠纷"],
        correctAnswer: "可减轻病人负担",
        explanation: "Chi phí bệnh nhân giảm rõ rệt ('患者支出也明显降低') và mô hình giúp giải quyết khó khăn, tốn kém khi chăm sóc người bệnh → 可减轻病人负担.",
      },
    ],
  },
];
