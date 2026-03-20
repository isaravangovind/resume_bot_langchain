import React, { useCallback, useRef, useState } from 'react';
import { useSearch } from '@/hooks/use-search';
import { useSearchStore } from '@/lib/stores/search.store';

export function ChatInputBar() {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const { submitQuery } = useSearch();
  const isSearching = useSearchStore((s) => s.isSearching);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const q = value.trim();
        if (q) {
          submitQuery(q);
          setValue('');
        }
      }
    },
    [value, submitQuery]
  );

  return (
    <div className="p-3 border-t border-white/[0.04] bg-bg-base sticky bottom-0 z-10">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Ask about candidates..."
        className="w-full min-h-[44px] max-h-36 resize-none bg-bg-card text-text-primary p-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Chat input"
      />
      <div className="flex justify-end mt-2">
        <button
          onClick={() => {
            const q = value.trim();
            if (!q) return;
            submitQuery(q);
            setValue('');
          }}
          disabled={isSearching || value.trim() === ''}
          className={`px-4 py-2 rounded-md text-sm text-white ${
            isSearching || value.trim() === '' ? 'opacity-50 cursor-not-allowed' : 'bg-gradient-to-r from-primary to-accent'
          }`}
          aria-label="Send message"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatInputBar;
