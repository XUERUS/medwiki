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
} from "lucide-react";
import { ARTICLES } from "../data/articles";

// Global rates: ~135M births/year (~4.28/sec), ~61M deaths/year (~1.93/sec)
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

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 text-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium backdrop-blur">
            <Sparkles className="w-3.5 h-3.5 text-teal-300" />
            Open-Source · AI & Search Optimized · CC BY-SA 4.0
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            The Free, Open-Source{" "}
            <span className="text-teal-300">Medical Wikipedia</span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-teal-100/90">
            Peer-reviewed disease & drug articles in{" "}
            <strong>Plain Language</strong> and{" "}
            <strong>Clinical Detail</strong>, paired with live global birth
            rates, death rates, and WHO epidemiology data.
          </p>

          {/* Hero Search */}
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-2 pt-2"
          >
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Search any disease, drug, ICD-11, or MeSH code..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-slate-900 text-sm sm:text-base shadow-lg focus:outline-none focus:ring-2 focus:ring-teal-300"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-sm sm:text-base transition inline-flex items-center justify-center gap-2 shadow-lg"
            >
              Search Wiki
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex flex-wrap justify-center gap-3 pt-2 text-xs">
            <button
              onClick={() => onNavigate("encyclopedia")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
            >
              <BookOpen className="w-4 h-4" />
              Browse Encyclopedia
            </button>
            <button
              onClick={() => onNavigate("data")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
            >
              <BarChart3 className="w-4 h-4" />
              WHO Disease Survey
            </button>
            <button
              onClick={() => onNavigate("contribute")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
            >
              <Users className="w-4 h-4" />
              Everyone Can Help
            </button>
          </div>
        </div>
      </section>

      {/* Live Global Birth & Death Rate Counters */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Live Birth Rate */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-md flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Global Births Today (UTC)
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-mono mt-2 text-slate-900 dark:text-white">
                {birthsToday.toLocaleString()}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                Rate: <strong>16.97</strong> births / 1,000 people (~4.28/sec · UN
                WPP)
              </div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Baby className="w-7 h-7" />
            </div>
          </div>

          {/* Live Death Rate */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-md flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                Live Global Deaths Today (UTC)
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-mono mt-2 text-slate-900 dark:text-white">
                {deathsToday.toLocaleString()}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                Rate: <strong>7.7</strong> deaths / 1,000 people (~1.93/sec · WHO)
              </div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <Activity className="w-7 h-7" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Medical Articles */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Globe className="w-5 h-5 text-teal-600" />
            Featured Medical Articles
          </h2>
          <button
            onClick={() => onNavigate("encyclopedia")}
            className="text-sm font-medium text-teal-600 dark:text-teal-400 hover:underline"
          >
            View all →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ARTICLES.map((art) => (
            <button
              key={art.id}
              onClick={() => onSelectArticle(art.id)}
              className="text-left bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-teal-500 transition shadow-xs"
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-medium">
                  {art.specialty}
                </span>
                <span className="font-mono text-slate-400">{art.icd11}</span>
              </div>
              <h3 className="font-bold text-base">{art.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">
                {art.summary}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
