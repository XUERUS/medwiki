import React, { useState, useMemo, useEffect } from "react";
import {
  Search,
  BookOpen,
  Stethoscope,
  User,
  Moon,
  Sun,
  ShieldAlert,
  CheckCircle2,
  FileEdit,
  ExternalLink,
  X,
  HeartPulse,
  GitPullRequest,
  BarChart3,
  Users,
  Database,
  Home,
} from "lucide-react";
import { ARTICLES, SPECIALTIES } from "./data/articles";
import {
  VITAL_STATS,
  TOP_DISEASES,
  DOWNLOADED_DATASETS,
  FREE_MEDICAL_APIS,
  CONTRIBUTION_ROLES,
} from "./data/globalHealthData";
import LandingPage from "./components/LandingPage";
import Logo from "./components/Logo";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("home"); // 'home' | 'encyclopedia' | 'data' | 'contribute'
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [selectedArticleId, setSelectedArticleId] = useState(ARTICLES[0].id);
  const [audienceMode, setAudienceMode] = useState("plain"); // 'plain' | 'clinical'
  const [showEditModal, setShowEditModal] = useState(false);
  const [editSubmitted, setEditSubmitted] = useState(false);
  const [csvRows, setCsvRows] = useState([]);
  const [csvFilter, setCsvFilter] = useState("");
  const [showCsvViewer, setShowCsvViewer] = useState(false);

  const loadCsvInPage = async () => {
    if (showCsvViewer) {
      setShowCsvViewer(false);
      return;
    }
    setShowCsvViewer(true);
    if (csvRows.length > 0) return;
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}data/global_birth_rate_owid.csv`);
      const text = await res.text();
      const lines = text.trim().split("\n").slice(1, 501); // first 500 rows for fast UI
      const parsed = lines.map((line) => {
        const [entity, code, year, rate] = line.split(",");
        return { entity, code, year, rate };
      });
      setCsvRows(parsed);
    } catch {
      setCsvRows([]);
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((art) => {
      const matchesSpecialty =
        selectedSpecialty === "All" || art.specialty === selectedSpecialty;
      const matchesQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.icd11.toLowerCase().includes(q) ||
        art.mesh.toLowerCase().includes(q) ||
        art.specialty.toLowerCase().includes(q);
      return matchesSpecialty && matchesQuery;
    });
  }, [searchQuery, selectedSpecialty]);

  const currentArticle = useMemo(() => {
    return (
      ARTICLES.find((a) => a.id === selectedArticleId) ||
      filteredArticles[0] ||
      ARTICLES[0]
    );
  }, [selectedArticleId, filteredArticles]);

  const sections =
    audienceMode === "plain"
      ? currentArticle.plainLanguage
      : currentArticle.clinical;

  const openArticleFromData = (articleId) => {
    if (!articleId) return;
    setSelectedArticleId(articleId);
    setActiveTab("encyclopedia");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-2.5 shrink-0"
          >
            <Logo size={38} />
            <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-950 text-black dark:text-white dark:text-neutral-300 border border-red-200 dark:border-red-900 font-semibold">
              Open-Source
            </span>
          </button>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab("home")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition ${
                activeTab === "home"
                  ? "bg-white dark:bg-slate-900 text-black dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Home className="w-4 h-4" />
              Home
            </button>
            <button
              onClick={() => setActiveTab("encyclopedia")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition ${
                activeTab === "encyclopedia"
                  ? "bg-white dark:bg-slate-900 text-black dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Encyclopedia
            </button>
            <button
              onClick={() => setActiveTab("data")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition ${
                activeTab === "data"
                  ? "bg-white dark:bg-slate-900 text-black dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Global Health Data
            </button>
            <button
              onClick={() => setActiveTab("contribute")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition ${
                activeTab === "contribute"
                  ? "bg-white dark:bg-slate-900 text-black dark:text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Users className="w-4 h-4" />
              Everyone Can Help
            </button>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {activeTab === "encyclopedia" && (
              <div className="hidden sm:block relative w-56">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ICD-11, MeSH..."
                  className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
                />
              </div>
            )}
            <button
              onClick={() => {
                setEditSubmitted(false);
                setShowEditModal(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-bold rounded-lg bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white transition"
            >
              <GitPullRequest className="w-4 h-4" />
              <span className="hidden sm:inline">Suggest Edit</span>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Nav */}
        <div className="md:hidden flex overflow-x-auto border-t border-slate-200 dark:border-slate-800 px-3 py-1.5 gap-1.5">
          {[
            { id: "home", label: "Home" },
            { id: "encyclopedia", label: "Wiki" },
            { id: "diseases", label: "Diseases" },
            { id: "data", label: "Data" },
            { id: "contribute", label: "Help" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`shrink-0 px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                activeTab === t.id
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {/* Medical Disclaimer Banner */}
      <div className="bg-black text-white border-b border-black dark:border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs">
          <ShieldAlert className="w-4 h-4 shrink-0 text-black dark:text-white" />
          <span>
            <strong>Medical Disclaimer:</strong> MedWiki is an open-source
            educational encyclopedia (CC BY-SA 4.0) using free public health data.
            It does not provide medical advice.
          </span>
        </div>
      </div>

      {/* TAB 0: LANDING PAGE */}
      {activeTab === "home" && (
        <LandingPage
          onSearchSubmit={(q) => {
            setSearchQuery(q);
            setActiveTab("encyclopedia");
          }}
          onSelectArticle={(id) => {
            setSelectedArticleId(id);
            setActiveTab("encyclopedia");
          }}
          onSelectCategory={(cat) => {
            setSelectedSpecialty(cat);
            setActiveTab("encyclopedia");
          }}
          onNavigate={(tab) => setActiveTab(tab)}
        />
      )}

      {/* TAB 1: ENCYCLOPEDIA */}
      {activeTab === "encyclopedia" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-3 space-y-5">
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Specialties
              </h2>
              <div className="flex flex-wrap lg:flex-col gap-1.5">
                {SPECIALTIES.map((spec) => (
                  <button
                    key={spec}
                    onClick={() => setSelectedSpecialty(spec)}
                    className={`text-left px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                      selectedSpecialty === spec
                        ? "bg-black text-white dark:bg-black dark:bg-white dark:text-black text-black dark:text-white border border-black dark:border-white"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Articles ({filteredArticles.length})
              </h2>
              <div className="space-y-1.5">
                {filteredArticles.length === 0 ? (
                  <p className="text-sm text-slate-500">No matching articles.</p>
                ) : (
                  filteredArticles.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => setSelectedArticleId(art.id)}
                      className={`w-full text-left p-2.5 rounded-lg transition border ${
                        currentArticle.id === art.id
                          ? "bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                          : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50"
                      }`}
                    >
                      <div className="font-medium text-sm">{art.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between mt-0.5">
                        <span>{art.specialty}</span>
                        <span className="font-mono">{art.icd11}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </aside>

          <main className="lg:col-span-9">
            <article className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-5 mb-6">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-black text-white dark:bg-black dark:bg-white dark:text-black">
                    {currentArticle.specialty}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {currentArticle.evidenceLevel}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {currentArticle.title}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {currentArticle.subtitle}
                </p>

                <div className="mt-5 inline-flex p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => setAudienceMode("plain")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm font-medium transition ${
                      audienceMode === "plain"
                        ? "bg-white dark:bg-slate-900 text-black dark:text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    <User className="w-4 h-4" />
                    Plain Language (Patients)
                  </button>
                  <button
                    onClick={() => setAudienceMode("clinical")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm font-medium transition ${
                      audienceMode === "clinical"
                        ? "bg-white dark:bg-slate-900 text-black dark:text-white shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    <Stethoscope className="w-4 h-4" />
                    Clinical & Pathophysiology
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                <div className="xl:col-span-8 space-y-6">
                  <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                    {currentArticle.summary}
                  </p>

                  {sections.map((sec, idx) => (
                    <section key={idx} className="space-y-2">
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-1">
                        {sec.heading}
                      </h2>
                      <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                        {sec.body}
                      </p>
                    </section>
                  ))}

                  <section className="pt-4 border-t border-slate-200 dark:border-slate-800">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      Peer-Reviewed References
                    </h2>
                    <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {currentArticle.references.map((ref, i) => (
                        <li key={i}>{ref}</li>
                      ))}
                    </ol>
                  </section>
                </div>

                <aside className="xl:col-span-4 space-y-4">
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 overflow-hidden">
                    <div className="bg-black border-b-2 border-black dark:border-white text-white px-4 py-2.5 font-semibold text-sm">
                      Clinical Infobox
                    </div>
                    <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                      {Object.entries(currentArticle.infobox).map(([k, v]) => (
                        <div key={k} className="px-4 py-2.5 grid grid-cols-3 gap-2">
                          <dt className="font-medium text-slate-500 dark:text-slate-400 col-span-1">
                            {k}
                          </dt>
                          <dd className="text-slate-900 dark:text-slate-100 col-span-2 font-mono text-xs sm:text-sm">
                            {v}
                          </dd>
                        </div>
                      ))}
                      <div className="px-4 py-2.5 grid grid-cols-3 gap-2">
                        <dt className="font-medium text-slate-500 dark:text-slate-400 col-span-1">
                          Reviewed
                        </dt>
                        <dd className="text-slate-900 dark:text-slate-100 col-span-2 text-xs">
                          {currentArticle.lastReviewed}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {currentArticle.related?.length > 0 && (
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                        Related Articles
                      </h3>
                      <div className="space-y-1.5">
                        {currentArticle.related.map((relId) => {
                          const rel = ARTICLES.find((a) => a.id === relId);
                          if (!rel) return null;
                          return (
                            <button
                              key={rel.id}
                              onClick={() => setSelectedArticleId(rel.id)}
                              className="w-full text-left flex items-center justify-between px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-800/60 hover:bg-teal-50 dark:hover:bg-teal-950/50 text-black dark:text-white transition"
                            >
                              <span>{rel.title}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </aside>
              </div>
            </article>
          </main>
        </div>
      )}

      {/* TAB 2: GLOBAL HEALTH DATA */}
      {activeTab === "data" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Global Health & Epidemiology Data
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Free, open-access disease surveys, birth rates, death rates, and
              leading causes of mortality worldwide.
            </p>
          </div>

          {/* Vital Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VITAL_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
                <div className="text-3xl font-bold text-black dark:text-white mt-2">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {stat.unit}
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{stat.source}</span>
                  <span className="font-medium text-black dark:text-white">
                    {stat.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Top 10 Leading Diseases */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="text-lg font-bold mb-1">
              Top 10 Global Causes of Death (WHO Global Health Estimates)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
              Click any linked disease to open its MedWiki encyclopedia article.
            </p>
            <div className="space-y-3">
              {TOP_DISEASES.map((d) => (
                <div key={d.rank} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs w-6 text-slate-400">
                        #{d.rank}
                      </span>
                      {d.articleId ? (
                        <button
                          onClick={() => openArticleFromData(d.articleId)}
                          className="font-medium text-black dark:text-white hover:underline text-left"
                        >
                          {d.name} →
                        </button>
                      ) : (
                        <span className="font-medium">{d.name}</span>
                      )}
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {d.type}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-slate-600 dark:text-slate-300">
                      {d.deathsM}M ({d.share})
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                    <div
                      className="bg-black dark:bg-white dark:text-black h-2 rounded-full"
                      style={{ width: `${(d.deathsM / 9.5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Downloaded Local Datasets */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-black dark:text-white" />
              Downloaded Open-Access Datasets (Bundled in Repo)
            </h2>
            <div className="space-y-3">
              {DOWNLOADED_DATASETS.map((ds) => (
                <div
                  key={ds.name}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-semibold text-sm">{ds.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {ds.source} · {ds.format}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={loadCsvInPage}
                      className="px-4 py-2 rounded-lg bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white text-xs font-bold transition"
                    >
                      {showCsvViewer ? "Hide Table" : "View Data in Page"}
                    </button>
                    <a
                      href={`${import.meta.env.BASE_URL}data/global_birth_rate_owid.csv`}
                      download
                      className="px-4 py-2 rounded-lg bg-black hover:bg-neutral-800 text-white text-xs font-bold transition"
                    >
                      Download CSV
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {showCsvViewer && (
              <div className="mt-5 space-y-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                <input
                  type="text"
                  value={csvFilter}
                  onChange={(e) => setCsvFilter(e.target.value)}
                  placeholder="Filter by country or year (e.g. Nepal, India, 2020)..."
                  className="w-full sm:w-80 px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                />
                <div className="max-h-72 overflow-y-auto rounded-lg border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-black text-white sticky top-0">
                      <tr>
                        <th className="px-3 py-2">Country / Entity</th>
                        <th className="px-3 py-2">Code</th>
                        <th className="px-3 py-2">Year</th>
                        <th className="px-3 py-2">Birth Rate (per 1,000)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {csvRows
                        .filter(
                          (r) =>
                            !csvFilter ||
                            r.entity?.toLowerCase().includes(csvFilter.toLowerCase()) ||
                            r.year?.includes(csvFilter)
                        )
                        .slice(0, 100)
                        .map((r, i) => (
                          <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                            <td className="px-3 py-1.5 font-medium">{r.entity}</td>
                            <td className="px-3 py-1.5 font-mono">{r.code}</td>
                            <td className="px-3 py-1.5 font-mono">{r.year}</td>
                            <td className="px-3 py-1.5 font-mono text-black dark:text-white font-bold">{r.rate}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Free Public Medical APIs */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Database className="w-5 h-5 text-black dark:text-white" />
              Free Public Medical APIs (Live Endpoints)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FREE_MEDICAL_APIS.map((api) => (
                <a
                  key={api.name}
                  href={api.endpoint}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-black dark:border-white transition block"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-black dark:text-white">
                      {api.name}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 mt-1">
                    {api.license}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                    {api.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EVERYONE CAN HELP */}
      {activeTab === "contribute" && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold">
              Everyone Can Help Build MedWiki
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
              MedWiki is an open-source public health project. Whether you are a
              patient, student, clinician, translator, or developer, your
              contributions keep medical knowledge free and accurate.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {CONTRIBUTION_ROLES.map((item) => (
                <div
                  key={item.role}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800"
                >
                  <h3 className="font-semibold text-black dark:text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {item.action}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Code: <strong>MIT License</strong> · Content:{" "}
                <strong>CC BY-SA 4.0</strong>
              </div>
              <button
                onClick={() => {
                  setEditSubmitted(false);
                  setShowEditModal(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white text-sm font-medium transition"
              >
                <GitPullRequest className="w-4 h-4" />
                Submit Article or Data Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Suggest Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl max-w-lg w-full border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <FileEdit className="w-5 h-5 text-black dark:text-white" />
                Suggest Open-Source Edit
              </h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {editSubmitted ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                <p className="font-semibold">Proposal Recorded!</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  In production, this opens a GitHub Pull Request for 2-clinician
                  peer review.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setEditSubmitted(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">
                    Topic / Article
                  </label>
                  <input
                    type="text"
                    defaultValue={currentArticle.title}
                    className="w-full px-3 py-2 text-sm rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">
                    Proposed Change & Free/Open Citation (WHO, PubMed, OWID)
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your update or new dataset and include a public source..."
                    className="w-full px-3 py-2 text-sm rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-black dark:focus:ring-white focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-black dark:bg-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white"
                  >
                    Submit for Peer Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
