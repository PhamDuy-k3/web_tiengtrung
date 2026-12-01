"use client";

import React, { useEffect, useState } from "react";
import { User, Award, Check, Flame, Sparkles } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { getSupabaseClient } from "@/lib/supabaseClient";

export default function ProfilePage() {
  const { profile, isHydrated, loadProfile, updateName } = useUserStore();

  const [inputName, setInputName] = useState("");
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    void supabase.auth.getUser().then(({ data }) => {
      setAccountEmail(data.user?.email ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAccountEmail(session?.user?.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!profile) return;
    const isDefaultName = !profile.name || profile.name === "Học viên Hanyu";
    if (isDefaultName && accountEmail) {
      const derivedName = accountEmail.split("@")[0];
      setInputName(derivedName);
      void updateName(derivedName);
    } else if (profile.name) {
      setInputName(profile.name);
    }
  }, [profile, accountEmail, updateName]);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputName.trim()) return;
    await updateName(inputName.trim());
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-cream-300 pb-4">
        <h1 className="text-2xl sm:text-3xl font-black text-charcoal flex items-center gap-2">
          <User className="text-coral" size={28} />
          <span>Hồ sơ người học</span>
        </h1>
        <p className="text-xs sm:text-sm text-charcoal/60">
          Tùy chỉnh thông tin cá nhân và xem bộ sưu tập huy hiệu đã đạt
        </p>
      </div>

      {/* Profile Form Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-card space-y-6">
        <form onSubmit={handleSaveName} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-charcoal">Thông tin người học</h2>
            {accountEmail && (
              <span className="text-xs font-semibold text-celadon-700 bg-celadon-50 border border-celadon-200 px-3 py-1 rounded-full">
                {accountEmail}
              </span>
            )}
          </div>
          <div>
            <label className="block text-xs font-bold text-charcoal/60 uppercase mb-2">
              Tên hiển thị
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="Nhập tên của bạn..."
                className="flex-1 p-3.5 rounded-2xl border-2 border-cream-300 focus:border-coral focus:ring-4 focus:ring-coral/10 outline-none text-base font-bold text-charcoal"
              />
              <button
                type="submit"
                className="px-6 py-3.5 rounded-2xl bg-coral hover:bg-coral-dark text-white font-bold text-sm shadow-duo-coral active:translate-y-1 transition-all flex items-center gap-1.5"
              >
                {isSaved ? <Check size={18} /> : null}
                <span>{isSaved ? "Đã lưu!" : "Lưu thay đổi"}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Quick summary badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-cream-200">
          <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-center">
            <div className="text-xs text-amber-800 font-bold">Chuỗi học tập</div>
            <div className="text-xl font-black text-amber-600 mt-1 flex items-center justify-center gap-1">
              <Flame size={20} className="fill-amber-500" />
              <span>{isHydrated ? profile?.streak || 1 : 1} ngày</span>
            </div>
          </div>

          <div className="p-3 bg-coral/10 rounded-2xl border border-coral/20 text-center">
            <div className="text-xs text-coral-dark font-bold">Điểm tích lũy</div>
            <div className="text-xl font-black text-coral mt-1 flex items-center justify-center gap-1">
              <Sparkles size={18} />
              <span>{isHydrated ? profile?.totalXp || 50 : 50} XP</span>
            </div>
          </div>

          <div className="p-3 bg-mint-light/60 rounded-2xl border border-mint/30 text-center col-span-2 sm:col-span-1">
            <div className="text-xs text-mint-dark font-bold">Cấp đã mở khóa</div>
            <div className="text-xl font-black text-mint-dark mt-1">
              {isHydrated ? profile?.unlockedLevels.length || 1 : 1} / 3 cấp
            </div>
          </div>
        </div>
      </div>

      {/* Badges Collection Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-300 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-charcoal flex items-center gap-2">
            <Award className="text-amber-600" size={20} />
            <span>Bộ sưu tập Huy hiệu ({profile?.badges?.length || 0})</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {profile?.badges?.map((badge) => (
            <div
              key={badge.id}
              className="p-4 rounded-2xl bg-cream-50 border border-cream-200 flex items-start gap-3"
            >
              <div className="text-3xl shrink-0">{badge.icon}</div>
              <div>
                <div className="font-bold text-sm text-charcoal">{badge.name}</div>
                <div className="text-xs text-charcoal/60 mt-0.5 leading-relaxed">
                  {badge.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
