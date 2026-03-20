import { useCallback } from 'react';
import { useSearchStore } from '@/lib/stores/search.store';
import { useChatStore } from '@/lib/stores/chat.store';
import { searchApi } from '@/lib/api/search.api';
import { chatApi } from '@/lib/api/chat.api';
import ResultsList from '@/components/features/results/ResultsList';

export function useSearch() {
  const { searchType, bm25Weight, vectorWeight, topK, setSearching, setResults } = useSearchStore();
  const { addUserMessage, addBotMessage, conversationId, setConversationId, setMessageCount } = useChatStore();

  const submitQuery = useCallback(
    async (query: string) => {
      if (!query.trim()) return;
      addUserMessage(query);
      setSearching(true);
      try {
        // Prefer conversational /chat endpoint for chat UI
        const chatResp = await chatApi.chatQuery({ message: query.trim(), conversationId });

        // Set conversation id returned by backend
        if (chatResp.conversationId) setConversationId(chatResp.conversationId);

        // Update search results state for results panel
        setResults(chatResp.results || [], chatResp.metadata?.query || query.trim());

        // Optionally update message count (not always provided)
        if (chatResp.metadata?.messageCount) setMessageCount(chatResp.metadata.messageCount);

        // Render the LLM answer followed by results
        addBotMessage(
          <div>
            {chatResp.answer ? <p className="whitespace-pre-wrap">{chatResp.answer}</p> : null}
            <div className="mt-3">
              <ResultsList results={chatResp.results || []} searchType={searchType} duration={chatResp.metadata?.duration || 0} query={chatResp.metadata?.query || query} />
            </div>
          </div>
        );
      } catch (err) {
        console.error('Chat/search error:', err);
        // Fallback to the legacy resume search endpoint
        try {
          const data = await searchApi.searchResumes({
            query: query.trim(),
            searchType: searchType === 'bm25' ? 'keyword' : (searchType as any),
            topK,
            bm25Weight: bm25Weight / 100,
            vectorWeight: vectorWeight / 100,
          });
          setResults(data.results || [], data.query);
          addBotMessage(
            <ResultsList results={data.results || []} searchType={data.searchType || searchType} duration={data.duration || 0} query={data.query} />
          );
        } catch (err2) {
          console.error('Search fallback error:', err2);
          addBotMessage(<p className="text-red-400">Search failed. Please try again.</p>);
        }
      } finally {
        setSearching(false);
      }
    },
    [searchType, bm25Weight, vectorWeight, topK, addUserMessage, addBotMessage, setSearching, setResults, conversationId, setConversationId, setMessageCount]
  );

  return { submitQuery };
}
