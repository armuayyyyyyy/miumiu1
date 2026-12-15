export default function Footer() {
  return (
    <footer className="bg-[#FAF7F2] border-t border-[#3D2F2A]/10 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl font-semibold text-[#3D2F2A]">
              甜蜜日記 Sweet Diary
            </p>
            <p className="text-xs text-[#75635D] mt-1">
              每一口甜蜜，都是幸福的開始。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#75635D]">
            <a href="#catalog" className="hover:text-[#3D2F2A] transition-colors">
              精選蛋糕
            </a>
            <a href="#custom" className="hover:text-[#3D2F2A] transition-colors">
              客製服務
            </a>
            <a href="#story" className="hover:text-[#3D2F2A] transition-colors">
              品牌故事
            </a>
            <a href="#contact" className="hover:text-[#3D2F2A] transition-colors">
              聯絡我們
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#3D2F2A]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#75635D]">
          <p>台北市大安區敦化南路一段 161 巷 28 號 · 週二至週日 12:00 – 20:00</p>
          <p>© {new Date().getFullYear()} 甜蜜日記 Sweet Diary Patisserie. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
