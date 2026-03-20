import apiClient from './client';
import normalizeSearchResponse from './adapters/langchainAdapter';
import { SearchResponse } from '@/types/search.types';

export type ChatRequest = {
  message: string;
  conversationId?: string;
  includeHistory?: boolean;
};

export type ChatResponse = {
  response: string; // LLM answer
  conversationId: string;
  messageCount?: number;
  model?: string;
  provider?: string;
  searchResults?: any[]; // raw results from backend
  searchMetadata?: any;
};

export const chatApi = {
  async chatQuery(body: ChatRequest): Promise<{
    answer: string;
    conversationId: string;
    results: SearchResponse['results'];
    metadata?: any;
  }> {
    const res = await apiClient.post('/chat', body);
    const data: ChatResponse = res.data.data || res.data;

    const normalized = normalizeSearchResponse({
      // backend returns searchResults array; adapter expects `results`
      results: data.searchResults || data.searchResults || [],
      query: body.message,
      searchType: data.searchMetadata?.searchType || data.searchMetadata?.search_type,
      duration: data.searchMetadata?.duration,
      metadata: data.searchMetadata,
    });

    return {
      answer: data.response,
      conversationId: data.conversationId,
      results: normalized.results,
      metadata: data.searchMetadata,
    };
  },
};

export default chatApi;
