"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Mic,
  Shuffle,
  Sparkles,
  Trophy,
} from "lucide-react";
import { mockVocabulary } from "@/data/mock";
import { AudioButton } from "@/features/quiz";
import { VoicePronunciationChecker } from "@/components/voice/VoicePronunciationChecker";
import { repository } from "@/services";
import { useUserStore } from "@/store/useUserStore";
import type { PronunciationEvaluation } from "@/lib/pronunciation";

type LevelFilter = "all" | "basic" | "intermediate" | "advanced";
type PracticeScope = "sentence" | "word" | "custom";

interface PracticalSentence {
  id: string;
  situation: string;
  hskLevel: number;
  zh: string;
  pinyin: string;
  vn: string;
}

const PRACTICAL_SENTENCES: PracticalSentence[] = [
  {
    id: "ps-1",
    situation: "Chào hỏi & Làm quen",
    hskLevel: 1,
    zh: "你好，请问你叫什么名字？",
    pinyin: "Nǐ hǎo, qǐngwèn nǐ jiào shénme míngzi?",
    vn: "Xin chào, xin hỏi bạn tên là gì?",
  },
  {
    id: "ps-2",
    situation: "Gọi món ăn",
    hskLevel: 1,
    zh: "服务员，请给我一杯热茶和一碗米饭。",
    pinyin: "Fúwùyuán, qǐng gěi wǒ yì bēi rè chá hé yì wǎn mǐfàn.",
    vn: "Phục vụ ơi, cho tôi một ly trà nóng và một bát cơm.",
  },
  {
    id: "ps-3",
    situation: "Mua sắm & Trả giá",
    hskLevel: 2,
    zh: "这件衣服有点儿贵，可以便宜一点儿吗？",
    pinyin: "Zhè jiàn yīfu yǒudiǎnr guì, kěyǐ piányi yìdiǎnr ma?",
    vn: "Bộ quần áo này hơi đắt, có thể rẻ hơn chút không?",
  },
  {
    id: "ps-4",
    situation: "Hỏi đường",
    hskLevel: 2,
    zh: "请问去火车站坐几路公共汽车？",
    pinyin: "Qǐngwèn qù huǒchēzhàn zuò jǐ lù gōnggòng qìchē?",
    vn: "Xin hỏi đi ra ga tàu hỏa thì đi xe buýt tuyến số mấy?",
  },
  {
    id: "ps-5",
    situation: "Sân bay & Du lịch",
    hskLevel: 3,
    zh: "坐国际航班最好提前两个小时到达机场。",
    pinyin: "Zuò guójì hángbān zuìhǎo tíqián liǎng ge xiǎoshí dàodá jīchǎng.",
    vn: "Đi chuyến bay quốc tế tốt nhất nên đến sân bay trước 2 tiếng.",
  },
  {
    id: "ps-6",
    situation: "Sức khỏe & Khám bệnh",
    hskLevel: 3,
    zh: "我有点儿发烧，医生让我多喝水、多休息。",
    pinyin: "Wǒ yǒudiǎnr fāshāo, yīshēng ràng wǒ duō hē shuǐ, duō xiūxi.",
    vn: "Tôi hơi sốt, bác sĩ bảo tôi uống nhiều nước và nghỉ ngơi nhiều.",
  },
  {
    id: "ps-7",
    situation: "Công việc & Phỏng vấn",
    hskLevel: 4,
    zh: "我有三年项目管理经验，希望能加入贵公司。",
    pinyin: "Wǒ yǒu sān nián xiàngmù guǎnlǐ jīngyàn, xīwàng néng jiārù guì gōngsī.",
    vn: "Tôi có 3 năm kinh nghiệm quản lý dự án, hy vọng được gia nhập quý công ty.",
  },
  {
    id: "ps-8",
    situation: "Thảo luận xã hội",
    hskLevel: 5,
    zh: "绿色能源与低碳生活正成为全球发展的重要趋势。",
    pinyin: "Lǜsè néngyuán yǔ dītàn shēnghuó zhèng chéngwéi quánqiú fāzhǎn de zhòngyào qūshì.",
    vn: "Năng lượng xanh và lối sống ít carbon đang trở thành xu thế quan trọng toàn cầu.",
  },
  {
    id: "ps-9",
    situation: "Thanh toán & Mua sắm",
    hskLevel: 2,
    zh: "请问这里可以用手机支付吗？一共多少钱？",
    pinyin: "Qǐngwèn zhèlǐ kěyǐ yòng shǒujī zhīfù ma? Yígòng duōshao qián?",
    vn: "Xin hỏi ở đây có thể thanh toán bằng điện thoại không? Tổng cộng bao nhiêu tiền?",
  },
  {
    id: "ps-10",
    situation: "Đặt phòng khách sạn",
    hskLevel: 3,
    zh: "我在网上预订了一间双人房，今天下午办理入住。",
    pinyin: "Wǒ zài wǎngshàng yùdìng le yì jiān shuāngrénfáng, jīntiān xiàwǔ bànlǐ rùzhù.",
    vn: "Tôi đã đặt một phòng đôi trên mạng, chiều nay làm thủ tục nhận phòng.",
  },
  {
    id: "ps-11",
    situation: "Học tập & Giao lưu",
    hskLevel: 4,
    zh: "每天坚持跟读标准例句，能明显提高汉语口语流利度。",
    pinyin: "Měitiān jiānchí gēndú biāozhǔn lìjù, néng míngxiǎn tígāo Hànyǔ kǒuyǔ liúlìdù.",
    vn: "Mỗi ngày kiên trì đọc theo câu mẫu chuẩn có thể nâng cao rõ rệt độ trôi chảy khi nói tiếng Trung.",
  },
  {
    id: "ps-12",
    situation: "Kinh tế & Hợp tác",
    hskLevel: 5,
    zh: "双方在平等互利的基础上正式签署了合作协议。",
    pinyin: "Shuāngfāng zài píngděng hùlì de jīchǔ shàng zhèngshì qiānshǔ le hézuò xiéyì.",
    vn: "Hai bên đã chính thức ký kết thỏa thuận hợp tác trên cơ sở bình đẳng cùng có lợi.",
  },
  // ── Đề thi Khẩu ngữ chính thức HSKK (3–6) ──
  {
    id: "hskk-3-1",
    situation: "HSKK Trung cấp (HSK 3)",
    hskLevel: 3,
    zh: "请介绍一下你的一位家人。",
    pinyin: "Qǐng jièshào yíxià nǐ de yí wèi jiārén.",
    vn: "Hãy giới thiệu một thành viên trong gia đình của bạn.",
  },
  {
    id: "hskk-3-2",
    situation: "HSKK Trung cấp (HSK 3)",
    hskLevel: 3,
    zh: "你喜欢做什么样的工作？为什么？",
    pinyin: "Nǐ xǐhuan zuò shénmeyàng de gōngzuò? Wèi shénme?",
    vn: "Bạn thích làm công việc như thế nào? Tại sao?",
  },
  {
    id: "hskk-4-1",
    situation: "HSKK Trung cấp (HSK 4)",
    hskLevel: 4,
    zh: "如果给你七天假，你打算怎么安排？",
    pinyin: "Rúguǒ gěi nǐ qī tiān jià, nǐ dǎsuàn zěnme ānpái?",
    vn: "Nếu cho bạn 7 ngày nghỉ phép, bạn dự định sắp xếp thế nào?",
  },
  {
    id: "hskk-4-2",
    situation: "HSKK Trung cấp (HSK 4)",
    hskLevel: 4,
    zh: "刚到一个新公司工作时，为了使自己更快适应环境，你会怎么做？",
    pinyin: "Gāng dào yí ge xīn gōngsī gōngzuò shí, wèile shǐ zìjǐ gèng kuài shìyìng huánjìng, nǐ huì zěnme zuò?",
    vn: "Khi mới vào một công ty mới, để bản thân thích nghi nhanh hơn với môi trường, bạn sẽ làm gì?",
  },
  {
    id: "hskk-5-1",
    situation: "HSKK Cao cấp (HSK 5)",
    hskLevel: 5,
    zh: "你认为互联网对你的生活产生了哪些影响？",
    pinyin: "Nǐ rènwéi Hùliánwǎng duì nǐ de shēnghuó chǎnshēng le nǎxiē yǐngxiǎng?",
    vn: "Bạn cho rằng Internet đã tạo ra những ảnh hưởng nào đối với cuộc sống của bạn?",
  },
  {
    id: "hskk-5-2",
    situation: "HSKK Cao cấp (HSK 5)",
    hskLevel: 5,
    zh: "人们常说“活到老，学到老”，你是怎么理解这句话的？",
    pinyin: "Rénmen cháng shuō 'Huó dào lǎo, xué dào lǎo', nǐ shì zěnme lǐjiě zhè jù huà de?",
    vn: "Mọi người thường nói 'Học, học nữa, học mãi', bạn hiểu câu này như thế nào?",
  },
  {
    id: "hskk-6-1",
    situation: "HSKK Cao cấp (HSK 6)",
    hskLevel: 6,
    zh: "你觉得自己和父母那一代人有什么相同和不同的地方？",
    pinyin: "Nǐ juéde zìjǐ hé fùmǔ nà yí dài rén yǒu shénme xiāngtóng hé bùtóng de dìfang?",
    vn: "Bạn thấy mình và thế hệ bố mẹ có những điểm giống và khác nhau nào?",
  },
  {
    id: "hskk-6-2",
    situation: "HSKK Cao cấp (HSK 6)",
    hskLevel: 6,
    zh: "有人说“最好的投资就是投资自己”，你赞成这个观点吗？",
    pinyin: "Yǒurén shuō 'Zuì hǎo de tóuzī jiùshì tóuzī zìjǐ', nǐ zànchéng zhège guāndiǎn ma?",
    vn: "Có người nói 'Khoản đầu tư tốt nhất là đầu tư cho bản thân', bạn có tán thành quan điểm này không?",
  },
];

