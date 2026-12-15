import { motion } from 'motion/react';
import CakeImage from './CakeImage';

export default function BrandStorySection() {
  return (
    <section id="story" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Photography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full rounded-2xl overflow-hidden bg-[#F3ECE4] border border-[#3D2F2A]/8 aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
              <CakeImage
                src="/src/assets/images/cake_vanilla_ribbon_1796722464798.jpg"
                alt="甜蜜日記 Sweet Diary 韓系珍珠緞帶手作蛋糕與乾燥花束"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Brand Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs text-[#9E5E63] font-medium tracking-wide mb-2">
              品牌故事 · Our Story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2F2A] text-balance mb-5">
              把生活裡溫柔的光影，烘焙進每一頁甜蜜日記
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#75635D] leading-[1.8]">
              <p>
                「甜蜜日記 Sweet Diary」誕生於台北巷弄一隅的小型烘焙工作室。主廚旅居首爾研習韓式抹面與減糖戚風工藝後，希望打造一間像私人日記本般溫柔的蛋糕店——沒有繁複浮誇的裝飾，只有純粹奶香、乾淨線條與真摯心意。
              </p>
              <p>
                我們深信「每一口甜蜜，都是幸福的開始。」因此捨棄植物性鮮奶油與人工香精，每日清晨僅依訂單限量烘焙，堅持使用北海道十勝生乳與當令台灣鮮果，讓長輩與孩子都能安心品嚐這份輕盈無負擔的幸福。
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-[#3D2F2A]/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <h3 className="font-serif text-base font-semibold text-[#3D2F2A] mb-1">
                  01. 低糖生乳工藝
                </h3>
                <p className="text-xs text-[#75635D] leading-relaxed">
                  採用日本上白糖與海藻糖減甜配方，保留純粹乳脂香氣。
                </p>
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-[#3D2F2A] mb-1">
                  02. 每日限量新鮮
                </h3>
                <p className="text-xs text-[#75635D] leading-relaxed">
                  依預約取貨日現烤現抹，確保海綿體濕潤蓬鬆。
                </p>
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-[#3D2F2A] mb-1">
                  03. 職人手寫溫度
                </h3>
                <p className="text-xs text-[#75635D] leading-relaxed">
                  提供客製抹面與手寫祝福字句，記錄獨一無二的紀念日。
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
