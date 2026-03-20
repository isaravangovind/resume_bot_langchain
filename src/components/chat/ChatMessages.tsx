import React, { useEffect, useRef } from 'react';
import { useChatStore } from '@/lib/stores/chat.store';
import UserBubble from './UserBubble';
import BotBubble from './BotBubble';
import LoadingDots from './LoadingDots';
import { useSearchStore } from '@/lib/stores/search.store';

export function ChatMessages() {
  const messages = useChatStore((s) => s.messages);
  const isSearching = useSearchStore((s) => s.isSearching);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isSearching]);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col">
      {messages.map((m) => {
        if (m.type === 'user') return <UserBubble key={m.id} text={m.text || ''} time={m.timestamp} />;
        if (m.type === 'bot') {
          if (m.content && m.content.type === 'results') {
            return (
              <div key={m.id} className="mb-4">
                <BotBubble>
                  <div className="text-sm">Search results</div>
                </BotBubble>
              </div>
            );
          }
          return (
            <div key={m.id} className="mb-2">
              <BotBubble>{m.content}</BotBubble>
            </div>
          );
        }
        return null;
      })}

      {isSearching ? (
        <div className="mb-2">
          <BotBubble>
            <div className="flex items-center gap-2">
              <LoadingDots />
              <div className="text-xs text-text-muted">Searching...</div>
            </div>
          </BotBubble>
        </div>
      ) : null}

      <div ref={bottomRef} />
    </div>
  );
}

export default ChatMessages;
