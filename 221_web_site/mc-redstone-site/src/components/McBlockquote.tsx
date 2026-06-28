import type { ReactNode } from "react";

interface McBlockquoteProps {
  children?: ReactNode;
}

export default function McBlockquote({ children }: McBlockquoteProps) {
  return (
    <div className="mc-quote my-6 rounded p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0 font-pixel text-[10px] text-[#FF6040]"
          style={{ textShadow: "0 0 6px rgba(255,60,20,0.5)" }}>
          !
        </span>
        <div className="text-sm leading-relaxed text-[#B0A898] [&>strong]:text-[#FFE8D8]">
          {children}
        </div>
      </div>
    </div>
  );
}