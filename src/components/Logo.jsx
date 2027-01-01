import React from "react";
import { HeartPulse } from "lucide-react";

export default function Logo({ size = 36, showText = true, light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src={`${import.meta.env.BASE_URL}logo-128.png`}
        alt="MedWiki logo"
        width={size}
        height={size}
        className="rounded-lg shadow-sm"
      />
      {showText && (
        <div className="leading-none">
          <span
            className={`font-black text-lg tracking-tight ${
              light ? "text-white" : "text-black dark:text-white"
            }`}
          >
            MED<span className="text-red-600">WIKI</span>
          </span>
          <div
            className={`text-[9px] font-semibold uppercase tracking-[0.18em] mt-0.5 ${
              light ? "text-neutral-400" : "text-neutral-500 dark:text-neutral-400"
            }`}
          >
            Open Medical Encyclopedia
          </div>
        </div>
      )}
    </div>
  );
}
