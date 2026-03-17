import React from 'react';
import { motion } from 'framer-motion';
import RankBadge from './RankBadge';
import ScorePill from './ScorePill';
import { SearchResult } from '@/types/search.types';

export function ResultCard({
  result,
  rank,
  searchType,
  onSelect,
}: {
  result: SearchResult;
  rank: number;
  searchType: string;
  onSelect: (id: string) => void;
}) {
  const candidateId = result.candidateId || result.resumeId || '';
  const content = result.content || result.snippet || '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(candidateId)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(candidateId);
          }
        }}
        className="flex items-start gap-3 p-4 rounded-lg bg-bg-card hover:shadow-lg hover:border-white/[0.08] transition border border-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
      >
        <RankBadge rank={rank} />
        <div className="flex-1">
          <div className="flex items-center justify-between gap-3">
            <div className="font-medium text-sm">{result.name}</div>
            <ScorePill score={result.score} searchType={searchType as any} />
          </div>

          <div className="text-xs text-text-muted mt-1">{result.experienceYears ? `${result.experienceYears} yrs` : ''}</div>
          <div className="text-xs text-text-muted mt-2 line-clamp-3">{content}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default ResultCard;
