import React from "react";
import logoImg from "../assets/logo.png";

// Official MedWiki logo. Imported from src/assets so Vite resolves the correct
// path on every host (local dev, Arena preview, and GitHub Pages "/medwiki/").
export const LOGO_SRC = logoImg;

export default function Logo({ size = 36, showText = true, light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src={logoImg}
        alt="MedWiki logo"
        width={size}
        height={size}
        className="rounded-lg shadow-sm shrink-0"
        style={{ width: size, height: size }}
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