export default function VoicePracticePage() {
  const { loadProfile } = useUserStore();

  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [scope, setScope] = useState<PracticeScope>("sentence");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showPinyin, setShowPinyin] = useState(true);
  const [customText, setCustomText] = useState("你好，很高兴认识你！");
  const [customPinyin, setCustomPinyin] = useState("Nǐ hǎo, hěn gāoxìng rènshi nǐ!");

  const [bestScores, setBestScores] = useState<Record<string, number>>({});
  const [awardedIds, setAwardedIds] = useState<Set<string>>(new Set());
  const [sessionXp, setSessionXp] = useState(0);

  const filteredItems = useMemo(() => {
    return mockVocabulary.filter((item) => {
      if (levelFilter === "basic") return item.hskLevel <= 2;
      if (levelFilter === "intermediate") return item.hskLevel === 3 || item.hskLevel === 4;
      if (levelFilter === "advanced") return item.hskLevel >= 5;
      return true;
    });
  }, [levelFilter]);

  const filteredSentences = useMemo(() => {
    const vocabSentences: PracticalSentence[] = mockVocabulary.map((item) => ({
      id: `v-${item.id}`,
      situation: `Mẫu câu HSK ${item.hskLevel}`,
      hskLevel: item.hskLevel,
      zh: item.exampleZh,
      pinyin: item.examplePinyin,
      vn: item.exampleVn,
    }));
    const combined = [...PRACTICAL_SENTENCES, ...vocabSentences];
    return combined.filter((item) => {
      if (levelFilter === "basic") return item.hskLevel <= 2;
      if (levelFilter === "intermediate") return item.hskLevel === 3 || item.hskLevel === 4;
      if (levelFilter === "advanced") return item.hskLevel >= 5;
      return true;
    });
  }, [levelFilter]);

  const activeListLength = scope === "sentence" ? filteredSentences.length : filteredItems.length;
  const safeIndex = activeListLength > 0 ? currentIndex % activeListLength : 0;
  const currentItem = filteredItems[safeIndex];
  const currentSentence = filteredSentences[safeIndex];

  const promptText =
    scope === "custom"
      ? customText
      : scope === "sentence"
      ? currentSentence?.zh || ""
      : currentItem?.hanzi || "";

  const promptPinyin =
    scope === "custom"
      ? customPinyin
      : scope === "sentence"
      ? currentSentence?.pinyin || ""
      : currentItem?.pinyin || "";

  const promptKey =
    scope === "custom"
      ? `custom:${customText.trim()}`
      : scope === "sentence"
      ? `sentence:${currentSentence?.id ?? "none"}`
      : `word:${currentItem?.id ?? "none"}`;

  const handleEvaluated = async (result: PronunciationEvaluation) => {
    setBestScores((prev) => ({
      ...prev,
      [promptKey]: Math.max(prev[promptKey] ?? 0, result.score),
    }));

    if (result.score >= 80 && !awardedIds.has(promptKey)) {
      const nextAwarded = new Set(awardedIds);
      nextAwarded.add(promptKey);
      setAwardedIds(nextAwarded);
      const earned = 10;
      setSessionXp((prev) => prev + earned);
      try {
        const profile = await repository.getProfile();
        await repository.saveProfile({ totalXp: profile.totalXp + earned });
        await loadProfile();
      } catch (e) {
        console.error("Không thể cập nhật XP luyện nói:", e);
      }
    }
  };

  const handleSelectLevel = (next: LevelFilter) => {
    setLevelFilter(next);
    setCurrentIndex(0);
  };

  const handleRandomPrompt = () => {
    if (activeListLength <= 1) return;
    let next = Math.floor(Math.random() * activeListLength);
    if (next === safeIndex) next = (safeIndex + 1) % activeListLength;
    setCurrentIndex(next);
  };

  const scoreCount = Object.keys(bestScores).length;
  const avgScore =
    scoreCount > 0
      ? Math.round(Object.values(bestScores).reduce((sum, val) => sum + val, 0) / scoreCount)
      : 0;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-ink-light hover:text-ink transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Quay lại trang chủ</span>
        </Link>
      </div>

      {/* Header */}
      <header className="rounded-3xl bg-white border border-parchment-300 shadow-soft p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-celadon-100 text-celadon-dark border border-celadon-200 text-xs font-bold">
            <Mic size={14} />
            <span>Chấm điểm phát âm tiếng Trung</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-ink">
            Luyện phát âm chuẩn với Micro
          </h1>
          <p className="text-xs sm:text-sm text-ink-light max-w-2xl leading-relaxed">
            Mở micro đọc theo từ hoặc câu tiếng Trung. Hệ thống tự động chấm tỷ lệ đúng (%), chỉ rõ từng chữ đọc sai hoặc nhầm thanh điệu và hướng dẫn khẩu hình đọc lại cho chuẩn.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
          <div className="flex-1 md:flex-initial text-center px-4 py-3 rounded-2xl bg-parchment-50 border border-parchment-300">
            <div className="text-[11px] font-bold text-ink-light uppercase">Đã luyện</div>
            <div className="text-xl font-black text-ink">{scoreCount} mục</div>
          </div>
          <div className="flex-1 md:flex-initial text-center px-4 py-3 rounded-2xl bg-celadon-50 border border-celadon-200">
            <div className="text-[11px] font-bold text-celadon-dark uppercase">TB chính xác</div>
            <div className="text-xl font-black text-celadon-dark">{avgScore}%</div>
          </div>
          <div className="flex-1 md:flex-initial text-center px-4 py-3 rounded-2xl bg-gilt-light border border-gilt-soft">
            <div className="text-[11px] font-bold text-gilt-deep uppercase">+XP phiên</div>
            <div className="text-xl font-black text-gilt-deep">+{sessionXp}</div>
          </div>
        </div>
      </header>

      {/* Filters & Mode Selector */}
      <section className="rounded-3xl bg-white border border-parchment-300 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: "Tất cả HSK" },
            { id: "basic", label: "Cơ bản (HSK 1-2)" },
            { id: "intermediate", label: "Trung cấp (HSK 3-4)" },
            { id: "advanced", label: "Nâng cao (HSK 5-6)" },
          ].map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => handleSelectLevel(lvl.id as LevelFilter)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                levelFilter === lvl.id
                  ? "bg-celadon text-white border-celadon shadow-sm"
                  : "bg-parchment-50 text-ink-light border-parchment-300 hover:bg-parchment-100"
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "sentence", label: "Mẫu câu thực tế" },
            { id: "word", label: "Từ vựng" },
            { id: "custom", label: "Tự nhập câu" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setScope(item.id as PracticeScope);
                setCurrentIndex(0);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                scope === item.id
                  ? "bg-ink text-white border-ink"
                  : "bg-white text-ink-light border-parchment-300 hover:bg-parchment-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Custom prompt inputs */}
      {scope === "custom" && (
        <section className="rounded-3xl bg-white border border-parchment-300 p-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-ink-light">
            Nhập từ hoặc câu tiếng Trung bạn muốn đọc kiểm tra:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Chữ Hán (ví dụ: 明天见)"
              className="rounded-xl border border-parchment-300 bg-parchment-50 px-4 py-2.5 font-chinese text-lg font-bold text-ink"
            />
            <input
              type="text"
              value={customPinyin}
              onChange={(e) => setCustomPinyin(e.target.value)}
              placeholder="Pinyin tùy chọn (ví dụ: Míngtiān jiàn)"
              className="rounded-xl border border-parchment-300 bg-parchment-50 px-4 py-2.5 text-sm font-semibold text-celadon-dark"
            />
          </div>
        </section>
      )}

      {/* Main Prompt + Voice Recorder */}
      {promptText && (
        <section className="rounded-3xl bg-white border border-parchment-300 shadow-soft p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {scope === "custom" ? (
              <span className="badge badge-purple">Câu tự chọn</span>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge badge-green">
                  HSK {scope === "sentence" ? currentSentence?.hskLevel : currentItem?.hskLevel}
                </span>
                {scope === "sentence" && currentSentence?.situation && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gilt-light text-gilt-deep border border-gilt-soft">
                    {currentSentence.situation}
                  </span>
                )}
                <span className="text-xs font-bold text-ink-light">
                  Mục {safeIndex + 1} / {activeListLength}
                </span>
                {typeof bestScores[promptKey] === "number" && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-celadon-100 text-celadon-dark border border-celadon-200">
                    <CheckCircle2 size={12} />
                    Tốt nhất: {bestScores[promptKey]}%
                  </span>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-parchment-100 hover:bg-parchment-200 text-xs font-bold text-ink-light transition-colors"
            >
              {showPinyin ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{showPinyin ? "Ẩn Pinyin" : "Hiện Pinyin"}</span>
            </button>
          </div>

          {/* Target Prompt Card */}
          <div className="text-center space-y-3 py-3 rounded-2xl bg-gradient-to-br from-parchment-50 to-celadon-50/40 border border-parchment-200 px-4">
            <div
              className={`font-chinese font-black text-ink leading-snug ${
                promptText.length > 10 ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl"
              }`}
            >
              {promptText}
            </div>
            {showPinyin && promptPinyin && (
              <div className="text-base sm:text-lg font-bold text-celadon-dark">
                {promptPinyin}
              </div>
            )}
            {scope !== "custom" && (currentSentence || currentItem) && (
              <div className="space-y-1 text-sm">
                <div className="font-bold text-ink">
                  {scope === "sentence" ? currentSentence?.vn : currentItem?.vietnamese}
                </div>
                {scope === "word" && currentItem && (
                  <div className="text-xs text-ink-light">
                    Âm Hán Việt: <strong className="text-ink">{currentItem.hanViet}</strong> · {currentItem.partOfSpeech}
                  </div>
                )}
              </div>
            )}
            <div className="flex justify-center pt-1">
              <AudioButton text={promptText} size="lg" />
            </div>
          </div>

          {/* Voice Checker */}
          <VoicePronunciationChecker
            targetText={promptText}
            targetPinyin={showPinyin ? promptPinyin : undefined}
            onEvaluated={handleEvaluated}
          />

          <div className="flex items-center justify-between text-xs text-ink-light">
            <span className="inline-flex items-center gap-1.5">
              <Trophy size={14} className="text-gilt-deep" />
              Đọc đạt từ <strong>80%</strong> trở lên nhận ngay <strong>+10 XP</strong> cho mỗi từ/câu mới!
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-celadon-dark font-semibold">
              <Sparkles size={13} />
              Nhấn biểu tượng loa 0.75x để nghe chậm từng chữ
            </span>
          </div>

          {/* Navigation */}
          {scope !== "custom" && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-parchment-200">
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => (i - 1 + activeListLength) % activeListLength)
                }
                className="px-4 py-2.5 rounded-xl border border-parchment-300 bg-white hover:bg-parchment-50 font-bold text-sm text-ink inline-flex items-center gap-1.5"
              >
                <ArrowLeft size={16} />
                <span>Câu trước</span>
              </button>

              <button
                type="button"
                onClick={handleRandomPrompt}
                className="px-4 py-2.5 rounded-xl bg-gilt-light hover:bg-gilt-soft border border-gilt-soft font-bold text-sm text-gilt-deep inline-flex items-center gap-1.5"
              >
                <Shuffle size={15} />
                <span>Ngẫu nhiên</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrentIndex((i) => (i + 1) % activeListLength)}
                className="px-5 py-2.5 rounded-xl bg-celadon hover:bg-celadon-600 text-white font-bold text-sm inline-flex items-center gap-1.5"
              >
                <span>Từ/câu tiếp theo</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
