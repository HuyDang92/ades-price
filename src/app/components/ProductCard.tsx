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
        "bg-white border border-slate-200 shadow-soft overflow-hidden hover:shadow-[0_8px_30px_0_rgba(88,150,250,0.15)] hover:border-blue-200 transition-all duration-300 flex flex-col group",
        className
      )}
      style={{ borderRadius: 20 }}
    >
      {/* Card Header */}
      <div className="p-5 md:p-6 border-b border-slate-100 bg-slate-50/60">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1">
            <div className="inline-flex flex-wrap gap-1.5 mb-3">
              {product.category.split(", ").map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-[#5896FA]/10 text-[#5F84EC] text-xs font-medium border border-[#5896FA]/20"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-[#5896FA] transition-colors">
              {product.title}
            </h3>
          </div>

          <div
            className="flex flex-col items-start sm:items-end bg-[#5F84EC]/5 px-3.5 py-2.5 border border-[#5F84EC]/15 shrink-0"
            style={{ borderRadius: 14 }}
          >
            <div className="text-xs text-slate-500 font-medium mb-0.5">Giá chỉ từ</div>
            <div className="text-lg font-bold text-[#5F84EC] leading-none mb-1">
              {product.priceRange.min}
            </div>
            <div className="text-xs text-slate-400">cao nhất {product.priceRange.max}</div>
          </div>
        </div>
      </div>

      {/* Packages List */}
      <div className="flex-1 px-4 pb-4">
        <div className="flex items-center gap-2 px-3 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-100">
          <span className="flex-1">Gói</span>
          <span className="w-20 text-center">Thời hạn</span>
          <span className="w-24 text-right">Giá</span>
        </div>

        <ul className="mt-1 space-y-0.5">
          {product.packages.map((pkg, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 px-3 py-2.5 text-sm transition-colors hover:bg-[#5896FA]/5 group/row"
              style={{ borderRadius: 10 }}
            >
              <span className="flex-1 font-medium text-slate-700 group-hover/row:text-slate-900 transition-colors leading-tight">
                {pkg.name}
              </span>
              <span className="w-20 text-center text-slate-500 whitespace-nowrap text-xs">
                {pkg.duration}
              </span>
              <span className="w-24 text-right font-semibold text-slate-800 whitespace-nowrap group-hover/row:text-[#5F84EC] transition-colors">
                {pkg.price}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
