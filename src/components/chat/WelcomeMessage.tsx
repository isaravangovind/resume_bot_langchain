import React from 'react';
import BotBubble from './BotBubble';

export function WelcomeMessage() {
  return (
    <BotBubble>
      <div className="prose prose-invert text-sm">
        <p className="mb-2">Hi — I'm RecruitBot. I can search resumes using Vector, BM25, or Hybrid modes.</p>
        <ul className="text-xs text-text-muted list-disc ml-4">
          <li>Vector: semantic matching</li>
          <li>BM25: keyword search</li>
          <li>Hybrid: combined scoring with adjustable weights</li>
        </ul>
      </div>
    </BotBubble>
  );
}

export default WelcomeMessage;
