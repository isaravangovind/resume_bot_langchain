import apiClient from './client';
import { SearchRequest, SearchResponse } from '@/types/search.types';
import normalizeSearchResponse from './adapters/langchainAdapter';

export const searchApi = {
  async searchResumes(params: SearchRequest): Promise<SearchResponse> {
    const response = await apiClient.post('/search/resumes', params);
    const backendData = response.data.data || response.data;

    // Normalize backend response via adapter to frontend model
    return normalizeSearchResponse(backendData);
  },
};

