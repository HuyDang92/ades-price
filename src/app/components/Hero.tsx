"use client";

import React from "react";
import { ArrowRight, MessageCircle, Gift, ShieldCheck, Zap } from "lucide-react";

export function Hero() {
   return (
      <section className="relative py-14">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
               {/* Left Content */}
               <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-5">
                     <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-[#3D6FDB] text-sm font-semibold">
                        <span className="flex h-2 w-2 rounded-full bg-[#5896FA] shadow-[0_0_8px_rgba(88,150,250,0.8)]" />
                        Bảng giá full sản phẩm ShopTaiKhoanVN
                     </div>

                     <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight leading-[1.1] font-heading">
                        Nâng cấp, mua tài khoản <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#5896FA] to-[#7C6FEB]">
                           key bản quyền, giá rẻ.
                        </span>
                     </h1>

                     <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                        Check giá sản phẩm hiện tại của shop nhanh chóng và chính xác nhất. Dịch vụ uy tín, bảo hành dài hạn và hỗ trợ tận tâm.
                     </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                     <button className="inline-flex justify-center items-center gap-2 px-8 py-3.5 rounded-full bg-linear-to-r from-[#5896FA] to-[#7C6FEB] hover:opacity-90 text-white font-semibold text-base transition-all shadow-[0_4px_20px_rgba(88,150,250,0.45)] hover:-translate-y-0.5">
                        Liên hệ mua hàng
                        <ArrowRight className="w-4 h-4" />
                     </button>
                     <button className="inline-flex justify-center items-center gap-2 px-8 py-3.5 rounded-full glass text-slate-700 font-semibold text-base transition-all hover:-translate-y-0.5">
                        <MessageCircle className="w-4 h-4" />
                        Tham gia cộng đồng
                     </button>
                  </div>

                  <div className="inline-flex items-center gap-3 p-4 glass max-w-xl" style={{ borderRadius: 999 }}>
                     <div className="p-2 bg-[#5896FA]/15 text-[#5896FA] rounded-full shrink-0 border border-[#5896FA]/20">
                        <Gift className="w-4 h-4" />
                     </div>
                     <p className="text-sm text-slate-600 font-medium">
                        Tham gia cộng đồng để nhận <strong className="font-bold text-[#5F84EC]">Voucher 10%</strong> cũng như thông tin khuyến mãi sớm nhất.
                     </p>
                  </div>
               </div>

               {/* Right Content - Stats Card */}
               <div className="lg:col-span-5">
                  <div className="glass-strong p-8 overflow-hidden" style={{ borderRadius: 28 }}>
                     <div className="grid gap-4">
                        <div className="glass p-5 flex items-center gap-5 hover:-translate-y-1 transition-all duration-300 cursor-default" style={{ borderRadius: 20 }}>
                           <div className="p-3.5 text-[#5896FA]" style={{
                              borderRadius: 14,
                              background: "rgba(88,150,250,0.18)",
                              border: "1px solid rgba(88,150,250,0.25)",
                           }}>
                              <ShieldCheck className="w-7 h-7" />
                           </div>
                           <div>
                              <div className="text-3xl font-extrabold text-slate-800 tracking-tight font-heading">66</div>
                              <div className="text-slate-500 text-sm font-medium">Sản phẩm chính</div>
                           </div>
                        </div>

                        <div className="glass p-5 flex items-center gap-5 hover:-translate-y-1 transition-all duration-300 cursor-default" style={{ borderRadius: 20 }}>
                           <div className="p-3.5 text-[#7C6FEB]" style={{
                              borderRadius: 14,
                              background: "rgba(124,111,235,0.18)",
                              border: "1px solid rgba(124,111,235,0.25)",
                           }}>
                              <Zap className="w-7 h-7" />
                           </div>
                           <div>
                              <div className="text-3xl font-extrabold text-slate-800 tracking-tight font-heading">243</div>
                              <div className="text-slate-500 text-sm font-medium">Gói và biến thể</div>
                           </div>
                        </div>
                     </div>

                     <div className="mt-6 pt-5 border-t border-white/30">
                        <p className="text-center text-xs text-slate-500">Cập nhật liên tục để mang đến những sản phẩm tốt nhất cho bạn.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
