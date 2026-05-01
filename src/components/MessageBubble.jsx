import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MessageBubble = ({ message }) => {
  const isBot = message.sender === 'bot';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`flex w-full ${isBot ? 'justify-start' : 'justify-end'} mb-4`}
    >
      <div
        className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
          isBot
            ? 'bg-white text-slate-800 border border-slate-100 rounded-tl-sm'
            : 'bg-brand-primary text-white rounded-tr-sm'
        }`}
      >
        {isBot && message.isTyping ? (
          <div className="flex gap-1.5 py-1">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
              className="w-2 h-2 rounded-full bg-slate-400"
            />
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
              className="w-2 h-2 rounded-full bg-slate-400"
            />
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
              className="w-2 h-2 rounded-full bg-slate-400"
            />
          </div>
        ) : (
          <div className="whitespace-pre-wrap leading-relaxed text-[15px]">
            {message.text}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MessageBubble;
