import React from 'react';
import { motion } from 'framer-motion';

const QuickReplies = ({ options, onSelect }) => {
  if (!options || options.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="flex flex-wrap gap-2 mt-2 mb-4 justify-end"
    >
      {options.map((option, idx) => (
        <button
          key={idx}
          onClick={() => onSelect(option.value || option.text || option)}
          className="px-4 py-2 bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary rounded-full text-sm font-semibold transition-colors border border-brand-primary/20"
        >
          {option.label || option.text || option}
        </button>
      ))}
    </motion.div>
  );
};

export default QuickReplies;
