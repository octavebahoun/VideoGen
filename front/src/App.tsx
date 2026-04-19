import { useState, useEffect } from "react";
import type { Slide, GenerationConfig } from "../../shared/types";
import { useOpenRouter } from "./hooks/useOpenRouter";
import {
  DEFAULT_PROVIDER,
  DEFAULT_MODEL,
  DEFAULT_GROQ_MODEL,
  TTS_LANG,
} from "./config";

// Pages
import DashboardPage from "./pages/Dashboard";
import EditorPage from "./pages/Editor";
import ExportPage from "./pages/Export";
import SettingsPage from "./pages/SettingsPage";

// Icons
import {
  LayoutDashboard,
  FileEdit,
  Video,
  Settings,
  HelpCircle,
  MessageSquare,
  Film,
} from "lucide-react";

type View = "dashboard" | "editor" | "export" | "settings";

const NAV_ITEMS: { view: View; label: string; icon: React.ReactNode }[] = [
  {
    view: "dashboard",
    label: "Tableau de bord",
    icon: <LayoutDashboard size={20} />,
  },
  { view: "editor", label: "Éditeur", icon: <FileEdit size={20} /> },
  { view: "export", label: "Export", icon: <Video size={20} /> },
  { view: "settings", label: "Paramètres", icon: <Settings size={20} /> },
];

function App() {
  const [view, setView] = useState<View>("editor");
  const [markdown, setMarkdown] = useState("");
  const [slides, setSlides] = useState<Slide[] | null>(null);
  const [config, setConfig] = useState<GenerationConfig>(() => {
    const saved = localStorage.getItem("videogen-config");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        /* ignore */
      }
    }
    return {
      aiProvider: DEFAULT_PROVIDER,
      apiKey: "",
      groqApiKey: "",
      model: DEFAULT_MODEL,
      groqModel: DEFAULT_GROQ_MODEL,
      ttsLang: TTS_LANG,
      format: "16:9",
    };
  });

  useEffect(() => {
    localStorage.setItem("videogen-config", JSON.stringify(config));
  }, [config]);

  const { generate, loading, error } = useOpenRouter();

  const handleGenerate = async () => {
    if (!markdown.trim()) return;
    if (!config.apiKey.trim()) {
      setView("settings");
      return;
    }
    const result = await generate(markdown, config);
    if (result) {
      setSlides(result);
      setView("editor");
    }
  };

  const handleUpdateSlide = (id: number, updates: Partial<Slide>) => {
    setSlides((prev) =>
      prev
        ? prev.map((s) => (s.id === id ? ({ ...s, ...updates } as Slide) : s))
        : null,
    );
  };

  const handleReset = () => setSlides(null);

  return (
    <div className="h-screen flex flex-col overflow-hidden bp-dot-bg">
      {/* ── BARRE DU HAUT ── */}
      <header className="bp-topbar z-50">
        <div className="flex items-center gap-3 mr-6">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "rgba(133, 173, 255, 0.12)",
              border: "1px solid rgba(133,173,255,0.25)",
            }}
          >
            <Film size={16} style={{ color: "#85adff" }} />
          </div>
          <div>
            <span
              className="font-display font-bold text-base tracking-tight"
              style={{ color: "#c8d8f5" }}
            >
              Vidéo<span style={{ color: "#85adff" }}>Gen</span>
            </span>
            <span className="ml-2 bp-badge bp-badge-blue hidden sm:inline-flex">
              v2
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-1 flex-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`bp-tab flex items-center gap-2 ${view === item.view ? "active" : ""}`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 ml-auto">
          <button className="bp-nav-icon" data-label="Aide" title="Aide">
            <HelpCircle size={18} />
          </button>
          <button className="bp-nav-icon" data-label="Retour" title="Retour">
            <MessageSquare size={18} />
          </button>
          <div
            className="flex items-center gap-2 pl-3"
            style={{ borderLeft: "1px solid rgba(133,173,255,0.1)" }}
          >
            <div
              className={config.apiKey ? "bp-dot-online" : "bp-dot-offline"}
            />
            <span
              className="font-mono text-[10px]"
              style={{ color: config.apiKey ? "#4ade80" : "#f87171" }}
            >
              {config.apiKey ? "API OK" : "SANS CLÉ"}
            </span>
          </div>
        </div>
      </header>

      {/* ── CONTENU ── */}
      <main className="flex-1 overflow-hidden">
        {view === "dashboard" && (
          <DashboardPage
            slides={slides}
            markdown={markdown}
            config={config}
            onGoEditor={() => setView("editor")}
            onGoSettings={() => setView("settings")}
            onGoExport={() => setView("export")}
          />
        )}
        {view === "editor" && (
          <EditorPage
            markdown={markdown}
            slides={slides}
            config={config}
            loading={loading}
            error={error}
            onMarkdownChange={setMarkdown}
            onGenerate={handleGenerate}
            onUpdateSlide={handleUpdateSlide}
            onReset={handleReset}
          />
        )}
        {view === "export" && (
          <ExportPage
            slides={slides}
            ttsLang={config.ttsLang}
            format={config.format ?? "16:9"}
          />
        )}
        {view === "settings" && (
          <SettingsPage config={config} onChange={setConfig} />
        )}
      </main>

      {/* ── BARRE DE STATUT ── */}
      <footer className="bp-statusbar">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <div className="bp-dot-online animate-pulse" />
            SYSTÈME EN LIGNE
          </span>
          <span>MD : {markdown.length} car.</span>
          {slides && <span>SLIDES : {slides.length}</span>}
        </div>
        <div className="flex items-center gap-6">
          <span>
            AUTH :{" "}
            <span style={{ color: config.apiKey ? "#4ade80" : "#fbbf24" }}>
              {config.apiKey ? "VÉRIFIÉ" : "REQUIS"}
            </span>
          </span>
          <span>MODÈLE : {config.model?.split("/").pop()?.slice(0, 20)}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
