import React from 'react';
import { Search, Hash, Sliders } from 'lucide-react';

type Mode = 'vector' | 'bm25' | 'hybrid';

export function SearchModeNav({ activeMode, onChange }: { activeMode: Mode; onChange: (m: Mode) => void }) {
  const modes: { key: Mode; title: string; desc: string; Icon: any }[] = [
    { key: 'vector', title: 'Vector Search', desc: 'Semantic similarity', Icon: Search },
    { key: 'bm25', title: 'BM25 Keyword', desc: 'Keyword matching', Icon: Hash },
    { key: 'hybrid', title: 'Hybrid', desc: 'Combined ranking', Icon: Sliders },
  ];

  // Keyboard navigation: Arrow keys/Home/End navigate; Enter/Space select
  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const idx = modes.findIndex((m) => m.key === activeMode);
    let next = idx;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = Math.max(0, idx - 1);
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = Math.min(modes.length - 1, idx + 1);
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = modes.length - 1;
    const nextMode = modes[next].key;
    onChange(nextMode);
    const el = document.querySelector<HTMLButtonElement>(`button[data-mode="${nextMode}"]`);
    el?.focus();
  }

  return (
    <div className="flex flex-col gap-2" role="radiogroup" aria-label="Search modes" onKeyDown={handleKeyDown}>
      {modes.map((m) => {
        const active = activeMode === m.key;
        return (
          <button
            key={m.key}
            data-mode={m.key}
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(m.key)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onChange(m.key);
              }
            }}
            className={`flex items-start gap-3 p-3 rounded-md text-left transition-colors duration-150 border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              active ? 'bg-indigo-500/8 border-indigo-400/30' : 'border-transparent hover:bg-white/[0.02]'
            }`}
            aria-label={`Select ${m.title}`}
          >
            <div className="p-2 bg-white/[0.03] rounded-md">
              <m.Icon size={18} className="text-text-muted" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">{m.title}</div>
              <div className="text-xs text-text-muted">{m.desc}</div>
            </div>
            <div className="flex items-center">
              {active ? <span className="text-xs text-primary font-semibold">✓</span> : null}
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default SearchModeNav;
