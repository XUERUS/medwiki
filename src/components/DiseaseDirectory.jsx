import React, { useState } from "react";
import { ARTICLES } from "../data/articles";
import {
  Search,
  ArrowLeft,
  Stethoscope,
  User,
  BookOpen,
  CheckCircle2,
  Pill,
  Microscope,
  Loader2,
  Globe,
} from "lucide-react";

export default function DiseaseDirectory() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState("plain");

  // Live Open-Source Library Search (NIH ICD-10-CM + Wikipedia + OpenFDA)
  const [liveResults, setLiveResults] = useState([]);
  const [searchingLive, setSearchingLive] = useState(false);
  const [liveDetail, setLiveDetail] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const filteredLocal = ARTICLES.filter((a) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.specialty.toLowerCase().includes(q) ||
      a.icd11.toLowerCase().includes(q) ||
      a.mesh.toLowerCase().includes(q)
    );
  });

  const searchOpenLibrary = async (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchingLive(true);
    setLiveResults([]);
    try {
      const res = await fetch(
        `https://clinicaltables.nlm.nih.gov/api/icd10cm/v3/search?sf=code,name&terms=${encodeURIComponent(q)}&maxList=18`
      );
      const data = await res.json();
      // data[3] is array of [code, name]
      const items = (data[3] || []).map(([code, name]) => ({
        code,
        name,
      }));
      setLiveResults(items);
    } catch {
      setLiveResults([]);
    } finally {
      setSearchingLive(false);
    }
  };

  const openLiveDisease = async (item) => {
    setLoadingDetail(true);
    setLiveDetail({
      name: item.name,
      code: item.code,
      summary: "Loading medical data from Wikipedia & OpenFDA...",
      image: null,
      medicines: [],
      wikiUrl: null,
    });

    // Clean name for Wikipedia & OpenFDA
    const cleanTerm = item.name.split(",")[0].split("(")[0].trim();

    let summary = "No Wikipedia summary found for this exact term.";
    let image = null;
    let wikiUrl = null;
    let medicines = [];

    try {
      const wikiRes = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanTerm)}`
      );
      if (wikiRes.ok) {
        const w = await wikiRes.json();
        summary = w.extract || summary;
        image = w.originalimage?.source || w.thumbnail?.source || null;
        wikiUrl = w.content_urls?.desktop?.page || null;
      }
    } catch {
      // ignore
    }

    try {
      const fdaRes = await fetch(
        `https://api.fda.gov/drug/label.json?search=indications_and_usage:${encodeURIComponent(cleanTerm)}&limit=4`
      );
      if (fdaRes.ok) {
        const f = await fdaRes.json();
        medicines = (f.results || [])
          .map((r) => ({
            name:
              r.openfda?.generic_name?.[0] ||
              r.openfda?.brand_name?.[0] ||
              "FDA-Listed Medication",
            purpose:
              (r.indications_and_usage?.[0] || "").slice(0, 180) + "...",
          }))
          .filter((m) => m.name);
      }
    } catch {
      // ignore
    }

    setLiveDetail({
      name: item.name,
      code: item.code,
      summary,
      image,
      medicines,
      wikiUrl,
    });
    setLoadingDetail(false);
  };

  // 1. Live Disease Detail View
  if (liveDetail) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <button
          onClick={() => setLiveDetail(null)}
          className="inline-flex items-center gap-2 text-sm font-bold text-black dark:text-white hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Disease Library
        </button>

        <div className="bg-white dark:bg-neutral-950 rounded-2xl border-2 border-black dark:border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-neutral-200 dark:border-neutral-800 pb-6">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-black text-white dark:bg-black dark:bg-white dark:text-black text-xs font-bold">
                  ICD-10-CM: {liveDetail.code}
                </span>
                <span className="text-xs font-semibold text-black dark:text-white uppercase tracking-wider">
                  Live Open-Source Library
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black">
                {liveDetail.name}
              </h1>

              <div className="pt-2">
                <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  What Happened (Overview & Pathophysiology)
                </h2>
                {loadingDetail ? (
                  <div className="flex items-center gap-2 text-sm text-neutral-500">
                    <Loader2 className="w-4 h-4 animate-spin text-black dark:text-white" />
                    Fetching from Wikipedia & OpenFDA...
                  </div>
                ) : (
                  <p className="text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {liveDetail.summary}
                  </p>
                )}
              </div>

              {liveDetail.wikiUrl && (
                <a
                  href={liveDetail.wikiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-black dark:text-white hover:underline"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Read Full Wikipedia Medical Article →
                </a>
              )}
            </div>

            {/* Microscope / Clinical Image */}
            <div className="lg:col-span-5 bg-black text-white rounded-xl p-4 border-2 border-black dark:border-white flex flex-col items-center justify-center text-center">
              {liveDetail.image ? (
                <img
                  src={liveDetail.image}
                  alt={liveDetail.name}
                  className="w-full max-h-60 object-contain rounded-lg bg-white/5"
                />
              ) : (
                <div className="py-10 flex flex-col items-center">
                  <Microscope className="w-12 h-12 text-black dark:text-white mb-2" />
                  <span className="text-xs text-neutral-400">
                    No Wikimedia microscope image available for this code
                  </span>
                </div>
              )}
              <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 mt-2">
                Microscope / Clinical Visual (Wikimedia)
              </div>
            </div>
          </div>

          {/* What Medicine to Keep / Use */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Pill className="w-5 h-5 text-black dark:text-white" />
              What Medicine to Keep / Use (OpenFDA Live Data)
            </h2>
            {liveDetail.medicines.length === 0 ? (
              <p className="text-sm text-neutral-500">
                No direct FDA label match found for "{liveDetail.name}". Consult
                a clinician or search by generic drug name.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {liveDetail.medicines.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
                  >
                    <div className="font-bold text-sm text-black dark:text-white uppercase">
                      {m.name}
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                      {m.purpose}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. Local Curated Disease Detail View
  const selected = ARTICLES.find((a) => a.id === selectedId);
  if (selected) {
    const sections = mode === "plain" ? selected.plainLanguage : selected.clinical;
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <button
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-2 text-sm font-bold text-black dark:text-white hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Disease Library
        </button>

        <div className="bg-white dark:bg-neutral-950 rounded-2xl border-2 border-black dark:border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-neutral-200 dark:border-neutral-800 pb-6">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-black text-white dark:bg-black dark:bg-white dark:text-black text-xs font-bold">
                  {selected.specialty}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded border border-neutral-300 dark:border-neutral-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-black dark:text-white" />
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

            <div className="lg:col-span-4 bg-black text-white rounded-xl p-5 border-2 border-black dark:border-white flex flex-col items-center justify-center text-center">
              <Microscope className="w-12 h-12 text-black dark:text-white mb-2" />
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                {selected.specialty} Visual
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
                  ? "bg-black text-white dark:bg-black dark:bg-white dark:text-black"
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
                  ? "bg-black text-white dark:bg-black dark:bg-white dark:text-black"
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
                  <BookOpen className="w-4 h-4 text-black dark:text-white" />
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
                <div className="bg-black text-white px-4 py-2.5 font-bold text-sm border-b-2 border-black dark:border-white">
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

  // 3. Main Disease Library View
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Global Disease Library
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Search <strong>thousands of diseases</strong> live from{" "}
            <strong>NIH ICD-10-CM</strong>, <strong>Wikipedia</strong>{" "}
            (microscope images & pathophysiology), and{" "}
            <strong>OpenFDA</strong> (medicines).
          </p>
        </div>

        <form onSubmit={searchOpenLibrary} className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any disease (e.g. Malaria, Asthma)..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
            />
          </div>
          <button
            type="submit"
            disabled={searchingLive}
            className="px-4 py-2 rounded-lg bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white text-sm font-bold transition shrink-0"
          >
            {searchingLive ? "Searching..." : "Search All"}
          </button>
        </form>
      </div>

      {/* Live NIH ICD-10-CM Results */}
      {liveResults.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-black dark:text-white">
            Live Open-Source Library Results ({liveResults.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {liveResults.map((item) => (
              <button
                key={item.code}
                onClick={() => openLiveDisease(item)}
                className="text-left bg-white dark:bg-neutral-950 rounded-xl border-2 border-black dark:border-neutral-800 hover:border-black dark:border-white p-4 transition"
              >
                <div className="text-xs font-mono font-bold text-black dark:text-white">
                  ICD-10: {item.code}
                </div>
                <div className="font-bold text-sm mt-1">{item.name}</div>
                <div className="text-xs text-neutral-500 mt-2">
                  Click for microscope image, what happened & medicines →
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Curated MedWiki Diseases */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-500">
          Curated MedWiki Articles ({filteredLocal.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLocal.map((art) => (
            <button
              key={art.id}
              onClick={() => setSelectedId(art.id)}
              className="text-left bg-white dark:bg-neutral-950 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 hover:border-black dark:border-white p-5 transition"
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="px-2 py-0.5 rounded bg-black text-white dark:bg-black dark:bg-white dark:text-black font-bold">
                  {art.specialty}
                </span>
                <span className="font-mono text-neutral-500">{art.icd11}</span>
              </div>
              <h2 className="font-bold text-lg">{art.title}</h2>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 line-clamp-2">
                {art.summary}
              </p>
              <div className="mt-3 text-xs font-bold text-black dark:text-white">
                View Full Data & Visual →
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
