"use client";

import { ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "red" | "outline" | "dark";
  className?: string;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "red",
  className = "",
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-300 ease-out cursor-pointer select-none";

  const variantStyles = {
    red: "bg-[#FF1E1E] text-white border-[1.5px] border-[#0A0A0A] hard-shadow hover:bg-[#D9040F]",
    outline:
      "bg-[#F4F2ED] text-[#0A0A0A] border-[1.5px] border-[#0A0A0A] hard-shadow hover:bg-[#0A0A0A] hover:text-[#F4F2ED]",
    dark: "bg-[#0A0A0A] text-[#F4F2ED] border-[1.5px] border-[#0A0A0A] hard-shadow hover:bg-[#FF1E1E] hover:border-[#0A0A0A]",
  };

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="inline-block"
    >
      <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
        {children}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block">
      {content}
    </button>
  );
}
