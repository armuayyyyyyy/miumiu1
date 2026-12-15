import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { CAKE_PRODUCTS } from './data/cakes';
import { CakeCategory, CakeProduct, CartItem, OrderConfirmation } from './types';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CustomCakeSection from './components/CustomCakeSection';
import BrandStorySection from './components/BrandStorySection';
import ContactSection from './components/ContactSection';
import CartCheckoutDrawer from './components/CartCheckoutDrawer';
import Footer from './components/Footer';

const CART_STORAGE_KEY = 'sweet_diary_cart_v1';
const LAST_ORDER_STORAGE_KEY = 'sweet_diary_last_order_v1';

const CATEGORY_TABS: { id: CakeCategory; label: string }[] = [
  { id: 'all', label: '全部款式' },
  { id: 'cream', label: '韓系經典奶油' },
  { id: 'fruit', label: '鮮果鮮奶油' },
  { id: 'tea', label: '茶香大人味' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<CakeProduct | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(() => {
    try {
      const saved = localStorage.getItem(LAST_ORDER_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderConfirmation) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddStandardToCart = ({
    product,
    sizeLabel,
    unitPrice,
    quantity,
    note,
  }: {
    product: CakeProduct;
    sizeLabel: string;
    unitPrice: number;
    quantity: number;
    note?: string;
  }) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.type === 'standard' &&
          item.productId === product.id &&
          item.sizeLabel === sizeLabel &&
          (item.note ?? '') === (note ?? '')
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          cartItemId: `std-${product.id}-${sizeLabel}-${Date.now()}`,
          type: 'standard',
          productId: product.id,
          name: product.name,
          englishName: product.englishName,
          image: product.image,
          sizeLabel,
          unitPrice,
          quantity,
          note,
        },
      ];
    });
    showToast(`已將「${product.name}」加入購物袋`);
  };

  const handleQuickAdd = (product: CakeProduct) => {
    const defaultSize = product.sizes[0];
    if (!defaultSize) return;
    handleAddStandardToCart({
      product,
      sizeLabel: defaultSize.label,
      unitPrice: defaultSize.price,
      quantity: 1,
    });
  };

  const handleAddCustomCake = (item: CartItem) => {
    setCartItems((prev) => [...prev, item]);
    showToast('已將您的專屬客製蛋糕加入購物袋');
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleOrderComplete = (order: OrderConfirmation) => {
    setCartItems([]);
    setLastOrder(order);
    try {
      localStorage.setItem(LAST_ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }
  };

  const filteredProducts =
    activeCategory === 'all'
      ? CAKE_PRODUCTS
      : CAKE_PRODUCTS.filter((p) => p.category === activeCategory);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#3D2F2A]">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection
          onExploreCatalog={() => scrollToSection('catalog')}
          onStartCustom={() => scrollToSection('custom')}
        />

        {/* Signature Cake Catalog */}
        <section id="catalog" className="py-16 sm:py-24 bg-[#FAF7F2]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <p className="text-xs text-[#9E5E63] font-medium tracking-wide mb-2">
                  手作蛋糕系列 · Signature Collection
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2F2A]">
                  本季精選蛋糕目錄
                </h2>
              </div>

              {/* Interactive Category Filter Tabs */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3ECE4] rounded-xl self-start md:self-auto"
                role="tablist"
                aria-label="蛋糕分類篩選"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63] ${
                        isActive
                          ? 'bg-[#FFFFFF] text-[#3D2F2A] shadow-xs'
                          : 'text-[#75635D] hover:text-[#3D2F2A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={(p) => setSelectedProduct(p)}
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>
          </div>
        </section>

        <CustomCakeSection onAddCustomCake={handleAddCustomCake} />

        <BrandStorySection />

        <ContactSection />
      </main>

      <Footer />

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddStandardToCart}
      />

      {/* Slide-over Cart & Checkout Drawer */}
      <CartCheckoutDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        lastOrder={lastOrder}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOrderComplete={handleOrderComplete}
      />

      {/* Subtle Add-to-Cart Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#3D2F2A] text-[#FAF7F2] shadow-lg text-sm"
            role="status"
            aria-live="polite"
          >
            <Check className="w-4 h-4 text-[#F3DCDC] shrink-0" />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsCartOpen(true);
              }}
              className="ml-1 text-xs underline underline-offset-2 text-[#F3DCDC] hover:text-[#FFFFFF] whitespace-nowrap cursor-pointer"
            >
              查看購物袋
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
