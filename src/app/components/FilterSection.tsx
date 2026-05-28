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
      <div
         className={cn(
            "py-4 sticky top-0 z-40 transition-all duration-300",
            scrolled
               ? "bg-white/30 backdrop-blur-2xl border-b border-white/60 shadow-[0_4px_32px_rgba(88,150,250,0.15),inset_0_1px_0_rgba(255,255,255,0.9)]"
               : "bg-white/40 backdrop-blur-xl border-b border-white/50 shadow-none",
         )}
      >
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search and Sort Row */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
               <div className="relative flex-1 group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                     <Search className="h-4 w-4 text-slate-400 group-focus-within:text-[#5896FA] transition-colors" />
                  </div>
                  <Input
                     type="text"
                     className="pl-11 pr-4 h-12 border-white/60 rounded-full text-slate-800 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#5896FA]/30 focus-visible:border-[#5896FA]/50 text-sm"
                     style={{
                        background: "rgba(255,255,255,0.55)",
                        backdropFilter: "blur(12px)",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 2px 8px rgba(88,150,250,0.08)",
                     }}
                     placeholder="Tìm sản phẩm (ChatGPT, Canva, Netflix...)"
                  />
               </div>

               <div className="shrink-0">
                  <Select defaultValue="az">
                     <SelectTrigger
                        className="w-full sm:w-52 h-12! border-white/60! rounded-full! text-slate-700 text-sm px-5 focus-visible:ring-2 focus-visible:ring-[#5896FA]/30 transition-all"
                        style={{
                           background: "rgba(255,255,255,0.55)",
                           backdropFilter: "blur(12px)",
                           boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 2px 8px rgba(88,150,250,0.08)",
                        }}
                     >
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent
                        className="border-white/60 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)" }}
                     >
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
                           "shrink-0 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all border",
                           isActive
                              ? "bg-linear-to-r from-[#5896FA] to-[#7C6FEB] border-transparent text-white shadow-[0_4px_16px_rgba(88,150,250,0.4)]"
                              : "border-white/60 text-slate-600 hover:text-[#5896FA]",
                        )}
                        style={
                           !isActive
                              ? {
                                   background: "rgba(255,255,255,0.45)",
                                   backdropFilter: "blur(12px)",
                                   boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)",
                                }
                              : undefined
                        }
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
            <div className="flex items-center justify-between pt-3 border-t border-white/40">
               <div>
                  <h2 className="text-sm font-semibold text-slate-700">66 sản phẩm phù hợp</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Dữ liệu được nhóm theo category và loại sản phẩm.</p>
               </div>
               <button className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5896FA] hover:text-[#4A6AC2] glass px-3 py-1.5 rounded-full transition-all hover:-translate-y-0.5">
                  <X className="w-3.5 h-3.5" />
                  Xóa lọc
               </button>
            </div>
         </div>
      </div>
   );
}
