import { useState, useEffect } from 'react';
import { X, Minus, Plus, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CakeProduct } from '../types';
import CakeImage from './CakeImage';

interface ProductModalProps {
  product: CakeProduct | null;
  onClose: () => void;
  onAddToCart: (payload: {
    product: CakeProduct;
    sizeLabel: string;
    unitPrice: number;
    quantity: number;
    note?: string;
  }) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cardNote, setCardNote] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSizeIndex(0);
    setQuantity(1);
    setCardNote('');
    setJustAdded(false);
  }, [product?.id]);

  if (!product) return null;

  const activeSize = product.sizes[selectedSizeIndex] ?? product.sizes[0];
  const lineTotal = activeSize.price * quantity;

  const handleSubmit = () => {
    onAddToCart({
      product,
      sizeLabel: activeSize.label,
      unitPrice: activeSize.price,
      quantity,
      note: cardNote.trim() || undefined,
    });
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 650);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#3D2F2A]/40 backdrop-blur-[2px]"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] rounded-2xl border border-[#3D2F2A]/12 shadow-xl"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF7F2]/90 text-[#3D2F2A] hover:bg-[#F3ECE4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63]"
            aria-label="關閉商品介紹視窗"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Image */}
            <div className="md:col-span-6 bg-[#F3ECE4] aspect-[4/3] md:aspect-auto md:min-h-[480px]">
              <CakeImage
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Purchase Module */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#75635D] mb-2">
                  <span>{product.categoryLabel}</span>
                  {product.featuredTag && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#9E5E63] font-medium">{product.featuredTag}</span>
                    </>
                  )}
                </div>

                <h2 id="product-modal-title" className="font-serif text-2xl sm:text-3xl font-semibold text-[#3D2F2A]">
                  {product.name}
                </h2>
                <p className="text-xs italic text-[#75635D] mt-0.5 mb-4">{product.englishName}</p>

                <p className="text-sm text-[#3D2F2A]/85 leading-relaxed mb-5">
                  {product.fullDescription}
                </p>

                <div className="mb-5 pb-5 border-b border-[#3D2F2A]/10">
                  <p className="text-xs font-medium text-[#75635D] mb-2">風味層次</p>
                  <p className="text-xs sm:text-sm text-[#3D2F2A]">
                    {product.flavorNotes.join(' · ')}
                  </p>
                  <p className="text-xs text-[#75635D] mt-2 leading-relaxed">
                    嚴選食材：{product.ingredients}
                  </p>
                </div>

                {/* Size Selector */}
                <div className="mb-5">
                  <label className="block text-xs font-medium text-[#75635D] mb-2">
                    選擇蛋糕尺寸
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {product.sizes.map((size, idx) => {
                      const isSelected = idx === selectedSizeIndex;
                      return (
                        <button
                          key={size.label}
                          type="button"
                          onClick={() => setSelectedSizeIndex(idx)}
                          className={`p-3 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63] ${
                            isSelected
                              ? 'bg-[#F7E8E8] border-[#9E5E63] text-[#3D2F2A]'
                              : 'bg-[#FFFFFF] border-[#3D2F2A]/10 text-[#3D2F2A] hover:bg-[#F3ECE4]'
                          }`}
                        >
                          <span className="block text-sm font-medium">{size.label}</span>
                          <span className="block text-[11px] text-[#75635D] mt-0.5">{size.servings}</span>
                          <span className="block text-xs font-semibold text-[#9E5E63] mt-1 tabular-nums">
                            NT$ {size.price.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Gift Note */}
                <div className="mb-6">
                  <label htmlFor="modal-card-note" className="block text-xs font-medium text-[#75635D] mb-1.5">
                    手寫祝福小卡內容（選填，免費附贈）
                  </label>
                  <input
                    id="modal-card-note"
                    type="text"
                    maxLength={40}
                    value={cardNote}
                    onChange={(e) => setCardNote(e.target.value)}
                    placeholder="例如：親愛的生日快樂，願每天都像今天一樣甜"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] placeholder:text-[#75635D]/50 focus:outline-none focus:border-[#9E5E63]"
                  />
                </div>
              </div>

              {/* Quantity & Add CTA */}
              <div className="pt-4 border-t border-[#3D2F2A]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-[#3D2F2A]/15 rounded-lg bg-[#FFFFFF]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-9 h-9 inline-flex items-center justify-center text-[#3D2F2A] hover:bg-[#F3ECE4] rounded-l-lg cursor-pointer"
                      aria-label="減少數量"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="w-9 h-9 inline-flex items-center justify-center text-[#3D2F2A] hover:bg-[#F3ECE4] rounded-r-lg cursor-pointer"
                      aria-label="增加數量"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-right sm:text-left">
                    <span className="block text-[11px] text-[#75635D]">小計金額</span>
                    <span className="text-lg font-semibold text-[#3D2F2A] tabular-nums">
                      NT$ {lineTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF7F2] bg-[#3D2F2A] hover:bg-[#9E5E63] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63]"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>已加入購物袋</span>
                    </>
                  ) : (
                    <span>加入購物袋</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
