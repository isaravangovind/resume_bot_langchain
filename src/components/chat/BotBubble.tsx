import React from 'react';
import { motion } from 'framer-motion';

export function BotBubble({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex justify-start mb-2">
      <div className="max-w-[85%] bg-bg-card text-text-primary px-4 py-3 rounded-lg rounded-bl-none">
        {children}
      </div>
    </motion.div>
  );
}

export default BotBubble;
