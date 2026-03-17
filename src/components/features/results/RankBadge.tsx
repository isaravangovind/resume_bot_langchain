import React from 'react';

export function RankBadge({ rank }: { rank: number }) {
  const top = rank <= 3;
  return (
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold mr-3 ${
        top ? 'bg-gradient-to-br from-primary to-accent text-white' : 'bg-white/[0.03] text-text-primary'
      }`}
    >
      #{rank}
    </div>
  );
}

export default RankBadge;
