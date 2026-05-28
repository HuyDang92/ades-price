import React from "react";
import { MessageSquareText } from "lucide-react";

export function FloatingChat() {
  return (
    <button className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-[#5896FA] to-[#5F84EC] hover:opacity-90 text-white rounded-full shadow-[0_4px_15px_rgba(88,150,250,0.4)] hover:shadow-[0_8px_25px_rgba(88,150,250,0.5)] backdrop-blur-xl border border-white/20 hover:-translate-y-1 transition-all duration-300">
      <MessageSquareText className="w-5 h-5" />
      <span className="font-semibold text-sm drop-shadow-sm">Tư vấn trực tuyến</span>
    </button>
  );
}
