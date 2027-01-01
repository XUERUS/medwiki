import React, { useState, useEffect } from "react";
import {
  Search,
  Baby,
  Activity,
  ArrowRight,
  BookOpen,
  BarChart3,
  Users,
  Sparkles,
  Globe,
  FolderKanban,
  Database,
  Download,
} from "lucide-react";
import { ARTICLES, SPECIALTIES } from "../data/articles";
import {
  DOWNLOADED_DATASETS,
  FREE_MEDICAL_APIS,
} from "../data/globalHealthData";

const BIRTHS_PER_SEC = 4.28;
const DEATHS_PER_SEC = 1.93;

function getSecondsSinceMidnightUTC() {
  const now = new Date();
  return (
    now.getUTCHours() * 3600 +
    now.getUTCMinutes() * 60 +
    now.getUTCSeconds() +
    now.getUTCMilliseconds() / 1000
  );
}

export default function LandingPage({
  onSearchSubmit,
  onSelectArticle,
  onSelectCategory,
  onNavigate,
}) {
  const [heroQuery, setHeroQuery] = useState("");
  const [elapsedSec, setElapsedSec] = useState(getSecondsSinceMidnightUTC);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSec(getSecondsSinceMidnightUTC());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const birthsToday = Math.floor(elapsedSec * BIRTHS_PER_SEC);
  const deathsToday = Math.floor(elapsedSec * DEATHS_PER_SEC);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit(heroQuery);
  };

  const categories = SPECIALTIES.filter((s) => s !== "All");

  return (
    <div className="space-y-12 pb-14 bg-white dark:bg-black text-black dark:text-white">
      {/* Hero Section: Black, White & Red */}
      <section className="bg-black text-white py-16 sm:py-22 px-4 sm:px-6 border-b-4 border-red-600">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/15 border border-red-600 text-red-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            Open-Source · AI & Search Optimized · CC BY-SA 4.0
          </div>

          <div className="flex items-center justify-center gap-4">
            <img
              src="/logo.png"
              alt="MedWiki — Open Medical Encyclopedia"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl shadow-2xl ring-2 ring-red-600/50"
            />
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none">
              MED<span className="text-red-600">WIKI</span>
            </h1>
          </div>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-neutral-300">
            The Free, Open-Source Medical Wikipedia. Dual-audience articles (
            <strong className="text-white">Plain Language</strong> &{" "}
            <strong className="text-white">Clinical</strong>), live global birth
            & death rates, and free public health datasets.
          </p>

          {/* Hero Search */}
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-2 pt-2"
          >
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Search any disease, drug, ICD-11, or MeSH code..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-black text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm sm:text-base transition inline-flex items-center justify-center gap-2"
            >
              Search Wiki
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex flex-wrap justify-center gap-3 pt-2 text-xs">
            <button
              onClick={() => onNavigate("encyclopedia")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-red-600 transition"
            >
              <BookOpen className="w-4 h-4 text-red-500" />
              Browse Encyclopedia
            </button>
            <button
              onClick={() => onNavigate("data")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-red-600 transition"
            >
              <BarChart3 className="w-4 h-4 text-red-500" />
              Global Data & APIs
            </button>
            <button
              onClick={() => onNavigate("contribute")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-red-600 transition"
            >
              <Users className="w-4 h-4 text-red-500" />
              Everyone Can Help
            </button>
          </div>
        </div>
      </section>

      {/* Live Global Birth & Death Rate Counters */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Live Birth Rate */}
          <div className="bg-white dark:bg-neutral-950 rounded-2xl border-2 border-black dark:border-neutral-800 p-6 shadow-lg flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black dark:text-white">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                Live Global Births Today (UTC)
              </div>
              <div className="text-3xl sm:text-4xl font-black font-mono mt-2">
                {birthsToday.toLocaleString()}
              </div>
              <div className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5">
                Rate: <strong className="text-red-600">16.97</strong> births /
                1,000 people (~4.28/sec · UN WPP)
              </div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center shrink-0">
              <Baby className="w-7 h-7 text-red-500" />
            </div>
          </div>

          {/* Live Death Rate */}
          <div className="bg-black text-white rounded-2xl border-2 border-red-600 p-6 shadow-lg flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                Live Global Deaths Today (UTC)
              </div>
              <div className="text-3xl sm:text-4xl font-black font-mono mt-2">
                {deathsToday.toLocaleString()}
              </div>
              <div className="text-xs text-neutral-300 mt-1.5">
                Rate: <strong className="text-red-500">7.7</strong> deaths /
                1,000 people (~1.93/sec · WHO)
              </div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0">
              <Activity className="w-7 h-7" />
            </div>
          </div>
        </div>
      </section>

      {/* Section Categories */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
        <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
          <FolderKanban className="w-5 h-5 text-red-600" />
          Medical Section Categories
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.map((cat) => {
            const count = ARTICLES.filter((a) => a.specialty === cat).length;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className="p-4 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 hover:border-red-600 dark:hover:border-red-600 bg-white dark:bg-neutral-950 text-left transition group"
              >
                <div className="text-xs font-mono text-red-600 font-bold">
                  {count} {count === 1 ? "Article" : "Articles"}
                </div>
                <div className="font-bold text-sm mt-1 group-hover:text-red-600 transition">
                  {cat}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Open Data & APIs */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
            <Database className="w-5 h-5 text-red-600" />
            Free Open Data & APIs
          </h2>
          <button
            onClick={() => onNavigate("data")}
            className="text-sm font-bold text-red-600 hover:underline"
          >
            All datasets →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DOWNLOADED_DATASETS.map((ds) => (
            <a
              key={ds.name}
              href={ds.path}
              download
              className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-red-600 transition flex items-center justify-between gap-4"
            >
              <div>
                <h3 className="font-bold text-sm">{ds.name}</h3>
                <p className="text-xs text-neutral-500 mt-1">
                  {ds.source} · {ds.format}
                </p>
              </div>
              <Download className="w-5 h-5 text-red-600 shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Featured Medical Articles */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
            <Globe className="w-5 h-5 text-red-600" />
            Featured Medical Articles
          </h2>
          <button
            onClick={() => onNavigate("encyclopedia")}
            className="text-sm font-bold text-red-600 hover:underline"
          >
            View all →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARTICLES.map((art) => (
            <button
              key={art.id}
              onClick={() => onSelectArticle(art.id)}
              className="text-left bg-white dark:bg-neutral-950 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5 hover:border-red-600 transition"
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="px-2 py-0.5 rounded bg-black text-white dark:bg-red-600 font-semibold">
                  {art.specialty}
                </span>
                <span className="font-mono text-neutral-500">{art.icd11}</span>
              </div>
              <h3 className="font-bold text-base">{art.title}</h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 line-clamp-2">
                {art.summary}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
