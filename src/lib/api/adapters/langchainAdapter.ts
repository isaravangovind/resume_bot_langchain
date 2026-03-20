import { SearchResponse, SearchResult } from '@/types/search.types';

/**
 * Normalize backend /search/resumes response into the frontend `SearchResponse` model.
 * Tolerant mapper: handles common field name variations (resumeId, snippet, score, etc.)
 */
export function normalizeSearchResponse(backendData: any): SearchResponse {
  const rawResults: any[] = backendData?.results || [];

  const results: SearchResult[] = rawResults.map((r: any, idx: number) => {
    const candidateId = r.resumeId || r.candidateId || r.id || (r._id ? String(r._id) : undefined) || `r_${idx}`;

    const score = (typeof r.score === 'number') ? r.score : (r.relevanceScore ?? r.rankScore ?? 0);

    const content = r.snippet ?? r.content ?? r.excerpt ?? r.text ?? '';

    return {
      candidateId,
      resumeId: r.resumeId,
      name: r.name || r.title || r.filename || '',
      email: r.email,
      phoneNumber: r.phoneNumber || r.phone,
      score,
      experienceYears: r.experienceYears ?? (r.experience?.years),
      content,
      snippet: r.snippet ?? undefined,
      source: r.source ?? r.metadata?.source,
      // conversational fields (if present)
      extractedInfo: (r as any).extractedInfo ?? (r.metadata && r.metadata.extractedInfo),
      llmReasoning: (r as any).llmReasoning ?? (r.metadata && r.metadata.llmReasoning),
      matchType: (r as any).matchType ?? (r.match_type ?? undefined),
    } as SearchResult;
  });

  // Duration: prefer explicit duration, fall back to timings or undefined
  const duration = backendData?.duration ?? (() => {
    if (backendData?.timings) {
      const vals = Object.values(backendData.timings).filter((v: any) => typeof v === 'number') as number[];
      return vals.length ? Math.max(...vals) : undefined;
    }
    return undefined;
  })();

  const response: SearchResponse = {
    query: backendData?.query,
    searchType: backendData?.searchType ?? backendData?.search_type,
    topK: backendData?.topK ?? backendData?.topK,
    resultCount: backendData?.resultCount ?? backendData?.count ?? results.length,
    duration,
    results,
    timings: backendData?.timings,
    metadata: backendData?.metadata,
  };

  return response;
}

export default normalizeSearchResponse;
