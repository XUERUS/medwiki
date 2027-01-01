import React, { useState } from "react";
import { ARTICLES } from "../data/articles";
import { Search, ArrowLeft, Stethoscope, User, BookOpen, CheckCircle2 } from "lucide-react";

export default function DiseaseDirectory() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState("plain");

  const filtered = ARTICLES.filter((a) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.specialty.toLowerCase().includes(q) ||
      a.icd11.toLowerCase().includes(q) ||
      a.mesh.toLowerCase().includes(q)
    );
  });

  const selected = ARTICLES.find((a) => a.id === selectedId);

  if (selected) {
    const sections = mode === "plain" ? selected.plainLanguage : selected.clinical;
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <button
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Disease Directory
        </button>

        <div className="bg-white dark:bg-neutral-950 rounded-2xl border-2 border-black dark:border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-neutral-200 dark:border-neutral-800 pb-6">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-black text-white dark:bg-red-600 text-xs font-bold">
                  {selected.specialty}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-red-600" />
                  {selected.evidenceLevel}
                </span>
                <span className="text-xs font-mono text-neutral-500">
                  ICD-11: {selected.icd11} · MeSH: {selected.mesh}
                </span>
              </div>
              <h1 className="text-3xl font-black">{selected.title}</h1>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {selected.summary}
              </p>
            </div>

            {/* Medical Visual Card */}
            <div className="lg:col-span-4 bg-black text-white rounded-xl p-5 border-2 border-red-600 flex flex-col items-center justify-center text-center">
              <svg
                viewBox="0 0 120 80"
                className="w-28 h-20 text-red-500 mb-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path d="M10 40 H35 L45 15 L58 65 L70 30 L80 40 H110" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="text-xs font-bold uppercase tracking-wider text-red-400">
                {selected.specialty} Diagram
              </div>
              <div className="text-[11px] text-neutral-400 mt-0.5">
                {selected.title} ({selected.icd11})
              </div>
            </div>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <button
              onClick={() => setMode("plain")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm font-semibold transition ${
                mode === "plain"
                  ? "bg-black text-white dark:bg-red-600"
                  : "text-neutral-600 dark:text-neutral-400"
              }`}
            >
              <User className="w-4 h-4" />
              Plain Language
            </button>
            <button
              onClick={() => setMode("clinical")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm font-semibold transition ${
                mode === "clinical"
                  ? "bg-black text-white dark:bg-red-600"
                  : "text-neutral-600 dark:text-neutral-400"
              }`}
            >
              <Stethoscope className="w-4 h-4" />
              Clinical & Pathophysiology
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-5">
              {sections.map((s, i) => (
                <div key={i} className="space-y-1.5">
                  <h2 className="text-lg font-bold border-b border-neutral-200 dark:border-neutral-800 pb-1">
                    {s.heading}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {s.body}
                  </p>
                </div>
              ))}
              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-red-600" />
                  References (Wikipedia / WHO / PubMed)
                </h3>
                <ol className="list-decimal list-inside text-xs space-y-1 text-neutral-600 dark:text-neutral-400">
                  {selected.references.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border-2 border-black dark:border-neutral-800 overflow-hidden">
                <div className="bg-black text-white px-4 py-2.5 font-bold text-sm border-b-2 border-red-600">
                  Clinical Infobox
                </div>
                <dl className="divide-y divide-neutral-200 dark:divide-neutral-800 text-xs sm:text-sm">
                  {Object.entries(selected.infobox).map(([k, v]) => (
                    <div key={k} className="px-4 py-2.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-neutral-500 col-span-1">{k}</dt>
                      <dd className="font-mono col-span-2">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Disease Directory
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Click any disease to view full clinical data, plain-language summary,
            and medical diagram.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter diseases, ICD-11..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((art) => (
          <button
            key={art.id}
            onClick={() => setSelectedId(art.id)}
            className="text-left bg-white dark:bg-neutral-950 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 hover:border-red-600 p-5 transition"
          >
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="px-2 py-0.5 rounded bg-black text-white dark:bg-red-600 font-bold">
                {art.specialty}
              </span>
              <span className="font-mono text-neutral-500">{art.icd11}</span>
            </div>
            <h2 className="font-bold text-lg">{art.title}</h2>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 line-clamp-2">
              {art.summary}
            </p>
            <div className="mt-3 text-xs font-bold text-red-600">
              View Full Data & Diagram →
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
