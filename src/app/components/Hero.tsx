import React from "react";
import { ArrowRight, MessageCircle, Gift, ShieldCheck, Zap } from "lucide-react";

export function Hero() {
   return (
      <section className="relative py-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
               {/* Left Content */}
               <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-4">
                     <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 border border-blue-100 text-[#5F84EC] text-sm font-medium backdrop-blur-md shadow-soft">
                        <span className="flex h-2 w-2 rounded-full bg-[#5896FA] shadow-[0_0_8px_rgba(88,150,250,0.6)]" />
                        Bảng giá full sản phẩm ShopTaiKhoanVN
                     </div>

                     <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] font-heading">
                        Nâng cấp, mua tài khoản <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#5896FA] to-[#5F84EC]">key bản quyền, giá rẻ.</span>
                     </h1>

                     <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                        Check giá sản phẩm hiện tại của shop nhanh chóng và chính xác nhất. Dịch vụ uy tín, bảo hành dài hạn và hỗ trợ tận tâm.
                     </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                     <button className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-full bg-linear-to-r from-[#5896FA] to-[#5F84EC] hover:opacity-90 text-white font-semibold text-lg transition-all shadow-[0_4px_15px_rgba(88,150,250,0.3)] hover:shadow-[0_6px_20px_rgba(88,150,250,0.4)]">
                        Liên hệ mua hàng
                        <ArrowRight className="w-5 h-5" />
                     </button>
                     <button className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-white/90 text-slate-700 font-semibold text-lg transition-all border border-slate-200 shadow-soft">
                        <MessageCircle className="w-5 h-5" />
                        Tham gia cộng đồng
                     </button>
                  </div>

                  <div
                     className="inline-flex items-start sm:items-center gap-3 p-4 bg-white/80 border border-blue-100 max-w-2xl shadow-soft"
                     style={{ borderRadius: 999 }}
                  >
                     <div className="p-2 bg-[#5896FA]/10 text-[#5F84EC] rounded-full shrink-0 border border-[#5896FA]/20">
                        <Gift className="w-5 h-5" />
                     </div>
                     <p className="text-sm text-slate-600 font-medium">
                        Tham gia cộng đồng để nhận <strong className="font-bold text-[#5F84EC]">Voucher 10%</strong> cũng như thông tin khuyến mãi sớm
                        nhất.
                     </p>
                  </div>
               </div>

               {/* Right Content - Stats Card */}
               <div className="lg:col-span-5">
                  <div
                     className="relative bg-white border border-slate-200 shadow-[0_8px_32px_0_rgba(88,150,250,0.10)] p-8 overflow-hidden"
                     style={{ borderRadius: 28 }}
                  >
                     <div className="grid gap-5 relative z-10">
                        <div
                           className="p-6 bg-slate-50 border border-slate-200 shadow-soft flex items-center gap-5 hover:bg-blue-50/50 transition-colors"
                           style={{ borderRadius: 20 }}
                        >
                           <div className="p-4 bg-[#5896FA]/10 text-[#5F84EC] border border-[#5896FA]/20" style={{ borderRadius: 14 }}>
                              <ShieldCheck className="w-8 h-8" />
                           </div>
                           <div>
                              <div className="text-3xl font-extrabold text-slate-900 tracking-tight">66</div>
                              <div className="text-slate-500 font-medium">Sản phẩm chính</div>
                           </div>
                        </div>

                        <div
                           className="p-6 bg-slate-50 border border-slate-200 shadow-soft flex items-center gap-5 hover:bg-blue-50/50 transition-colors"
                           style={{ borderRadius: 20 }}
                        >
                           <div className="p-4 bg-[#5F84EC]/10 text-[#5896FA] border border-[#5F84EC]/20" style={{ borderRadius: 14 }}>
                              <Zap className="w-8 h-8" />
                           </div>
                           <div>
                              <div className="text-3xl font-extrabold text-slate-900 tracking-tight">243</div>
                              <div className="text-slate-500 font-medium">Gói và biến thể</div>
                           </div>
                        </div>
                     </div>

                     <div className="mt-8 pt-6 border-t border-slate-200">
                        <p className="text-center text-sm text-slate-500">Cập nhật liên tục để mang đến những sản phẩm tốt nhất cho bạn.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
}
