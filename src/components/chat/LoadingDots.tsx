import React from 'react';

export function LoadingDots() {
  return (
    <div className="flex items-center gap-1">
      <span className="w-2 h-2 bg-white rounded-full animate-dot-bounce inline-block" />
      <span className="w-2 h-2 bg-white rounded-full animate-dot-bounce inline-block" style={{ animationDelay: '0.12s' }} />
      <span className="w-2 h-2 bg-white rounded-full animate-dot-bounce inline-block" style={{ animationDelay: '0.24s' }} />
    </div>
  );
}

export default LoadingDots;
