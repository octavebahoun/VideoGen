import {
  Key,
  Cpu,
  Languages,
  Eye,
  EyeOff,
  MonitorSmartphone,
  Save,
} from "lucide-react";
import { useState } from "react";
import type { GenerationConfig } from "../../../shared/types";
import { OPENROUTER_MODELS, GROQ_MODELS, TTS_LANGUAGES } from "../config";

interface Props {
  config: GenerationConfig;
  onChange: (config: GenerationConfig) => void;
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ border: "1px solid rgba(133,173,255,0.10)" }}
    >
      <div
        className="px-5 py-3 font-mono text-[10px] uppercase tracking-widest"
        style={{
          background: "#0a1422",
          color: "#4a6490",
          borderBottom: "1px solid rgba(133,173,255,0.08)",
        }}
      >
        {title}
      </div>
      <div
        className="p-5 flex flex-col gap-5"
        style={{ background: "#0d1929" }}
      >
        {children}
      </div>
    </div>
  );
}

function Champ({
  icon,
  label,
  note,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="bp-label">
        <span style={{ color: "#85adff" }}>{icon}</span>
        {label}
      </label>
      {children}
      {note && (
        <p className="font-mono text-[10px]" style={{ color: "#2a3d5c" }}>
          {note}
        </p>
      )}
    </div>
  );
}

