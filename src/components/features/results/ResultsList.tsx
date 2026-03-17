import React from 'react';
import ResultSummary from './ResultSummary';
import ResultCard from './ResultCard';
import EmptyState from './EmptyState';
import { SearchResult } from '@/types/search.types';
import CandidateModal from '@/components/features/candidate/CandidateModal';
import useCandidateModal from '@/hooks/use-candidate-modal';

export function ResultsList({
  results,
  searchType,
  duration,
  query,
}: {
  results: SearchResult[];
  searchType: string;
  duration: number;
  query: string;
}) {
  const { isOpen, candidate, loading, openCandidateModal, closeModal } = useCandidateModal();

  if (!results || results.length === 0) return <EmptyState />;

  return (
    <div className="w-full">
      <ResultSummary count={results.length} searchType={searchType} duration={duration} />
      <div className="flex flex-col gap-3">
        {results.map((r, i) => (
          <ResultCard 
            key={r.candidateId || r.resumeId} 
            result={r} 
            rank={i + 1} 
            searchType={searchType} 
            onSelect={() => openCandidateModal(r.candidateId || r.resumeId || '')} 
          />
        ))}
      </div>

      <CandidateModal isOpen={isOpen} candidate={candidate} loading={loading} closeModal={closeModal} />
    </div>
  );
}

export default ResultsList;
