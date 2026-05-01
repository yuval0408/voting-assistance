import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import MessageBubble from '../components/MessageBubble';
import QuickReplies from '../components/QuickReplies';
import InputBox from '../components/InputBox';
import { useUser } from '../context/UserContext';
import intents from '../data/intents.json';
import { Bot, RefreshCcw } from 'lucide-react';

const Chatbot = () => {
  const { userData, updateUserData } = useUser();
  const navigate = useNavigate();
  const chatEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I’m your Voting Assistant 🇮🇳\nI can help you check if you're eligible and guide you to vote. Ready?",
      quickReplies: [
        { label: "Yes", value: "start_wizard" },
        { label: "Tell me more", value: "free_chat" }
      ]
    }
  ]);

  const [flowState, setFlowState] = useState('initial'); // initial, age, citizenship, registered, free_chat
  const [tempData, setTempData] = useState({ age: null, citizenship: null, isRegistered: null });
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const addMessage = (msg) => {
    setMessages(prev => [...prev, { ...msg, id: Date.now() }]);
  };

  const simulateBotTyping = (callback, delay = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, delay);
  };

  const handleUserInput = (input) => {
    // Add user message
    addMessage({ sender: 'user', text: input.label || input });

    // Process input based on current flow state
    simulateBotTyping(() => processInput(input.value || input));
  };

  const processInput = (input) => {
    const textInput = typeof input === 'string' ? input.toLowerCase() : '';

    // Handle Wizard Flow
    if (input === 'start_wizard' || (flowState === 'initial' && ['yes', 'yeah', 'yep', 'ready'].includes(textInput))) {
      setFlowState('age');
      addMessage({
        sender: 'bot',
        text: "Great! Let's check if you're eligible to vote in India.\n\nFirst, what is your age?",
      });
      return;
    }

    if (flowState === 'age') {
      const age = parseInt(textInput);
      if (isNaN(age) || age <= 0 || age > 120) {
        addMessage({ sender: 'bot', text: "Please enter a valid age as a number (e.g., 25)." });
        return;
      }
      setTempData(prev => ({ ...prev, age }));
      setFlowState('citizenship');
      addMessage({
        sender: 'bot',
        text: "Got it. Are you an Indian citizen?",
        quickReplies: [
          { label: "Yes", value: "cit_yes" },
          { label: "No", value: "cit_no" }
        ]
      });
      return;
    }

    if (flowState === 'citizenship') {
      const isCitizen = input === 'cit_yes' || ['yes', 'y'].includes(textInput);
      const isNotCitizen = input === 'cit_no' || ['no', 'n'].includes(textInput);
      
      if (!isCitizen && !isNotCitizen) {
        addMessage({ sender: 'bot', text: "Please answer with Yes or No. Are you an Indian citizen?", quickReplies: [{label: "Yes", value: "cit_yes"}, {label:"No", value:"cit_no"}] });
        return;
      }

      setTempData(prev => ({ ...prev, citizenship: isCitizen }));
      
      // Eligibility check logic early exit
      if (tempData.age < 18 || !isCitizen) {
        setFlowState('ineligible');
        updateUserData({ age: tempData.age, citizenship: isCitizen });
        addMessage({
          sender: 'bot',
          text: "Based on the rules, you are not yet eligible to vote.\n\n" + 
                (tempData.age < 18 ? "You must be at least 18 years old. " : "") +
                (!isCitizen ? "You must be an Indian citizen." : ""),
          quickReplies: [{ label: "Ask a question", value: "free_chat" }, { label: "Start over", value: "restart" }]
        });
        return;
      }

      setFlowState('registered');
      addMessage({
        sender: 'bot',
        text: "Almost done! Are you already registered to vote (is your name on the electoral roll)?",
        quickReplies: [
          { label: "Yes, I am", value: "reg_yes" },
          { label: "No / I don't know", value: "reg_no" }
        ]
      });
      return;
    }

    if (flowState === 'registered') {
      const isRegistered = input === 'reg_yes' || ['yes', 'y'].includes(textInput);
      
      updateUserData({ 
        age: tempData.age, 
        citizenship: tempData.citizenship, 
        isRegistered 
      });

      setFlowState('free_chat');

      if (isRegistered) {
        addMessage({
          sender: 'bot',
          text: "🎉 You're all set! You are eligible and registered to vote.\n\nHere are the general phases of an Indian election:\n1. Registration\n2. Campaigning\n3. Voting Day\n4. Counting",
          quickReplies: [
            { label: "See Official Timeline", value: "nav_timeline" },
            { label: "Ask a question", value: "free_chat" }
          ]
        });
      } else {
        addMessage({
          sender: 'bot',
          text: "You are eligible to vote, but you need to register first!\n\nYou can register online by filling Form 6 on the official ECI Voter Portal (voters.eci.gov.in).",
          quickReplies: [
            { label: "How to register?", value: "how_to_register" },
            { label: "See Timeline", value: "nav_timeline" }
          ]
        });
      }
      return;
    }

    // Handle Free Chat / Global Commands
    if (input === 'free_chat') {
      setFlowState('free_chat');
      addMessage({ sender: 'bot', text: "Sure, what would you like to know?" });
      return;
    }

    if (input === 'nav_timeline') {
      navigate('/timeline');
      return;
    }

    if (input === 'restart') {
      setFlowState('initial');
      setTempData({ age: null, citizenship: null, isRegistered: null });
      setMessages([{
        id: Date.now(),
        sender: 'bot',
        text: "Let's start over. Ready?",
        quickReplies: [{ label: "Yes, let's start", value: "start_wizard" }]
      }]);
      return;
    }

    // Match intents for free chat
    const matchedIntent = intents.find(intent => 
      intent.keywords.some(keyword => textInput.includes(keyword))
    );

    if (matchedIntent) {
      addMessage({ sender: 'bot', text: matchedIntent.response });
    } else {
      addMessage({ 
        sender: 'bot', 
        text: "I'm not quite sure about that. I can help you check your eligibility or answer basic questions about the Indian voting process.",
        quickReplies: [
          { label: "Check Eligibility", value: "start_wizard" },
          { label: "What is NOTA?", value: "What is NOTA?" }
        ]
      });
    }
  };

  // Get current message's quick replies (only show for the latest message)
  const latestMessage = messages[messages.length - 1];
  const activeQuickReplies = latestMessage?.sender === 'bot' ? latestMessage.quickReplies : null;

  return (
    <div className="max-w-md mx-auto h-[calc(100dvh-10rem)] min-h-[450px] flex flex-col bg-slate-50 border border-slate-200 shadow-xl rounded-3xl overflow-hidden mt-2">
      {/* Chat Header */}
      <div className="bg-brand-primary text-white p-4 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold">Voting Assistant 🇮🇳</h2>
            <div className="text-xs text-brand-primary-foreground/80 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full inline-block"></span> Online
            </div>
          </div>
        </div>
        <button 
          onClick={() => processInput('restart')}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
          title="Restart Chat"
        >
          <RefreshCcw className="w-5 h-5" />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 scroll-smooth">
        <AnimatePresence>
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isTyping && (
            <MessageBubble key="typing" message={{ sender: 'bot', isTyping: true }} />
          )}
        </AnimatePresence>
        <div ref={chatEndRef} />
      </div>

      {/* Quick Replies Area */}
      {!isTyping && activeQuickReplies && (
        <div className="px-4">
          <QuickReplies options={activeQuickReplies} onSelect={handleUserInput} />
        </div>
      )}

      {/* Input Area */}
      <InputBox onSend={handleUserInput} disabled={isTyping} />
    </div>
  );
};

export default Chatbot;
