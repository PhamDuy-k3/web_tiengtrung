"use client";

import React, { useMemo, useState } from "react";
import {
  Volume2,
  Turtle,
  AlertTriangle,
  Sparkles,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import {
  PINYIN_INITIALS,
  PINYIN_FINALS,
  PINYIN_TONES,
  type PinyinItem,
} from "@/data/mock/pinyinChart";
import { speechService } from "@/lib/speech";

type TabType = "initials" | "finals" | "tones";

function groupItems(items: PinyinItem[]): Array<{ group: string; items: PinyinItem[] }> {
  const map = new Map<string, PinyinItem[]>();
  for (const item of items) {
    const existing = map.get(item.group) ?? [];
    existing.push(item);
    map.set(item.group, existing);
  }
  return Array.from(map.entries()).map(([group, list]) => ({ group, items: list }));
}

interface PinyinInteractiveModuleProps {
  defaultTab?: TabType;
}

export const PinyinInteractiveModule: React.FC<PinyinInteractiveModuleProps> = ({
  defaultTab = "initials",
}) => {
  const [activeTab, setActiveTab] = useState<TabType>(defaultTab);
  const [selectedItem, setSelectedItem] = useState<PinyinItem>(
    defaultTab === "finals" ? PINYIN_FINALS[0] : PINYIN_INITIALS[0]
  );
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const initialGroups = useMemo(() => groupItems(PINYIN_INITIALS), []);
  const finalGroups = useMemo(() => groupItems(PINYIN_FINALS), []);

  const playSound = async (text: string, id: string, rate = 0.85) => {
    setSpeakingId(id);
    await speechService.speak(text, rate);
    setSpeakingId((prev) => (prev === id ? null : prev));
  };

  const handleSelectItem = (item: PinyinItem) => {
    setSelectedItem(item);
    void playSound(item.hanziSample, item.id, 0.8);
  };

  const activeGroups = activeTab === "initials" ? initialGroups : finalGroups;

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setActiveTab("initials");
            setSelectedItem(PINYIN_INITIALS[0]);
          }}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
            activeTab === "initials"
              ? "bg-celadon text-white border-celadon shadow-soft"
              : "bg-white text-ink border-parchment-300 hover:bg-parchment-100"
          }`}
        >
          1. Thanh mẫu (23 phụ âm)
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("finals");
            setSelectedItem(PINYIN_FINALS[0]);
          }}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
            activeTab === "finals"
              ? "bg-celadon text-white border-celadon shadow-soft"
              : "bg-white text-ink border-parchment-300 hover:bg-parchment-100"
          }`}
        >
          2. Vận mẫu (Nguyên âm & Vần)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("tones")}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all ${
            activeTab === "tones"
              ? "bg-celadon text-white border-celadon shadow-soft"
              : "bg-white text-ink border-parchment-300 hover:bg-parchment-100"
          }`}
        >
          3. 4 Thanh điệu & Quy tắc vàng
        </button>
      </div>

      {activeTab === "tones" ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PINYIN_TONES.map((tone) => {
              const id = `tone-${tone.tone}`;
              const isSpeaking = speakingId === id;
              return (
                <button
                  key={tone.tone}
                  type="button"
                  onClick={() => playSound(tone.hanziSample, id, 0.8)}
                  className={`text-left p-5 rounded-3xl border-2 transition-all space-y-3 bg-white hover:border-celadon hover:shadow-md ${
                    isSpeaking ? "border-celadon bg-celadon-50" : "border-parchment-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                      {tone.contour}
                    </span>
                    <Volume2 size={16} className={isSpeaking ? "text-celadon animate-pulse" : "text-ink-light"} />
                  </div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-black text-celadon-700">{tone.markExample}</span>
                    <span className="text-2xl font-chinese font-bold text-ink">{tone.hanziSample}</span>
                    <span className="text-xs text-ink-light">({tone.meaning})</span>
                  </div>
                  <div className="font-bold text-sm text-ink">{tone.name}</div>
                  <p className="text-xs text-ink-light leading-relaxed">{tone.viGuide}</p>
                  <p className="text-[11px] font-semibold text-amber-800 bg-amber-50 rounded-xl p-2 border border-amber-200/70">
                    💡 {tone.tip}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-3xl border border-parchment-300 p-6 space-y-4 shadow-soft">
            <h3 className="text-lg font-black text-ink flex items-center gap-2">
              <Sparkles className="text-amber-600" size={20} />
              <span>3 Quy tắc phát âm quan trọng nhất cho người mới</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-parchment-100 border border-parchment-300 space-y-1.5">
                <p className="font-black text-ink">1. Bật hơi vs Không bật hơi</p>
                <p className="text-ink-light leading-relaxed">
                  Các cặp <strong>b/p</strong>, <strong>d/t</strong>, <strong>g/k</strong>,{" "}
                  <strong>j/q</strong>, <strong>zh/ch</strong>, <strong>z/c</strong> có cùng vị trí lưỡi/môi, chỉ khác nhau ở luồng hơi bật ra (chữ đứng sau luôn bật hơi mạnh).
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-parchment-100 border border-parchment-300 space-y-1.5">
                <p className="font-black text-ink">2. Biến điệu Thanh 3 (3 + 3 → 2 + 3)</p>
                <p className="text-ink-light leading-relaxed">
                  Khi hai âm tiết mang thanh 3 đứng cạnh nhau, âm đầu tiên tự động đọc thành thanh 2. Ví dụ:{" "}
                  <strong>你好 (nǐ hǎo → ní hǎo)</strong>.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-parchment-100 border border-parchment-300 space-y-1.5">
                <p className="font-black text-ink">3. Quy tắc bỏ dấu hai chấm ở ü</p>
                <p className="text-ink-light leading-relaxed">
                  Khi <strong>ü</strong> đi sau <strong>j, q, x, y</strong>, dấu hai chấm được lược bỏ khi viết (<em>ju, qu, xu, yu</em>), nhưng khẩu hình vẫn phải chu tròn môi đọc là <strong>ü</strong>!
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            {activeGroups.map((grp) => (
              <div
                key={grp.group}
                className="bg-white rounded-3xl border border-parchment-300 p-5 space-y-3 shadow-soft"
              >
                <h3 className="text-sm font-black text-ink flex items-center gap-2">
                  <BookOpen size={16} className="text-celadon" />
                  <span>{grp.group}</span>
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {grp.items.map((item) => {
                    const isSelected = selectedItem.id === item.id;
                    const isSpeaking = speakingId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectItem(item)}
                        className={`p-3 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-1 ${
                          isSelected
                            ? "border-celadon bg-celadon-50 shadow-sm"
                            : "border-parchment-300 bg-parchment-50/50 hover:border-celadon/60 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-xl font-black text-ink">{item.symbol}</span>
                          <Volume2
                            size={14}
                            className={
                              isSpeaking
                                ? "text-celadon animate-pulse"
                                : isSelected
                                ? "text-celadon"
                                : "text-ink-light/60"
                            }
                          />
                        </div>
                        <div className="text-xs text-ink-light flex items-center gap-1.5">
                          <span className="font-chinese font-bold text-ink">{item.hanziSample}</span>
                          <span>({item.syllableReading})</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-3xl border-2 border-celadon/30 p-6 shadow-card space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-parchment-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase text-celadon-700 bg-celadon-50 px-2.5 py-1 rounded-full">
                  {selectedItem.group}
                </span>
                <div className="flex items-baseline gap-3 mt-2">
                  <span className="text-5xl font-black text-ink">{selectedItem.symbol}</span>
                  <span className="text-2xl font-chinese font-bold text-celadon-700">
                    {selectedItem.hanziSample}
                  </span>
                  <span className="text-sm font-semibold text-ink-light">
                    / {selectedItem.syllableReading} /
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => playSound(selectedItem.hanziSample, selectedItem.id, 0.85)}
                  className="px-3.5 py-2 rounded-xl bg-celadon hover:bg-celadon-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-soft"
                >
                  <Volume2 size={15} />
                  <span>Nghe chuẩn</span>
                </button>
                <button
                  type="button"
                  onClick={() => playSound(selectedItem.hanziSample, `${selectedItem.id}-slow`, 0.55)}
                  className="px-3.5 py-2 rounded-xl bg-parchment-100 hover:bg-parchment-200 border border-parchment-300 text-ink font-bold text-xs flex items-center gap-1.5"
                >
                  <Turtle size={15} />
                  <span>Nghe chậm</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="p-3.5 rounded-2xl bg-celadon-50/70 border border-celadon-200/80 space-y-1">
                <p className="text-xs font-black uppercase text-celadon-700 flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  Cách phát âm & đặt khẩu hình
                </p>
                <p className="text-ink leading-relaxed font-medium">{selectedItem.viGuide}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-parchment-100 border border-parchment-300 space-y-1">
                <p className="text-xs font-black uppercase text-ink-light">Mẹo kiểm tra</p>
                <p className="text-ink text-xs sm:text-sm leading-relaxed">{selectedItem.mouthTip}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
                <p className="text-xs font-black uppercase text-amber-800 flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  Lỗi người Việt hay mắc
                </p>
                <p className="text-amber-950 text-xs sm:text-sm leading-relaxed">
                  {selectedItem.commonMistake}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-parchment-300 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase text-ink-light">Từ ví dụ HSK 1</p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-xl font-chinese font-black text-ink">
                      {selectedItem.exampleWord}
                    </span>
                    <span className="text-sm font-bold text-celadon-700">
                      {selectedItem.examplePinyin}
                    </span>
                    <span className="text-xs text-ink-light">— {selectedItem.exampleMeaning}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => playSound(selectedItem.exampleWord, `${selectedItem.id}-ex`, 0.85)}
                  aria-label="Nghe từ ví dụ"
                  className="w-10 h-10 rounded-xl bg-parchment-100 hover:bg-celadon-100 border border-parchment-300 flex items-center justify-center text-celadon-700 shrink-0"
                >
                  <Volume2 size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
