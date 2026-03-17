import { useCallback } from 'react';
import { useSearchStore } from '@/lib/stores/search.store';
import { useChatStore } from '@/lib/stores/chat.store';
import { searchApi } from '@/lib/api/search.api';
import ResultsList from '@/components/features/results/ResultsList';

export function useSearch() {
  const { searchType, bm25Weight, vectorWeight, topK, setSearching, setResults } = useSearchStore();
  const { addUserMessage, addBotMessage } = useChatStore();

  const submitQuery = useCallback(
    async (query: string) => {
      if (!query.trim()) return;
      addUserMessage(query);
      setSearching(true);
      try {
        const data = await searchApi.searchResumes({
          query: query.trim(),
          searchType: searchType === 'bm25' ? 'keyword' : (searchType as any),
          topK,
          bm25Weight: bm25Weight / 100,
          vectorWeight: vectorWeight / 100,
        });
        setResults(data.results || [], data.query);
        // Render ResultsList inside bot message
        addBotMessage(
          <ResultsList 
            results={data.results || []} 
            searchType={data.searchType || searchType} 
            duration={data.duration || 0} 
            query={data.query} 
          />
        );
      } catch (err) {
        console.error('Search error:', err);
        addBotMessage(<p className="text-red-400">Search failed. Please try again.</p>);
      } finally {
        setSearching(false);
      }
    },
    [searchType, bm25Weight, vectorWeight, topK, addUserMessage, addBotMessage, setSearching, setResults]
  );

  return { submitQuery };
}
