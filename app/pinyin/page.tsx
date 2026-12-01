"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Mic } from "lucide-react";
import { PinyinInteractiveModule } from "@/components/pinyin/PinyinInteractiveModule";

export default function PinyinLessonPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-parchment-300 pb-5">
        <div className="space-y-2">
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-light hover:text-celadon transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Quay lại lộ trình học</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-ink">
            Bảng chữ cái Pinyin & Cách phát âm chuẩn
          </h1>
          <p className="text-sm text-ink-light max-w-2xl">
            Bài học nhập môn cho người mới bắt đầu: bấm vào từng chữ cái để nghe phát âm mẫu, xem hướng dẫn đặt lưỡi – bật hơi và tránh lỗi thường gặp.
          </p>
        </div>

        <Link
          href="/voice"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-celadon hover:bg-celadon-600 text-white font-bold text-sm shadow-soft shrink-0 transition-all"
        >
          <Mic size={17} />
          <span>Thực hành đọc với AI</span>
        </Link>
      </div>

      <PinyinInteractiveModule />
    </div>
  );
}
