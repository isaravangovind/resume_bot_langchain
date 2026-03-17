import React from 'react';
import { motion } from 'framer-motion';

export function UserBubble({ text, time }: { text: string; time?: Date }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex justify-end mb-2"
    >
      <div className="max-w-[75%] bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-lg rounded-br-none">
        <div className="text-sm">{text}</div>
        {time ? <div className="text-xs text-white/70 mt-1 text-right">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div> : null}
      </div>
    </motion.div>
  );
}

export default UserBubble;
