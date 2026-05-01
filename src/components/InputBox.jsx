import React, { useState } from 'react';
import { Send } from 'lucide-react';

const InputBox = ({ onSend, disabled }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !disabled) {
      onSend(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 p-4 bg-white border-t border-slate-100">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        placeholder="Type a message..."
        className="flex-1 bg-slate-100 px-4 py-3 rounded-full outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={!text.trim() || disabled}
        className="w-12 h-12 bg-brand-primary text-white rounded-full flex items-center justify-center hover:bg-brand-primary/90 transition-colors disabled:opacity-50 disabled:bg-slate-300"
        aria-label="Send message"
      >
        <Send className="w-5 h-5 -ml-1 mt-0.5" />
      </button>
    </form>
  );
};

export default InputBox;
