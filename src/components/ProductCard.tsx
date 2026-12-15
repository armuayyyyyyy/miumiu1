import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { CakeProduct } from '../types';
import CakeImage from './CakeImage';

interface ProductCardProps {
  product: CakeProduct;
  onSelect: (product: CakeProduct) => void;
  onQuickAdd: (product: CakeProduct) => void;
}

export default function ProductCard({ product, onSelect, onQuickAdd }: ProductCardProps) {
  const startingPrice = product.sizes[0]?.price ?? 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#3D2F2A]/8 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
    >
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE4] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9E5E63]"
        aria-label={`查看 ${product.name} 詳細介紹`}
      >
        <CakeImage
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs text-[#75635D] mb-2">
          <span>{product.categoryLabel}</span>
          {product.featuredTag && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#9E5E63] font-medium">{product.featuredTag}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63] rounded-sm"
        >
          <h3 className="font-serif text-xl font-semibold text-[#3D2F2A] group-hover:text-[#9E5E63] transition-colors leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-[#75635D] italic mt-0.5 mb-3">{product.englishName}</p>
        </button>

        <p className="text-sm text-[#75635D] leading-relaxed mb-5 flex-1">
          {product.shortDescription}
        </p>

        <div className="pt-4 border-t border-[#3D2F2A]/8 flex items-center justify-between gap-3">
          <div>
            <span className="text-xs text-[#75635D] block">{product.sizes[0]?.label} 起</span>
            <span className="text-base font-semibold text-[#3D2F2A] tabular-nums">
              NT$ {startingPrice.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="px-3.5 py-2 text-xs font-medium text-[#3D2F2A] bg-[#F3ECE4] hover:bg-[#E8DDD0] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63]"
            >
              選購規格
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              className="inline-flex items-center justify-center w-9 h-9 text-[#FAF7F2] bg-[#3D2F2A] hover:bg-[#9E5E63] rounded-lg transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63]"
              aria-label={`快速將 ${product.name}（${product.sizes[0]?.label}）加入購物袋`}
              title="快速加入購物袋"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
