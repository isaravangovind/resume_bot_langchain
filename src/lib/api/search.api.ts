import apiClient from './client';
import { SearchRequest, SearchResponse } from '@/types/search.types';

export const searchApi = {
  async searchResumes(params: SearchRequest): Promise<SearchResponse> {
    const response = await apiClient.post('/v1/search/resumes', params);
    const backendData = response.data.data || response.data;

    // Transform backend response to match frontend expectations
    const transformedResults = (backendData.results || []).map((result: any) => ({
      ...result,
      candidateId: result.resumeId || result.candidateId,
      content: result.snippet || result.content,
    }));

    // Calculate duration from timings (use the largest timing value)
    let duration = 0;
    if (backendData.timings) {
      const timingValues = Object.values(backendData.timings).filter(v => typeof v === 'number') as number[];
      duration = timingValues.length > 0 ? Math.max(...timingValues) : 0;
    }

    return {
      query: backendData.query,
      searchType: backendData.searchType,
      count: backendData.count,
      duration,
      results: transformedResults,
      timings: backendData.timings,
    };
  },
};

