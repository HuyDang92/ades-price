"use client";

import React from "react";
import { cn } from "../utils/cn";

export interface Package {
  name: string;
  duration: string;
  price: string;
}

export interface ProductData {
  id: string;
  category: string;
  title: string;
  priceRange: {
    min: string;
    max: string;
  };
  packages: Package[];
}

interface ProductCardProps {
  product: ProductData;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <div
      className={cn(
        "glass-strong overflow-hidden hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(88,150,250,0.18)] transition-all duration-300 flex flex-col group",
        className
      )}
      style={{ borderRadius: 22 }}
    >
      {/* Card Header */}
      <div className="p-5 md:p-6 border-b border-white/40" style={{ background: "linear-gradient(145deg, rgba(255,255,255,0.30) 0%, rgba(200,210,240,0.12) 100%)" }}>
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1">
            <div className="inline-flex flex-wrap gap-1.5 mb-3">
              {product.category.split(", ").map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "rgba(88,150,250,0.18)",
                    border: "1px solid rgba(88,150,250,0.30)",
                    color: "#2d5fcc",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-[#5896FA] transition-colors">
              {product.title}
            </h3>
          </div>

          <div
            className="flex flex-col items-start sm:items-end px-4 py-3 shrink-0"
            style={{
              borderRadius: 14,
              background: "linear-gradient(145deg, rgba(88,150,250,0.22) 0%, rgba(88,150,250,0.08) 100%)",
              border: "1px solid rgba(88,150,250,0.30)",
              boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.70), inset 0 -1px 0 rgba(88,150,250,0.15)",
            }}
          >
            <div className="text-[11px] text-slate-500 font-medium mb-0.5">Giá chỉ từ</div>
            <div className="text-lg font-extrabold text-[#4070e0] leading-none mb-1 font-heading">
              {product.priceRange.min}
            </div>
            <div className="text-[11px] text-slate-400">cao nhất {product.priceRange.max}</div>
          </div>
        </div>
      </div>

      {/* Packages List */}
      <div className="flex-1 px-4 pb-4">
        <div className="flex items-center gap-2 px-3 pb-2 pt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/30">
          <span className="flex-1">Gói</span>
          <span className="w-20 text-center">Thời hạn</span>
          <span className="w-24 text-right">Giá</span>
        </div>

        <ul className="mt-1 space-y-0.5">
          {product.packages.map((pkg, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 px-3 py-2.5 text-sm transition-all rounded-xl group/row hover:bg-white/30"
            >
              <span className="flex-1 font-medium text-slate-700 group-hover/row:text-slate-900 transition-colors leading-tight">
                {pkg.name}
              </span>
              <span className="w-20 text-center text-slate-400 whitespace-nowrap text-xs">
                {pkg.duration}
              </span>
              <span className="w-24 text-right font-bold text-slate-700 whitespace-nowrap group-hover/row:text-[#5896FA] transition-colors text-sm">
                {pkg.price}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
