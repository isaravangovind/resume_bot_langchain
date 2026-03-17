import React from 'react';

export function ResultSummary({ count, searchType, duration }: { count: number; searchType: string; duration: number }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="text-sm">
        Found <span className="font-semibold">{count}</span> candidates · <span className="text-text-muted">{searchType}</span>
      </div>
      <div className="text-xs text-text-muted">{duration} ms</div>
    </div>
  );
}

export default ResultSummary;
