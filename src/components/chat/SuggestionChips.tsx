import React from 'react';
import { useSearch } from '@/hooks/use-search';

const SUGGESTIONS: { label: string; query: string }[] = [
  { label: '🔍 Selenium QA 3 yrs', query: 'Selenium automation engineer 3 years' },
  { label: '🐍 Python ML dev', query: 'Python developer with machine learning' },
  { label: '☁️ Java AWS backend', query: 'Java backend developer AWS cloud' },
  { label: '⚡ Lead QA Cypress', query: 'Lead QA engineer with Cypress and CI/CD' },
];

export function SuggestionChips() {
  const { submitQuery } = useSearch();

  return (
    <div className="flex flex-wrap gap-2">
      {SUGGESTIONS.map((s) => (
        <button
          key={s.query}
          onClick={() => submitQuery(s.query)}
          className="px-3 py-1 bg-white/[0.03] rounded-full text-sm hover:bg-white/[0.05]"
          aria-label={`Suggestion ${s.label}`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

export default SuggestionChips;
