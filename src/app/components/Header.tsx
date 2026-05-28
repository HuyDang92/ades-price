import React from "react";
import { ShoppingBag } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-20 flex items-center bg-white/60 backdrop-blur-xl border-b border-white/80 shadow-[0_1px_20px_0_rgba(88,150,250,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#5896FA] to-[#5F84EC] flex items-center justify-center shadow-md">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-slate-900 text-lg tracking-tight">
            ShopTaiKhoan<span className="text-[#5896FA]">VN</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-[#5896FA] transition-colors">Sản phẩm</a>
          <a href="#" className="hover:text-[#5896FA] transition-colors">Hướng dẫn</a>
          <a href="#" className="hover:text-[#5896FA] transition-colors">Liên hệ</a>
          <button className="px-4 py-2 rounded-full bg-gradient-to-r from-[#5896FA] to-[#5F84EC] text-white font-semibold shadow-md hover:opacity-90 transition-all">
            Mua ngay
          </button>
        </nav>
      </div>
    </header>
  );
}
