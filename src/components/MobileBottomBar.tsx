"use client";

import { MessageCircle } from "lucide-react";

export function MobileBottomBar() {
  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
      <div className="grid grid-cols-3 overflow-hidden rounded-full border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F2ED] hard-shadow">
        <a
          href="#catalog"
          className="flex items-center justify-center py-3 text-xs font-bold uppercase tracking-[0.1em] border-r border-[#2A2A2A] active:bg-[#161616]"
        >
          Work
        </a>
        <a
          href="#pricing"
          className="flex items-center justify-center py-3 text-xs font-bold uppercase tracking-[0.1em] border-r border-[#2A2A2A] active:bg-[#161616]"
        >
          Pricing
        </a>
        <a
          href="https://wa.me/919326080536?text=Hi%20KeyDab%2C%20interested%20in%20working%20together"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-[#FF1E1E] py-3 text-xs font-bold uppercase tracking-[0.1em] text-white active:bg-[#D9040F]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
