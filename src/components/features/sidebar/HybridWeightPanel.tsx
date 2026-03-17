import React from 'react';
import { motion } from 'framer-motion';
import { useHybridWeights } from '@/hooks/use-hybrid-weights';

export function HybridWeightPanel() {
  const { bm25Weight, vectorWeight, handleBm25Change, handleVectorChange, applyPreset } = useHybridWeights();

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      className="bg-bg-card p-3 rounded-md border border-white/[0.04]"
    >
      <div className="text-xs font-medium uppercase tracking-widest text-text-muted mb-2">Search Weights</div>

      <div className="grid gap-3">
        <div>
          <div className="flex justify-between items-center text-xs text-text-muted mb-1">
            <div>BM25</div>
            <div>{bm25Weight}%</div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={bm25Weight}
            onChange={(e) => handleBm25Change(Number(e.target.value))}
            className="w-full"
            aria-label="BM25 weight"
          />
        </div>

        <div>
          <div className="flex justify-between items-center text-xs text-text-muted mb-1">
            <div>Vector</div>
            <div>{vectorWeight}%</div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={vectorWeight}
            onChange={(e) => handleVectorChange(Number(e.target.value))}
            className="w-full"
            aria-label="Vector weight"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => applyPreset(50, 50)}
            className="px-3 py-1 text-xs rounded-full bg-white/[0.03] hover:bg-white/[0.05]"
            aria-label="Set preset 50/50"
          >
            50 / 50
          </button>
          <button
            onClick={() => applyPreset(70, 30)}
            className="px-3 py-1 text-xs rounded-full bg-white/[0.03] hover:bg-white/[0.05]"
            aria-label="Set preset 70 BM25"
          >
            70 / 30
          </button>
          <button
            onClick={() => applyPreset(30, 70)}
            className="px-3 py-1 text-xs rounded-full bg-white/[0.03] hover:bg-white/[0.05]"
            aria-label="Set preset 30 BM25"
          >
            30 / 70
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default HybridWeightPanel;
