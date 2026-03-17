import React from 'react';
import { useSearchStore } from '@/lib/stores/search.store';
import SearchModeNav from '@/components/features/sidebar/SearchModeNav';
import HybridWeightPanel from '@/components/features/sidebar/HybridWeightPanel';
import ResultsLimitSelect from '@/components/features/sidebar/ResultsLimitSelect';
import { AnimatePresence } from 'framer-motion';

export function Sidebar() {
  const { searchType, setSearchType } = useSearchStore();

  return (
    <aside className="w-[260px] shrink-0 bg-bg-surface border-r border-white/[0.07] flex flex-col p-5 gap-4 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-semibold">RB</div>
        <div>
          <div className="text-sm font-semibold">RecruitBot</div>
          <div className="text-xs text-text-muted">Online</div>
        </div>
      </div>

      <div className="text-xs font-medium uppercase tracking-widest">Search Mode</div>
      <SearchModeNav activeMode={searchType} onChange={(m) => setSearchType(m)} />

      <AnimatePresence>
        {searchType === 'hybrid' && (
          <div>
            <HybridWeightPanel />
          </div>
        )}
      </AnimatePresence>

      <div className="mt-auto">
        <div className="text-xs font-medium uppercase tracking-widest mb-2">Results limit</div>
        <ResultsLimitSelect />

        <div className="mt-4">
          <button
            onClick={() => {
              const chatStore = require('@/lib/stores/chat.store');
              chatStore.useChatStore.getState().clearMessages();
            }}
            className="w-full px-3 py-2 rounded-md bg-white/[0.03] hover:bg-white/[0.04] text-sm"
            aria-label="Clear chat"
          >
            Clear chat
          </button>
        </div>

        <footer className="text-xs text-text-muted pt-3">RecruitBot v2.0</footer>
      </div>
    </aside>
  );
}

export default Sidebar;
