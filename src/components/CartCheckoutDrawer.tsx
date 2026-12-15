import { useState, FormEvent } from 'react';
import {
  X,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Clock,
  CreditCard,
  Loader2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CartItem,
  DeliveryMethod,
  OrderConfirmation,
  PaymentMethod,
  PickupDetails,
} from '../types';
import { PICKUP_TIME_SLOTS } from '../data/cakes';
import CakeImage from './CakeImage';

interface CartCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  lastOrder: OrderConfirmation | null;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onOrderComplete: (order: OrderConfirmation) => void;
}

type DrawerStep = 'cart' | 'schedule' | 'confirmed';

function getDefaultPickupDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().split('T')[0];
}

function getMinPickupDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function CartCheckoutDrawer({
  isOpen,
  onClose,
  items,
  lastOrder,
  onUpdateQuantity,
  onRemoveItem,
  onOrderComplete,
}: CartCheckoutDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderConfirmation | null>(null);
  const [formError, setFormError] = useState('');

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [pickupDate, setPickupDate] = useState<string>(getDefaultPickupDate);
  const [pickupTime, setPickupTime] = useState<string>(PICKUP_TIME_SLOTS[1]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [address, setAddress] = useState('');
  const [orderNote, setOrderNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const freeDeliveryThreshold = 2500;
  const deliveryFee =
    deliveryMethod === 'delivery' && subtotal > 0 && subtotal < freeDeliveryThreshold ? 180 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    setFormError('');
    onClose();
  };

  const handleProceedToSchedule = () => {
    if (items.length === 0) return;
    setFormError('');
    setStep('schedule');
  };

  const handleSimulateCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('請填寫訂購人姓名與聯絡手機號碼。');
      return;
    }
    if (deliveryMethod === 'delivery' && !address.trim()) {
      setFormError('選擇低溫宅配時，請填寫完整收件地址。');
      return;
    }
    if (!pickupDate) {
      setFormError('請選擇預計取貨或配送日期。');
      return;
    }

    setFormError('');
    setIsProcessing(true);

    setTimeout(() => {
      const now = new Date();
      const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const pickup: PickupDetails = {
        deliveryMethod,
        pickupDate,
        pickupTime,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        address: address.trim(),
        orderNote: orderNote.trim(),
        paymentMethod,
      };

      const order: OrderConfirmation = {
        orderNumber: `SD-${dateStr}-${randomSuffix}`,
        createdAt: now.toLocaleString('zh-TW', { hour12: false }),
        items: [...items],
        subtotal,
        deliveryFee,
        total: grandTotal,
        pickup,
      };

      setIsProcessing(false);
      setConfirmedOrder(order);
      setStep('confirmed');
      onOrderComplete(order);
    }, 650);
  };

  const viewSavedOrder = () => {
    if (!lastOrder) return;
    setConfirmedOrder(lastOrder);
    setStep('confirmed');
  };

  const paymentLabelMap: Record<PaymentMethod, string> = {
    credit_card: '信用卡線上模擬付款',
    line_pay: 'LINE Pay 模擬支付',
    store_pay: '門市取貨付款',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#3D2F2A]/35 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="購物袋與線上訂購結帳"
            className="relative z-10 w-full max-w-lg bg-[#FAF7F2] h-full flex flex-col border-l border-[#3D2F2A]/10 shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[#3D2F2A]/10 flex items-center justify-between gap-4 bg-[#FAF7F2]">
              <div className="flex items-center gap-2">
                {step === 'schedule' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="p-1.5 -ml-1.5 rounded-lg text-[#3D2F2A] hover:bg-[#F3ECE4] cursor-pointer"
                    aria-label="返回購物袋"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <h2 className="font-serif text-xl font-semibold text-[#3D2F2A]">
                  {step === 'cart' && '我的甜蜜購物袋'}
                  {step === 'schedule' && '線上訂購與取貨預約'}
                  {step === 'confirmed' && '訂單確認收據'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#3D2F2A] hover:bg-[#F3ECE4] transition-colors cursor-pointer"
                aria-label="關閉購物袋側邊欄"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {/* STEP 1: CART */}
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-16">
                      <div className="w-14 h-14 rounded-full bg-[#F3ECE4] flex items-center justify-center mb-4">
                        <ShoppingBag className="w-6 h-6 text-[#9E5E63] stroke-[1.5]" />
                      </div>
                      <p className="font-serif text-xl font-semibold text-[#3D2F2A] mb-2">
                        購物袋目前是空的
                      </p>
                      <p className="text-sm text-[#75635D] max-w-xs leading-relaxed mb-6">
                        挑選一款每日新鮮烘焙的韓系鮮奶油蛋糕，或前往客製您的專屬祝福吧。
                      </p>
                      <div className="flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={handleClose}
                          className="px-5 py-2.5 text-sm font-medium text-[#FAF7F2] bg-[#3D2F2A] hover:bg-[#9E5E63] rounded-lg transition-colors cursor-pointer"
                        >
                          前往選購蛋糕
                        </button>
                        {lastOrder && (
                          <button
                            type="button"
                            onClick={viewSavedOrder}
                            className="px-5 py-2.5 text-sm font-medium text-[#3D2F2A] bg-[#F3ECE4] hover:bg-[#E8DDD0] rounded-lg transition-colors cursor-pointer"
                          >
                            查看最近一筆訂單
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item) => (
                        <div
                          key={item.cartItemId}
                          className="p-4 rounded-xl bg-[#FFFFFF] border border-[#3D2F2A]/8 flex gap-4"
                        >
                          {item.image ? (
                            <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F3ECE4] shrink-0">
                              <CakeImage
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ) : (
                            <div
                              className="w-20 h-20 rounded-lg border border-[#3D2F2A]/10 flex flex-col items-center justify-center p-2 text-center shrink-0"
                              style={{ backgroundColor: item.customDetails?.frostingHex ?? '#F7E8E8' }}
                            >
                              <span className="text-[10px] text-[#75635D] mb-0.5">專屬客製</span>
                              <span className="font-serif italic text-[11px] font-semibold text-[#3D2F2A] line-clamp-2">
                                {item.customDetails?.blessingText}
                              </span>
                            </div>
                          )}

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-serif text-base font-semibold text-[#3D2F2A] leading-snug">
                                  {item.name}
                                </h3>
                                <p className="text-xs text-[#75635D] mt-0.5">{item.sizeLabel}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.cartItemId)}
                                className="p-1 text-[#75635D] hover:text-[#9E5E63] transition-colors cursor-pointer"
                                aria-label={`移除 ${item.name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {item.customDetails && (
                              <div className="mt-1.5 text-[11px] text-[#75635D] space-y-0.5">
                                <p>
                                  {item.customDetails.spongeLabel} · {item.customDetails.fillingLabel}
                                </p>
                                <p>
                                  色調：{item.customDetails.frostingLabel} · 祝福：「{item.customDetails.blessingText}」
                                </p>
                              </div>
                            )}

                            {item.note && (
                              <p className="mt-1.5 text-[11px] text-[#9E5E63]">
                                小卡祝福：{item.note}
                              </p>
                            )}

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center border border-[#3D2F2A]/12 rounded-md bg-[#FAF7F2]">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                                  className="w-7 h-7 inline-flex items-center justify-center text-[#3D2F2A] hover:bg-[#F3ECE4] rounded-l-md cursor-pointer"
                                  aria-label="減少數量"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-7 text-center text-xs font-medium tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                                  className="w-7 h-7 inline-flex items-center justify-center text-[#3D2F2A] hover:bg-[#F3ECE4] rounded-r-md cursor-pointer"
                                  aria-label="增加數量"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <span className="text-sm font-semibold text-[#3D2F2A] tabular-nums">
                                NT$ {(item.unitPrice * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}

                      <div className="p-4 rounded-xl bg-[#F3ECE4]/80 text-xs text-[#75635D] leading-relaxed">
                        每筆訂單皆免費附贈金色質感餐盤叉組、單支極簡蠟燭與專屬保冷提袋（滿 NT$ 2,500 享雙北低溫專車免運）。
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* STEP 2: PICKUP SCHEDULE & CONTACT FORM */}
              {step === 'schedule' && (
                <form id="checkout-form" onSubmit={handleSimulateCheckout} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#3D2F2A] mb-2">
                      取貨方式
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('pickup')}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          deliveryMethod === 'pickup'
                            ? 'bg-[#F7E8E8] border-[#9E5E63] text-[#3D2F2A]'
                            : 'bg-[#FFFFFF] border-[#3D2F2A]/10 text-[#75635D]'
                        }`}
                      >
                        <span className="block text-sm font-medium text-[#3D2F2A]">大安門市自取</span>
                        <span className="block text-[11px] mt-0.5">免運費 · 現場確認外觀</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('delivery')}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          deliveryMethod === 'delivery'
                            ? 'bg-[#F7E8E8] border-[#9E5E63] text-[#3D2F2A]'
                            : 'bg-[#FFFFFF] border-[#3D2F2A]/10 text-[#75635D]'
                        }`}
                      >
                        <span className="block text-sm font-medium text-[#3D2F2A]">雙北專車低溫配送</span>
                        <span className="block text-[11px] mt-0.5 tabular-nums">
                          {subtotal >= freeDeliveryThreshold ? '已達免運門檻' : '運費 NT$ 180'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pickup-date" className="flex items-center gap-1.5 text-xs font-semibold text-[#3D2F2A] mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#9E5E63]" />
                        <span>{deliveryMethod === 'pickup' ? '取貨日期 *' : '配送日期 *'}</span>
                      </label>
                      <input
                        id="pickup-date"
                        type="date"
                        required
                        min={getMinPickupDate()}
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] focus:outline-none focus:border-[#9E5E63]"
                      />
                    </div>
                    <div>
                      <label htmlFor="pickup-time" className="flex items-center gap-1.5 text-xs font-semibold text-[#3D2F2A] mb-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#9E5E63]" />
                        <span>期望時段 *</span>
                      </label>
                      <select
                        id="pickup-time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] focus:outline-none focus:border-[#9E5E63]"
                      >
                        {PICKUP_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3.5 pt-2 border-t border-[#3D2F2A]/8">
                    <p className="text-xs font-semibold text-[#3D2F2A]">訂購人聯絡資料</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="order-name" className="block text-xs text-[#75635D] mb-1">
                          訂購人姓名 *
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="請輸入姓名"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] focus:outline-none focus:border-[#9E5E63]"
                        />
                      </div>
                      <div>
                        <label htmlFor="order-phone" className="block text-xs text-[#75635D] mb-1">
                          手機號碼 *
                        </label>
                        <input
                          id="order-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="0912-345-678"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] focus:outline-none focus:border-[#9E5E63]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="order-email" className="block text-xs text-[#75635D] mb-1">
                        電子信箱（接收取貨通知）
                      </label>
                      <input
                        id="order-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="example@email.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] focus:outline-none focus:border-[#9E5E63]"
                      />
                    </div>

                    {deliveryMethod === 'delivery' && (
                      <div>
                        <label htmlFor="order-address" className="block text-xs text-[#75635D] mb-1">
                          雙北低溫配送地址 *
                        </label>
                        <input
                          id="order-address"
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="請輸入台北市或新北市完整地址"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] focus:outline-none focus:border-[#9E5E63]"
                        />
                      </div>
                    )}

                    <div>
                      <label htmlFor="order-note" className="block text-xs text-[#75635D] mb-1">
                        訂單備註（蠟燭需求 / 特殊事項）
                      </label>
                      <input
                        id="order-note"
                        type="text"
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        placeholder="例如：需要數字蠟燭或金色細蠟燭"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] focus:outline-none focus:border-[#9E5E63]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#3D2F2A]/8">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#3D2F2A] mb-2.5">
                      <CreditCard className="w-3.5 h-3.5 text-[#9E5E63]" />
                      <span>模擬結帳付款方式</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'credit_card', label: '信用卡模擬付款' },
                          { id: 'line_pay', label: 'LINE Pay 模擬' },
                          { id: 'store_pay', label: '門市取貨付款' },
                        ] as const
                      ).map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                            paymentMethod === method.id
                              ? 'bg-[#F7E8E8] border-[#9E5E63] text-[#3D2F2A]'
                              : 'bg-[#FFFFFF] border-[#3D2F2A]/10 text-[#75635D]'
                          }`}
                        >
                          {method.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs text-[#9E5E63] bg-[#F7E8E8] px-3.5 py-2.5 rounded-lg">
                      {formError}
                    </p>
                  )}
                </form>
              )}

              {/* STEP 3: CONFIRMED RECEIPT */}
              {step === 'confirmed' && confirmedOrder && (
                <div className="space-y-5">
                  <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#3D2F2A]/10 text-center">
                    <CheckCircle2 className="w-10 h-10 text-[#9E5E63] mx-auto mb-3 stroke-[1.5]" />
                    <p className="text-xs text-[#9E5E63] font-medium mb-1">模擬結帳完成 · 訂單已成立</p>
                    <h3 className="font-serif text-2xl font-semibold text-[#3D2F2A]">
                      感謝您的訂購，{confirmedOrder.pickup.customerName}
                    </h3>
                    <p className="text-xs text-[#75635D] mt-2 tabular-nums">
                      訂單編號：{confirmedOrder.orderNumber}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#3D2F2A]/8 space-y-3 text-sm">
                    <h4 className="font-serif text-base font-semibold text-[#3D2F2A] border-b border-[#3D2F2A]/8 pb-2">
                      取貨與聯絡資訊
                    </h4>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#75635D]">領取方式</span>
                      <span className="font-medium text-[#3D2F2A]">
                        {confirmedOrder.pickup.deliveryMethod === 'pickup'
                          ? '大安概念門市自取'
                          : '雙北專車低溫宅配'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#75635D]">預約日期與時段</span>
                      <span className="font-medium text-[#3D2F2A] tabular-nums">
                        {confirmedOrder.pickup.pickupDate} · {confirmedOrder.pickup.pickupTime}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#75635D]">聯絡手機</span>
                      <span className="font-medium text-[#3D2F2A] tabular-nums">
                        {confirmedOrder.pickup.customerPhone}
                      </span>
                    </div>
                    {confirmedOrder.pickup.deliveryMethod === 'delivery' && (
                      <div className="flex justify-between gap-4">
                        <span className="text-[#75635D] shrink-0">配送地址</span>
                        <span className="font-medium text-[#3D2F2A] text-right">
                          {confirmedOrder.pickup.address}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between gap-4">
                      <span className="text-[#75635D]">付款方式</span>
                      <span className="font-medium text-[#3D2F2A]">
                        {paymentLabelMap[confirmedOrder.pickup.paymentMethod]}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#3D2F2A]/8 space-y-3 text-sm">
                    <h4 className="font-serif text-base font-semibold text-[#3D2F2A] border-b border-[#3D2F2A]/8 pb-2">
                      訂購蛋糕明細
                    </h4>
                    {confirmedOrder.items.map((item) => (
                      <div key={item.cartItemId} className="flex justify-between gap-3 py-1">
                        <div>
                          <p className="font-medium text-[#3D2F2A]">
                            {item.name} × {item.quantity}
                          </p>
                          <p className="text-xs text-[#75635D]">
                            {item.sizeLabel}
                            {item.customDetails ? ` · 祝福「${item.customDetails.blessingText}」` : ''}
                          </p>
                        </div>
                        <span className="font-medium text-[#3D2F2A] tabular-nums shrink-0">
                          NT$ {(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}

                    <div className="pt-3 border-t border-[#3D2F2A]/10 space-y-1.5">
                      <div className="flex justify-between text-xs text-[#75635D]">
                        <span>商品小計</span>
                        <span className="tabular-nums">NT$ {confirmedOrder.subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs text-[#75635D]">
                        <span>低溫運費</span>
                        <span className="tabular-nums">
                          {confirmedOrder.deliveryFee === 0 ? '免運費' : `NT$ ${confirmedOrder.deliveryFee}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-base font-semibold text-[#3D2F2A] pt-1">
                        <span>訂單總金額</span>
                        <span className="text-[#9E5E63] tabular-nums">
                          NT$ {confirmedOrder.total.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {step === 'cart' && items.length > 0 && (
              <div className="p-6 border-t border-[#3D2F2A]/10 bg-[#FAF7F2] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#75635D]">購物袋金額小計</span>
                  <span className="text-xl font-semibold text-[#3D2F2A] tabular-nums">
                    NT$ {subtotal.toLocaleString()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleProceedToSchedule}
                  className="w-full py-3.5 text-sm font-medium text-[#FAF7F2] bg-[#9E5E63] hover:bg-[#874C51] rounded-lg transition-colors cursor-pointer"
                >
                  前往預約取貨與結帳
                </button>
              </div>
            )}

            {step === 'schedule' && (
              <div className="p-6 border-t border-[#3D2F2A]/10 bg-[#FAF7F2] space-y-3">
                <div className="space-y-1 text-xs text-[#75635D]">
                  <div className="flex justify-between">
                    <span>商品小計</span>
                    <span className="tabular-nums">NT$ {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>配送費用</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'NT$ 0' : `NT$ ${deliveryFee}`}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#3D2F2A]/8">
                  <span className="text-sm font-medium text-[#3D2F2A]">應付總金額</span>
                  <span className="text-xl font-semibold text-[#9E5E63] tabular-nums">
                    NT$ {grandTotal.toLocaleString()}
                  </span>
                </div>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isProcessing}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 text-sm font-medium text-[#FAF7F2] bg-[#3D2F2A] hover:bg-[#9E5E63] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>正在確認訂單與模擬付款...</span>
                    </>
                  ) : (
                    <span>確認送出訂單並模擬結帳</span>
                  )}
                </button>
              </div>
            )}

            {step === 'confirmed' && (
              <div className="p-6 border-t border-[#3D2F2A]/10 bg-[#FAF7F2]">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3.5 text-sm font-medium text-[#FAF7F2] bg-[#3D2F2A] hover:bg-[#9E5E63] rounded-lg transition-colors cursor-pointer"
                >
                  完成並繼續瀏覽甜蜜日記
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
