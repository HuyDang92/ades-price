"use client";

import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "../utils/cn";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const categories = [
   { id: "all", label: "Tất cả", count: 66 },
   { id: "ai", label: "AI & tự động hóa", count: 18 },
   { id: "design", label: "Thiết kế & đồ họa", count: 11 },
   { id: "edu", label: "Học tập & ngôn ngữ", count: 21 },
   { id: "software", label: "Phần mềm bản quyền", count: 9 },
   { id: "ent", label: "Giải trí", count: 4 },
   { id: "cloud", label: "Dung lượng & cloud", count: 3 },
];

export function FilterSection() {
   const [activeCategory, setActiveCategory] = useState("all");
   const [scrolled, setScrolled] = useState(false);

   useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 10);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
   }, []);

   return (
      <div className={cn(
         "py-4 sticky top-0 z-40 backdrop-blur-xl border-b transition-all duration-300",
         scrolled
            ? "bg-white/95 border-slate-200 shadow-[0_4px_24px_0_rgba(88,150,250,0.12)]"
            : "bg-white/60 border-white/80 shadow-none"
      )}>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search and Sort Row */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
               <div className="relative flex-1 group bg-white rounded-3xl border-white/80 shadow-soft">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                     <Search className="h-4 w-4 text-slate-400 group-focus-within:text-[#5896FA] transition-colors" />
                  </div>
                  <Input
                     type="text"
                     className="pl-11 pr-4 h-12 bg-white border border-slate-200 rounded-full text-slate-800 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#5896FA]/30 focus-visible:border-[#5896FA]  text-sm"
                     placeholder="Tìm sản phẩm (ChatGPT, Canva, Netflix...)"
                  />
               </div>

               <div className="shrink-0">
                  <Select defaultValue="az">
                     <SelectTrigger className="w-full sm:w-52 h-12! bg-white! border border-slate-200 rounded-full shadow-soft text-slate-700 text-sm px-5 focus-visible:ring-2 focus-visible:ring-[#5896FA]/30 focus-visible:border-[#5896FA] hover:bg-slate-50! transition-all">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent className="bg-white! border border-slate-200 shadow-soft rounded-xl">
                        <SelectItem value="az">Sắp xếp: Tên A-Z</SelectItem>
                        <SelectItem value="price-asc">Sắp xếp: Giá tăng dần</SelectItem>
                        <SelectItem value="price-desc">Sắp xếp: Giá giảm dần</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap items-center gap-2 pb-3">
               <div className="flex items-center gap-2 text-slate-500 mr-1 shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
               </div>
               {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                     <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={cn(
                           "shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all border backdrop-blur-md",
                           isActive
                              ? "bg-linear-to-r from-[#5896FA] to-[#5F84EC] border-transparent text-white shadow-md shadow-[#5896FA]/30"
                              : "bg-white/60 border-white/80 text-slate-600 hover:bg-white hover:text-[#5896FA] shadow-soft",
                        )}
                     >
                        {cat.label}
                        <span
                           className={cn(
                              "inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[10px] leading-none transition-colors",
                              isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500",
                           )}
                        >
                           {cat.count}
                        </span>
                     </button>
                  );
               })}
            </div>

            {/* Results Summary */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-200/50">
               <div>
                  <h2 className="text-sm font-semibold text-slate-800">66 sản phẩm phù hợp</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Dữ liệu được nhóm theo category và loại sản phẩm.</p>
               </div>
               <button className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5F84EC] hover:text-[#4A6AC2] bg-[#5F84EC]/10 border border-[#5F84EC]/10 hover:bg-[#5F84EC]/20 px-3 py-1.5 rounded-full transition-all backdrop-blur-sm">
                  <X className="w-3.5 h-3.5" />
                  Xóa lọc
               </button>
            </div>
         </div>
      </div>
   );
}
