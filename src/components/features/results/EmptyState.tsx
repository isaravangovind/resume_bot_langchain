import React from 'react';

export function EmptyState({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <div className="p-6 flex flex-col items-center text-center">
      <div className="w-24 h-24 rounded-full bg-white/[0.03] flex items-center justify-center mb-4">🙂</div>
      <div className="font-medium">{title || 'No candidates found'}</div>
      {subtitle ? <div className="text-xs text-text-muted mt-2">{subtitle}</div> : null}
    </div>
  );
}

export default EmptyState;
