import { useState } from 'react';
import { Check } from 'lucide-react';
import {
  CUSTOM_FILLINGS,
  CUSTOM_FROSTINGS,
  CUSTOM_SIZES,
  CUSTOM_SPONGES,
} from '../data/cakes';
import { CartItem } from '../types';

interface CustomCakeSectionProps {
  onAddCustomCake: (item: CartItem) => void;
}

const PRESET_MESSAGES = [
  'Happy Birthday',
  '甜蜜日常 快樂長大',
  '週年快樂 Love',
  '平安喜樂',
];

export default function CustomCakeSection({ onAddCustomCake }: CustomCakeSectionProps) {
  const [sizeId, setSizeId] = useState(CUSTOM_SIZES[1].id);
  const [spongeId, setSpongeId] = useState(CUSTOM_SPONGES[0].id);
  const [fillingId, setFillingId] = useState(CUSTOM_FILLINGS[0].id);
  const [frostingId, setFrostingId] = useState(CUSTOM_FROSTINGS[1].id);
  const [blessingText, setBlessingText] = useState('Happy Birthday');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedSize = CUSTOM_SIZES.find((s) => s.id === sizeId) ?? CUSTOM_SIZES[1];
  const selectedSponge = CUSTOM_SPONGES.find((s) => s.id === spongeId) ?? CUSTOM_SPONGES[0];
  const selectedFilling = CUSTOM_FILLINGS.find((f) => f.id === fillingId) ?? CUSTOM_FILLINGS[0];
  const selectedFrosting = CUSTOM_FROSTINGS.find((c) => c.id === frostingId) ?? CUSTOM_FROSTINGS[0];

  const totalPrice =
    selectedSize.price + selectedSponge.priceAdd + selectedFilling.priceAdd;

  const handleAdd = () => {
    const cleanText = blessingText.trim() || 'Sweet Diary';
    onAddCustomCake({
      cartItemId: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: 'custom',
      name: `專屬客製韓系手寫蛋糕`,
      englishName: 'Bespoke Lettering Cake',
      sizeLabel: selectedSize.label,
      unitPrice: totalPrice,
      quantity: 1,
      customDetails: {
        spongeLabel: selectedSponge.label,
        fillingLabel: selectedFilling.label,
        frostingLabel: selectedFrosting.label,
        frostingHex: selectedFrosting.hex,
        blessingText: cleanText,
      },
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section id="custom" className="py-16 sm:py-24 bg-[#F3ECE4]/70 border-y border-[#3D2F2A]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs text-[#9E5E63] font-medium tracking-wide mb-2">
            客製化訂製工作室 · Bespoke Atelier
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2F2A] text-balance">
            寫一封可以品嚐的甜蜜信箋
          </h2>
          <p className="text-sm sm:text-base text-[#75635D] mt-3 leading-relaxed">
            從蛋糕尺寸、海綿體茶香或可可風味、水果內餡到外層奶霜色調，自由搭配您的專屬慶祝儀式，並由甜點師親手題上您的心意字句。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Live Preview Canvas */}
          <div className="lg:col-span-5 bg-[#FAF7F2] rounded-2xl border border-[#3D2F2A]/8 p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="flex items-center justify-between text-xs text-[#75635D] mb-4">
              <span>即時預覽效果</span>
              <span>{selectedSize.label} · {selectedFrosting.label}</span>
            </div>

            {/* Interactive SVG Korean Minimalist Cake Preview */}
            <div className="aspect-[4/3] w-full rounded-xl bg-gradient-to-b from-[#F9F5F0] to-[#EFE6DA] flex items-center justify-center p-4 overflow-hidden">
              <svg
                viewBox="0 0 360 280"
                className="w-full h-full max-w-[320px] transition-transform duration-300"
                style={{ transform: `scale(${selectedSize.scale})` }}
                role="img"
                aria-label={`客製蛋糕即時預覽：${selectedFrosting.label}外層，手寫文字「${blessingText || 'Sweet Diary'}」`}
              >
                <defs>
                  <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#3D2F2A" floodOpacity="0.12" />
                  </filter>
                </defs>

                {/* Ceramic Cake Stand */}
                <path d="M150 220 L210 220 L220 252 L140 252 Z" fill="#E3D7C8" />
                <ellipse cx="180" cy="252" rx="52" ry="8" fill="#D8C9B8" />
                <ellipse cx="180" cy="216" rx="118" ry="18" fill="#EDE3D6" filter="url(#softShadow)" />
                <ellipse cx="180" cy="213" rx="116" ry="16" fill="#FBF8F3" />

                {/* Cake Body */}
                <path
                  d="M90 120 L90 198 C90 212 270 212 270 198 L270 120 Z"
                  fill={selectedFrosting.hex}
                  stroke="#3D2F2A"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />

                {/* Subtle Sponge Indicator Band on Base Rim */}
                <ellipse
                  cx="180"
                  cy="202"
                  rx="88"
                  ry="8"
                  fill={selectedSponge.spongeHex}
                  fillOpacity="0.25"
                />

                {/* Satin Ribbon Accent */}
                <path
                  d="M90 185 C90 198 270 198 270 185"
                  fill="none"
                  stroke={selectedFrosting.ribbonHex}
                  strokeWidth="5"
                />
                {/* Ribbon Bow */}
                <g transform="translate(180, 195)">
                  <path d="M0 0 C-14 -8 -20 4 -6 6 Z" fill={selectedFrosting.ribbonHex} />
                  <path d="M0 0 C14 -8 20 4 6 6 Z" fill={selectedFrosting.ribbonHex} />
                  <path d="M-2 2 L-10 17 L-4 16 Z" fill={selectedFrosting.ribbonHex} />
                  <path d="M2 2 L10 17 L4 16 Z" fill={selectedFrosting.ribbonHex} />
                  <circle cx="0" cy="1" r="3" fill={selectedFrosting.ribbonHex} />
                </g>

                {/* Cake Top Surface */}
                <ellipse
                  cx="180"
                  cy="120"
                  rx="90"
                  ry="32"
                  fill={selectedFrosting.hex}
                  stroke="#3D2F2A"
                  strokeOpacity="0.08"
                  strokeWidth="1"
                />

                {/* Delicate Pearl Piping Rim */}
                {Array.from({ length: 24 }).map((_, i) => {
                  const angle = (i / 24) * Math.PI * 2;
                  const px = 180 + Math.cos(angle) * 84;
                  const py = 120 + Math.sin(angle) * 28;
                  return (
                    <circle
                      key={i}
                      cx={px}
                      cy={py}
                      r="3.2"
                      fill={selectedFrosting.pipingHex}
                      stroke="#3D2F2A"
                      strokeOpacity="0.08"
                      strokeWidth="0.6"
                    />
                  );
                })}

                {/* Handwritten Blessing Text on Top */}
                <text
                  x="180"
                  y="122"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={selectedFrosting.textHex}
                  style={{
                    fontFamily: '"Cormorant Garamond", "Noto Serif TC", serif',
                    fontStyle: 'italic',
                    fontSize: blessingText.length > 10 ? '13px' : '16px',
                    fontWeight: 600,
                  }}
                >
                  {(blessingText.trim() || 'Sweet Diary').slice(0, 16)}
                </text>
              </svg>
            </div>

            {/* Live Spec Summary */}
            <div className="mt-5 pt-5 border-t border-[#3D2F2A]/10 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#75635D]">蛋糕規格</span>
                <span className="font-medium text-[#3D2F2A]">{selectedSize.label}（{selectedSize.servings}）</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#75635D]">戚風口味</span>
                <span className="font-medium text-[#3D2F2A]">{selectedSponge.label}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#75635D]">手工內餡</span>
                <span className="font-medium text-[#3D2F2A]">{selectedFilling.label}</span>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t border-[#3D2F2A]/8">
                <span className="text-[#3D2F2A] font-medium">預估客製金額</span>
                <span className="text-lg font-semibold text-[#9E5E63] tabular-nums">
                  NT$ {totalPrice.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Right Configuration Controls */}
          <div className="lg:col-span-7 bg-[#FAF7F2] rounded-2xl border border-[#3D2F2A]/8 p-6 sm:p-8 space-y-7">
            {/* Step 1: Size */}
            <div>
              <h3 className="text-sm font-semibold text-[#3D2F2A] mb-3">
                01. 選擇蛋糕尺寸
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CUSTOM_SIZES.map((size) => {
                  const active = size.id === sizeId;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeId(size.id)}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63] ${
                        active
                          ? 'bg-[#F7E8E8] border-[#9E5E63] text-[#3D2F2A]'
                          : 'bg-[#FFFFFF] border-[#3D2F2A]/10 hover:bg-[#F3ECE4]'
                      }`}
                    >
                      <span className="block text-sm font-medium">{size.label}</span>
                      <span className="block text-xs text-[#75635D] mt-0.5">{size.servings}</span>
                      <span className="block text-xs font-semibold text-[#9E5E63] mt-1.5 tabular-nums">
                        NT$ {size.price.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Sponge Flavor */}
            <div>
              <h3 className="text-sm font-semibold text-[#3D2F2A] mb-3">
                02. 選擇海綿蛋糕體口味
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CUSTOM_SPONGES.map((sponge) => {
                  const active = sponge.id === spongeId;
                  return (
                    <button
                      key={sponge.id}
                      type="button"
                      onClick={() => setSpongeId(sponge.id)}
                      className={`px-4 py-3 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63] ${
                        active
                          ? 'bg-[#F7E8E8] border-[#9E5E63] text-[#3D2F2A]'
                          : 'bg-[#FFFFFF] border-[#3D2F2A]/10 hover:bg-[#F3ECE4]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#3D2F2A]/15 shrink-0"
                          style={{ backgroundColor: sponge.spongeHex }}
                        />
                        {sponge.label}
                      </span>
                      <span className="text-xs text-[#75635D] tabular-nums shrink-0">
                        {sponge.priceAdd === 0 ? '標準' : `+NT$ ${sponge.priceAdd}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Filling */}
            <div>
              <h3 className="text-sm font-semibold text-[#3D2F2A] mb-3">
                03. 選擇夾層手工內餡
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CUSTOM_FILLINGS.map((filling) => {
                  const active = filling.id === fillingId;
                  return (
                    <button
                      key={filling.id}
                      type="button"
                      onClick={() => setFillingId(filling.id)}
                      className={`px-4 py-3 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63] ${
                        active
                          ? 'bg-[#F7E8E8] border-[#9E5E63] text-[#3D2F2A]'
                          : 'bg-[#FFFFFF] border-[#3D2F2A]/10 hover:bg-[#F3ECE4]'
                      }`}
                    >
                      <span className="text-sm font-medium">{filling.label}</span>
                      <span className="text-xs text-[#75635D] tabular-nums shrink-0">
                        {filling.priceAdd === 0 ? '標準' : `+NT$ ${filling.priceAdd}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Frosting Tone */}
            <div>
              <h3 className="text-sm font-semibold text-[#3D2F2A] mb-3">
                04. 選擇外層生乳抹面色調
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CUSTOM_FROSTINGS.map((frosting) => {
                  const active = frosting.id === frostingId;
                  return (
                    <button
                      key={frosting.id}
                      type="button"
                      onClick={() => setFrostingId(frosting.id)}
                      className={`px-4 py-3 rounded-xl border flex items-center gap-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63] ${
                        active
                          ? 'bg-[#F7E8E8] border-[#9E5E63] text-[#3D2F2A]'
                          : 'bg-[#FFFFFF] border-[#3D2F2A]/10 hover:bg-[#F3ECE4]'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-[#3D2F2A]/15 shrink-0"
                        style={{ backgroundColor: frosting.hex }}
                      />
                      <span className="text-sm font-medium">{frosting.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Blessing Text */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="custom-blessing-input" className="text-sm font-semibold text-[#3D2F2A]">
                  05. 蛋糕表面手寫祝福文字
                </label>
                <span className="text-xs text-[#75635D] tabular-nums">
                  {blessingText.length} / 16 字元
                </span>
              </div>
              <input
                id="custom-blessing-input"
                type="text"
                maxLength={16}
                value={blessingText}
                onChange={(e) => setBlessingText(e.target.value)}
                placeholder="輸入想寫在蛋糕上的祝福字句（16字以內）"
                className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-xl text-[#3D2F2A] placeholder:text-[#75635D]/50 focus:outline-none focus:border-[#9E5E63]"
              />
              <div className="flex flex-wrap gap-2 mt-2.5">
                {PRESET_MESSAGES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBlessingText(preset)}
                    className="px-3 py-1 text-xs text-[#75635D] bg-[#FFFFFF] hover:bg-[#F7E8E8] hover:text-[#3D2F2A] border border-[#3D2F2A]/10 rounded-md transition-colors cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Custom Cake */}
            <div className="pt-4 border-t border-[#3D2F2A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#75635D]">客製蛋糕需提前 3 日預訂</p>
                <p className="text-xl font-semibold text-[#3D2F2A] tabular-nums">
                  合計 NT$ {totalPrice.toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#FAF7F2] bg-[#9E5E63] hover:bg-[#874C51] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>已加入客製蛋糕</span>
                  </>
                ) : (
                  <span>加入客製蛋糕至購物袋</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
