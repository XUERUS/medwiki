import React, { useState, useEffect } from "react";
import { Search, ArrowLeft, Globe, Pill, Loader2 } from "lucide-react";

export default function WikipediaMedicalPage() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [medicines, setMedicines] = useState([]);
  const [loadingMeds, setLoadingMeds] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/wikipedia_diseases.json`)
      .then((r) => r.json())
      .then((d) => setItems(d))
      .catch(() => setItems([]));
  }, []);

  const openDisease = async (item) => {
    setSelected(item);
    setMedicines([]);
    setLoadingMeds(true);
    try {
      const res = await fetch(
        `https://api.fda.gov/drug/label.json?search=indications_and_usage:${encodeURIComponent(item.title)}&limit=4`
      );
      if (res.ok) {
        const f = await res.json();
        setMedicines(
          (f.results || [])
            .map((r) => ({
              name:
                r.openfda?.generic_name?.[0] ||
                r.openfda?.brand_name?.[0] ||
                "FDA-Listed Medication",
              purpose: (r.indications_and_usage?.[0] || "").slice(0, 180) + "...",
            }))
            .filter((m) => m.name)
        );
      }
    } catch {
      // ignore
    } finally {
      setLoadingMeds(false);
    }
  };

  const filtered = items.filter(
    (i) =>
      !query.trim() ||
      i.title.toLowerCase().includes(query.toLowerCase()) ||
      i.description?.toLowerCase().includes(query.toLowerCase())
  );

  if (selected) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <button
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Wikipedia Medical Library
        </button>

        <div className="bg-white dark:bg-neutral-950 rounded-2xl border-2 border-black dark:border-neutral-800 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-neutral-200 dark:border-neutral-800 pb-6">
            <div className="lg:col-span-7 space-y-3">
              <span className="px-2.5 py-0.5 rounded bg-black text-white text-xs font-bold uppercase">
                Wikipedia Medical (CC BY-SA 4.0)
              </span>
              <h1 className="text-3xl font-black">{selected.title}</h1>
              {selected.description && (
                <p className="text-sm font-semibold text-neutral-500">
                  {selected.description}
                </p>
              )}
              <p className="text-sm sm:text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                {selected.extract}
              </p>
              {selected.url && (
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:underline"
                >
                  <Globe className="w-4 h-4" />
                  Read Full Wikipedia Article (Research, Experiments & History) →
                </a>
              )}
            </div>

            <div className="lg:col-span-5 bg-black text-white rounded-xl p-4 border-2 border-red-600 flex flex-col items-center">
              {selected.image ? (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full max-h-64 object-contain rounded-lg"
                />
              ) : (
                <div className="py-12 text-xs text-neutral-400">
                  No image available
                </div>
              )}
              <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 mt-2">
                Wikimedia Commons Image
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Pill className="w-5 h-5 text-red-600" />
              Medicines & Treatments (OpenFDA Live Data)
            </h2>
            {loadingMeds ? (
              <div className="flex items-center gap-2 text-sm text-neutral-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading FDA medications...
              </div>
            ) : medicines.length === 0 ? (
              <p className="text-sm text-neutral-500">
                No direct FDA label match found for "{selected.title}".
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {medicines.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
                  >
                    <div className="font-bold text-sm text-red-600 uppercase">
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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Wikipedia Medical Library ({items.length} Diseases)
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Downloaded Wikipedia medical data (CC BY-SA 4.0) bundled in GitHub.
            Click any disease (e.g. <strong>Cancer</strong>) to view its image,
            full details, and medicines.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter Wikipedia diseases..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <button
            key={item.title}
            onClick={() => openDisease(item)}
            className="text-left bg-white dark:bg-neutral-950 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 hover:border-red-600 p-4 transition flex flex-col justify-between"
          >
            <div>
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-36 object-cover rounded-lg mb-3 bg-neutral-100"
                />
              )}
              <h2 className="font-bold text-lg">{item.title}</h2>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2">
                {item.extract}
              </p>
            </div>
            <div className="mt-3 text-xs font-bold text-red-600">
              Click to view image, full data & medicines →
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
