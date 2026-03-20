import React from 'react';
import { useChatStore } from '@/lib/stores/chat.store';
import { useSearchStore } from '@/lib/stores/search.store';
import ChatMessages from './ChatMessages';
import ChatInputBar from './ChatInputBar';
import SuggestionChips from './SuggestionChips';
import WelcomeMessage from './WelcomeMessage';

export function ChatMain() {
  const messages = useChatStore((s) => s.messages);
  const isSearching = useSearchStore((s) => s.isSearching);

  const empty = messages.length === 0;

  return (
    <main className="flex-1 flex flex-col">
      <header className="p-4 border-b border-white/[0.04] flex items-center justify-between">
        <div className="text-sm font-semibold">RecruitBot</div>
        <div className="text-xs text-text-muted">
          {isSearching ? <span className="text-sm text-primary">Searching…</span> : <span>Ready</span>}
        </div>
      </header>

      <div className="flex-1 flex flex-col min-h-0">
        <ChatMessages />
        {empty ? (
          <div className="p-4">
            <WelcomeMessage />
            <div className="mt-3">
              <SuggestionChips />
            </div>
          </div>
        ) : null}
      </div>

      <ChatInputBar />
    </main>
  );
}

export default ChatMain;
