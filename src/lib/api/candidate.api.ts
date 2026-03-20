import { CandidateProfile } from '@/types/candidate.types';
import { useSearchStore } from '@/lib/stores/search.store';

export const candidateApi = {
  async getCandidate(id: string): Promise<CandidateProfile> {
    // Try to resolve candidate from in-memory search results to avoid missing backend endpoints.
    try {
      const state = useSearchStore.getState();
      const results = state.results || [];
      const found = results.find((r) => r.candidateId === id || r.resumeId === id || r.candidateId === String(id));
      if (found) {
        // Map SearchResult -> CandidateProfile (best-effort)
        const profile: CandidateProfile = {
          _id: found.candidateId || found.resumeId || id,
          name: found.name || 'Candidate',
          email: found.email,
          phoneNumber: found.phoneNumber,
          title: found.title,
          company: found.company,
          text: found.content || found.snippet,
          processedAt: undefined,
        };
        return profile;
      }
    } catch (err) {
      // ignore
    }

    // As a last resort, return a minimal profile so UI can render without making network calls.
    return {
      _id: id,
      name: `Candidate ${id}`,
    } as CandidateProfile;
  },
};
