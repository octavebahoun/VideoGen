import { Key, Cpu, Languages, Eye, EyeOff, MonitorSmartphone } from 'lucide-react'
import { useState } from 'react'
import type { GenerationConfig } from '../../../shared/types'
import { OPENROUTER_MODELS, TTS_LANGUAGES } from '../config'

interface SettingsProps {
  config: GenerationConfig
  onChange: (config: GenerationConfig) => void
}

export default function Settings({ config, onChange }: SettingsProps) {
  const [showKey, setShowKey] = useState(false)

  return (
    <div className="flex flex-col gap-8 font-sans">
      {/* API Key */}
      <div className="flex flex-col gap-3">
        <label className="text-[11px] font-display font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Key size={14} className="text-neon-blue" /> API Key (OpenRouter)
        </label>
        <div className="relative group">
          <input
            type={showKey ? 'text' : 'password'}
            value={config.apiKey}
            onChange={e => onChange({ ...config, apiKey: e.target.value })}
            placeholder="sk-or-v1-..."
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm font-mono text-slate-100 placeholder:text-slate-600 outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
          />
          <button 
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white p-1 transition-colors"
          >
            {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <p className="text-[10px] text-slate-500 font-medium">
          Get your key at <a href="https://openrouter.ai" target="_blank" rel="noreferrer" className="text-neon-blue hover:underline">openrouter.ai</a>
        </p>
      </div>

      {/* Model */}
      <div className="flex flex-col gap-3">
        <label className="text-[11px] font-display font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Cpu size={14} className="text-neon-blue" /> AI Model
        </label>
        <select
          value={config.model}
          onChange={e => onChange({ ...config, model: e.target.value })}
          className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none appearance-none cursor-pointer focus:border-neon-blue transition-all"
        >
          {OPENROUTER_MODELS.map(m => (
            <option key={m.id} value={m.id} className="bg-[#121212]">{m.label}</option>
          ))}
        </select>
      </div>

      {/* Language */}
      <div className="flex flex-col gap-3">
        <label className="text-[11px] font-display font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Languages size={14} className="text-neon-blue" /> TTS Language
        </label>
        <select
          value={config.ttsLang}
          onChange={e => onChange({ ...config, ttsLang: e.target.value })}
          className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none appearance-none cursor-pointer focus:border-neon-blue transition-all"
        >
          {TTS_LANGUAGES.map(l => (
            <option key={l.id} value={l.id} className="bg-[#121212]">{l.label}</option>
          ))}
        </select>
      </div>

      {/* Format */}
      <div className="flex flex-col gap-3">
        <label className="text-[11px] font-display font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <MonitorSmartphone size={14} className="text-neon-blue" /> Video Format
        </label>
        <select
          value={config.format || "16:9"}
          onChange={e => onChange({ ...config, format: e.target.value as any })}
          className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none appearance-none cursor-pointer focus:border-neon-blue transition-all"
        >
          <option value="16:9" className="bg-[#121212]">Paysage (16:9) - Desktop</option>
          <option value="9:16" className="bg-[#121212]">Vertical (9:16) - Mobile</option>
        </select>
      </div>

      <div className="pt-6 border-t border-white/5">
        <div className="flex items-center gap-2 text-[9px] font-display font-bold uppercase tracking-widest text-slate-600">
           <span>Premium Engine</span>
           <span>|</span>
           <span className="text-neon-blue/50">Dark Edition</span>
        </div>
      </div>
    </div>
  )
}
