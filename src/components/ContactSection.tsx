import { useState, FormEvent } from 'react';
import { MapPin, Clock, Phone, Mail, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('客製蛋糕與企業禮盒洽詢');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F3ECE4]/55 border-t border-[#3D2F2A]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Store Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#9E5E63] font-medium tracking-wide mb-2">
                聯絡我們 · Atelier & Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3D2F2A] mb-4">
                預約一杯午茶，或談一場浪漫驚喜
              </h2>
              <p className="text-sm sm:text-base text-[#75635D] leading-relaxed mb-8">
                無論是雙層婚禮慶典蛋糕、企業午茶點心，或是對口味過敏原有任何疑問，都歡迎與我們的甜點顧問聯繫。
              </p>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#9E5E63] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#3D2F2A]">大安概念取貨門市</p>
                    <p className="text-[#75635D]">台北市大安區敦化南路一段 161 巷 28 號 1 樓</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#9E5E63] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#3D2F2A]">營業時間與取貨時段</p>
                    <p className="text-[#75635D]">週二至週日 12:00 – 20:00（每週一公休）</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#9E5E63] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#3D2F2A]">門市專線</p>
                    <p className="text-[#75635D] tabular-nums">(02) 2771-8520</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#9E5E63] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#3D2F2A]">客服信箱與社群</p>
                    <p className="text-[#75635D]">hello@sweetdiary.tw · IG @sweetdiary.patisserie</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] rounded-2xl border border-[#3D2F2A]/8 p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#9E5E63] mx-auto stroke-[1.5]" />
                <h3 className="font-serif text-2xl font-semibold text-[#3D2F2A]">
                  已收到您的甜蜜訊息
                </h3>
                <p className="text-sm text-[#75635D] max-w-md mx-auto leading-relaxed">
                  感謝您的來信，甜蜜日記的甜點顧問將於營業時間內盡快透過您留下的聯絡方式與您回覆。
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center px-5 py-2.5 text-xs font-medium text-[#3D2F2A] bg-[#F3ECE4] hover:bg-[#E8DDD0] rounded-lg transition-colors cursor-pointer"
                >
                  傳送另一則訊息
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-serif text-xl font-semibold text-[#3D2F2A]">
                  線上留言諮詢
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#75635D] mb-1.5">
                      您的稱呼 *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="例如：林小姐"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] placeholder:text-[#75635D]/50 focus:outline-none focus:border-[#9E5E63]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-info" className="block text-xs font-medium text-[#75635D] mb-1.5">
                      聯絡電話或電子信箱 *
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="0912-345-678 或 email"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] placeholder:text-[#75635D]/50 focus:outline-none focus:border-[#9E5E63]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-[#75635D] mb-1.5">
                    諮詢項目
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] focus:outline-none focus:border-[#9E5E63]"
                  >
                    <option value="客製蛋糕與企業禮盒洽詢">客製蛋糕與企業禮盒洽詢</option>
                    <option value="訂單取貨時間變更">訂單取貨時間變更</option>
                    <option value="婚禮 / 派對雙層蛋糕預約">婚禮 / 派對雙層蛋糕預約</option>
                    <option value="食材過敏原與保存方式詢問">食材過敏原與保存方式詢問</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#75635D] mb-1.5">
                    留言內容 *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="請告訴我們您的需求、預計取貨日期或想法..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#3D2F2A]/12 rounded-lg text-[#3D2F2A] placeholder:text-[#75635D]/50 focus:outline-none focus:border-[#9E5E63] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#FAF7F2] bg-[#3D2F2A] hover:bg-[#9E5E63] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E5E63]"
                >
                  送出諮詢訊息
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
