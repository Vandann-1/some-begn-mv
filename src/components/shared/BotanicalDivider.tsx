import React from "react";

export function BotanicalDivider({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-4 my-10 ${className}`}>
      <div className="h-px flex-1 max-w-[130px] bg-gradient-to-r from-transparent via-[#C96B84]/55 to-[#C96B84]" />
      <div className="flex items-center gap-2 text-[#9E2546]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3C14 7 14 11 12 15C10 11 10 7 12 3Z"
            stroke="#9E2546"
            strokeWidth="1.2"
            fill="#FADCE4"
            fillOpacity="0.7"
          />
          <path
            d="M4 12C8 10 11 11 12 15C8 15 5 14 4 12Z"
            stroke="#9E2546"
            strokeWidth="1.2"
            fill="#F9E6D2"
            fillOpacity="0.8"
          />
          <path
            d="M20 12C16 10 13 11 12 15C16 15 19 14 20 12Z"
            stroke="#9E2546"
            strokeWidth="1.2"
            fill="#F9E6D2"
            fillOpacity="0.8"
          />
          <path d="M12 15V21" stroke="#9E2546" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        {label && (
          <span className="font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8F2442] font-semibold">
            {label}
          </span>
        )}
      </div>
      <div className="h-px flex-1 max-w-[130px] bg-gradient-to-l from-transparent via-[#C96B84]/55 to-[#C96B84]" />
    </div>
  );
}
