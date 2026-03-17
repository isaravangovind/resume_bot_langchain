import apiClient from './client';
import { CandidateProfile } from '@/types/candidate.types';

export const candidateApi = {
  async getCandidate(id: string): Promise<CandidateProfile> {
    try {
      // Try the v1 namespaced endpoint first
      const res = await apiClient.get(`/v1/candidate/${id}`);
      return res.data.data || res.data;
    } catch (err) {
      // Fallback to legacy endpoint
      const res = await apiClient.get(`/candidate/${id}`);
      return res.data;
    }
  },
};