export default function SettingsPage({ config, onChange }: Props) {
  const [showKey, setShowKey] = useState(false);
  const [showGroqKey, setShowGroqKey] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#070e1d" }}>
      <div className="bp-page-header">
        <h1 className="bp-page-title">Paramètres</h1>
        <p className="bp-page-subtitle">
          // CONFIGURATION SYSTÈME — Configurer l'espace de travail et les
          paramètres du moteur IA
        </p>
      </div>

      <div className="p-8 max-w-2xl flex flex-col gap-6">
        {/* ── ARCHITECTURE NEURALE ── */}
        <Section title="⬡  Architecture neurale">
          <Champ icon={<Cpu size={12} />} label="Fournisseur d'IA">
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  value: "openrouter",
                  label: "OpenRouter",
                  desc: "Multi-modèles",
                },
                { value: "groq", label: "Groq", desc: "Très rapide" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    onChange({ ...config, aiProvider: opt.value as any })
                  }
                  className="p-3 rounded-lg text-left transition-all"
                  style={{
                    border: `1px solid ${config.aiProvider === opt.value ? "rgba(133,173,255,0.40)" : "rgba(133,173,255,0.10)"}`,
                    background:
                      config.aiProvider === opt.value
                        ? "rgba(133,173,255,0.10)"
                        : "rgba(133,173,255,0.02)",
                  }}
                >
                  <div
                    className="font-bold text-sm"
                    style={{
                      color:
                        config.aiProvider === opt.value ? "#85adff" : "#c8d8f5",
                    }}
                  >
                    {opt.label}
                  </div>
                  <div
                    className="font-mono text-[9px]"
                    style={{ color: "#4a6490" }}
                  >
                    {opt.desc}
                  </div>
                </button>
              ))}
            </div>
          </Champ>

          {config.aiProvider === "openrouter" && (
            <>
              <Champ
                icon={<Key size={12} />}
                label="Clé API (OpenRouter)"
                note="Obtenez votre clé gratuite sur openrouter.ai/keys"
              >
                <div className="relative">
                  <input
                    type={showKey ? "text" : "password"}
                    value={config.apiKey}
                    onChange={(e) =>
                      onChange({ ...config, apiKey: e.target.value })
                    }
                    placeholder="sk-or-v1-..."
                    className="bp-input pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: "#4a6490" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#85adff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#4a6490")
                    }
                  >
                    {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div
                    className={
                      config.apiKey ? "bp-dot-online" : "bp-dot-offline"
                    }
                  />
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: config.apiKey ? "#4ade80" : "#f87171" }}
                  >
                    {config.apiKey ? "CLÉ CONFIGURÉE" : "CLÉ REQUISE"}
                  </span>
                </div>
              </Champ>

              <Champ icon={<Cpu size={12} />} label="Modèle IA (OpenRouter)">
                <select
                  value={config.model}
                  onChange={(e) =>
                    onChange({ ...config, model: e.target.value })
                  }
                  className="bp-select"
                >
                  {OPENROUTER_MODELS.map((m) => (
                    <option
                      key={m.id}
                      value={m.id}
                      style={{ background: "#070e1d" }}
                    >
                      {m.label}
                    </option>
                  ))}
                </select>
                <div
                  className="rounded px-3 py-1.5 font-mono text-[10px] mt-1"
                  style={{
                    background: "rgba(133,173,255,0.05)",
                    color: "#4a6490",
                    border: "1px solid rgba(133,173,255,0.08)",
                  }}
                >
                  actif : {config.model}
                </div>
              </Champ>
            </>
          )}

          {config.aiProvider === "groq" && (
            <>
              <Champ
                icon={<Key size={12} />}
                label="Clé API (Groq)"
                note="Obtenez votre clé gratuite sur console.groq.com"
              >
                <div className="relative">
                  <input
                    type={showGroqKey ? "text" : "password"}
                    value={config.groqApiKey || ""}
                    onChange={(e) =>
                      onChange({ ...config, groqApiKey: e.target.value })
                    }
                    placeholder="gsk_..."
                    className="bp-input pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowGroqKey(!showGroqKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: "#4a6490" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#85adff")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = "#4a6490")
                    }
                  >
                    {showGroqKey ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div
                    className={
                      config.groqApiKey ? "bp-dot-online" : "bp-dot-offline"
                    }
                  />
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: config.groqApiKey ? "#4ade80" : "#f87171" }}
                  >
                    {config.groqApiKey ? "CLÉ CONFIGURÉE" : "CLÉ REQUISE"}
                  </span>
                </div>
              </Champ>

              <Champ icon={<Cpu size={12} />} label="Modèle IA (Groq)">
                <select
                  value={config.groqModel || "mixtral-8x7b-32768"}
                  onChange={(e) =>
                    onChange({ ...config, groqModel: e.target.value })
                  }
                  className="bp-select"
                >
                  {GROQ_MODELS.map((m) => (
                    <option
                      key={m.id}
                      value={m.id}
                      style={{ background: "#070e1d" }}
                    >
                      {m.label}
                    </option>
                  ))}
                </select>
                <div
                  className="rounded px-3 py-1.5 font-mono text-[10px] mt-1"
                  style={{
                    background: "rgba(133,173,255,0.05)",
                    color: "#4a6490",
                    border: "1px solid rgba(133,173,255,0.08)",
                  }}
                >
                  actif : {config.groqModel || "mixtral-8x7b-32768"}
                </div>
              </Champ>
            </>
          )}
        </Section>

        {/* ── PARAMÈTRES DU PROJET ── */}
        <Section title="⬡  Paramètres du projet">
          <Champ
            icon={<Languages size={12} />}
            label="Langue de synthèse vocale (TTS)"
          >
            <select
              value={config.ttsLang}
              onChange={(e) => onChange({ ...config, ttsLang: e.target.value })}
              className="bp-select"
            >
              {TTS_LANGUAGES.map((l) => (
                <option
                  key={l.id}
                  value={l.id}
                  style={{ background: "#070e1d" }}
                >
                  {l.label}
                </option>
              ))}
            </select>
          </Champ>

          <Champ
            icon={<MonitorSmartphone size={12} />}
            label="Format vidéo"
            note="Affecte le ratio d'aperçu et les dimensions d'export"
          >
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "16:9", label: "16:9", desc: "Paysage · Bureau" },
                { value: "9:16", label: "9:16", desc: "Vertical · Mobile" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    onChange({ ...config, format: opt.value as any })
                  }
                  className="p-4 rounded-lg text-left transition-all"
                  style={{
                    border: `1px solid ${config.format === opt.value ? "rgba(133,173,255,0.40)" : "rgba(133,173,255,0.10)"}`,
                    background:
                      config.format === opt.value
                        ? "rgba(133,173,255,0.10)"
                        : "rgba(133,173,255,0.02)",
                  }}
                >
                  <div
                    className="font-bold text-base mb-1"
                    style={{
                      color:
                        config.format === opt.value ? "#85adff" : "#c8d8f5",
                    }}
                  >
                    {opt.label}
                  </div>
                  <div
                    className="font-mono text-[10px]"
                    style={{ color: "#4a6490" }}
                  >
                    {opt.desc}
                  </div>
                </button>
              ))}
            </div>
          </Champ>
        </Section>

        {/* ── EXPÉRIENCE DE TRAVAIL ── */}
        <Section title="⬡  Expérience de travail">
          <p className="font-mono text-[11px]" style={{ color: "#4a6490" }}>
            Personnalisez la façon dont VideoGen v2 affiche les aperçus en temps
            réel. Ces options affectent les performances locales pendant la
            phase de création.
          </p>
          {[
            { label: "Lire l'aperçu automatiquement après génération" },
            { label: "Activer la narration audio par défaut" },
          ].map((opt, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2"
              style={{ borderBottom: "1px solid rgba(133,173,255,0.06)" }}
            >
              <span className="font-sans text-sm" style={{ color: "#c8d8f5" }}>
                {opt.label}
              </span>
              <label className="bp-toggle">
                <input type="checkbox" />
                <span className="bp-toggle-slider" />
              </label>
            </div>
          ))}
        </Section>

        {/* ── BOUTON SAUVEGARDER ── */}
        <div className="flex items-center justify-between pt-2">
          <div
            className="flex items-center gap-4 font-mono text-[10px]"
            style={{ color: "#2a3d5c" }}
          >
            <a
              href="https://openrouter.ai"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#2a3d5c" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#85adff")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "#2a3d5c")
              }
            >
              Politique de confidentialité
            </a>
            <span>·</span>
            <span>Conditions d'utilisation</span>
          </div>
          <button className="bp-btn-primary" onClick={handleSave}>
            {saved ? (
              <>
                <span>✓</span> Sauvegardé !
              </>
            ) : (
              <>
                <Save size={14} /> Sauvegarder
              </>
            )}
          </button>
        </div>

        <div
          className="rounded-lg px-5 py-4 font-mono text-[10px] leading-relaxed"
          style={{
            background: "#050c1a",
            color: "#2a3d5c",
            border: "1px solid rgba(133,173,255,0.06)",
          }}
        >
          <span style={{ color: "#85adff" }}>// Architecte Animé</span> — Moteur
          Premium · Édition Blueprint
          <br />
          Les paramètres sont sauvegardés dans le localStorage. Les clés API ne
          sont jamais envoyées ailleurs qu'à OpenRouter.
        </div>
      </div>
    </div>
  );
}
