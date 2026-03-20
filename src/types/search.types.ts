export type SearchMode = 'vector' | 'bm25' | 'hybrid';

export interface SearchRequest {
  query: string;
  searchType: 'vector' | 'keyword' | 'hybrid';
  topK: number;
  bm25Weight?: number;
  vectorWeight?: number;
}

export interface SearchResult {
  candidateId?: string;    // Maps from resumeId
  resumeId?: string;       // From backend
  name: string;
  email?: string;
  phoneNumber?: string;
  score: number;
  experienceYears?: number;
  content?: string;        // Maps from snippet
  snippet?: string;        // From backend
  source?: string;
  // Conversational fields (optional) - populated when returned from conversational RAG
  extractedInfo?: Record<string, any> | any;
  llmReasoning?: string;
  matchType?: string;
}

export interface SearchResponse {
  query: string;
  searchType: string;
  topK?: number;
  resultCount?: number;
  count?: number;
  duration?: number;
  timings?: Record<string, number>;
  results: SearchResult[];
  metadata?: Record<string, any>;
}
