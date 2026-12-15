import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_CAKE_IMAGE } from '../data/cakes';
import CakeImage from './CakeImage';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onStartCustom: () => void;
}

export default function HeroSection({ onExploreCatalog, onStartCustom }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#FAF7F2] pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-8"
          >
            <p className="text-xs sm:text-sm text-[#75635D] tracking-wide mb-4">
              <span>台北手作鮮奶油蛋糕</span>
              <span className="mx-2 text-[#9E5E63]" aria-hidden="true">·</span>
              <span>每日限量新鮮烘焙</span>
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold text-[#3D2F2A] leading-[1.18] tracking-tight text-balance mb-5">
              甜蜜日記
              <span className="block font-normal italic text-[#9E5E63] text-3xl sm:text-4xl mt-1">
                Sweet Diary
              </span>
            </h1>

            <p className="font-serif text-lg sm:text-xl text-[#3D2F2A] font-medium mb-4 leading-relaxed">
              「每一口甜蜜，都是幸福的開始。」
            </p>

            <p className="text-sm sm:text-base text-[#75635D] leading-[1.75] mb-8 max-w-md">
              揉合韓系極簡美學與低糖生乳工藝，以北海道十勝鮮奶油與季節鮮果，替生命中每個微小而珍貴的紀念日，烘焙溫柔柔軟的日常儀式感。
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF7F2] bg-[#9E5E63] hover:bg-[#874C51] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
              >
                <span>瀏覽精選蛋糕</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onStartCustom}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#3D2F2A] bg-[#F3ECE4] hover:bg-[#E8DDD0] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63]"
              >
                <span>客製專屬祝福</span>
              </button>
            </div>
          </motion.div>

          {/* Right Media Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex"
          >
            <div className="w-full rounded-2xl overflow-hidden bg-[#F3ECE4] border border-[#3D2F2A]/8 aspect-[4/3] lg:aspect-auto lg:min-h-[480px]">
              <CakeImage
                src={HERO_CAKE_IMAGE}
                alt="甜蜜日記 Sweet Diary 雙層奶油白草莓玫瑰緞帶手作蛋糕"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Clean 3-column Atelier Highlights Strip below split hero */}
        <div className="mt-12 pt-8 border-t border-[#3D2F2A]/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <p className="text-xs text-[#9E5E63] font-medium mb-1">100% 北海道十勝生乳</p>
            <p className="text-sm text-[#75635D]">減糖 30% 輕盈配方，純淨乳香不膩口</p>
          </div>
          <div>
            <p className="text-xs text-[#9E5E63] font-medium mb-1">當日清晨新鮮現做</p>
            <p className="text-sm text-[#75635D]">依預訂取貨時段新鮮抹面與鮮果夾層</p>
          </div>
          <div>
            <p className="text-xs text-[#9E5E63] font-medium mb-1">免費附贈手寫祝福卡</p>
            <p className="text-sm text-[#75635D]">每顆蛋糕皆附乾燥花束小卡與金色質感餐盤組</p>
          </div>
        </div>
      </div>
    </section>
  );
}
