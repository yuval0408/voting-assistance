import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, BookOpen, Search, ChevronDown, MessageCircle } from 'lucide-react';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      q: "How do I check if I'm on the Electoral Roll?",
      a: "You can check your name on the electoral roll at the ECI Voter Portal (voters.eci.gov.in) by searching with your EPIC number or personal details.",
      category: "Registration"
    },
    {
      q: "What is an EPIC card?",
      a: "EPIC stands for Electors Photo Identity Card. It is the official identity card issued by the Election Commission of India to all eligible voters.",
      category: "Requirements"
    },
    {
      q: "Can I vote without an EPIC card?",
      a: "Yes, if your name is in the electoral roll, you can vote by showing other approved photo IDs like Aadhaar Card, PAN Card, or Passport.",
      category: "Requirements"
    },
    {
      q: "What is a VVPAT?",
      a: "Voter Verifiable Paper Audit Trail (VVPAT) is an independent system attached to EVMs that allows voters to verify that their votes are cast as intended.",
      category: "Voting Process"
    }
  ];

  const glossary = [
    { term: "Ballot", definition: "A document used to cast a vote in an election." },
    { term: "Constituency", definition: "A body of voters in a specified area who elect a representative to a legislative body." },
    { term: "Election Day", definition: "The final day on which votes can be cast in a public election." },
    { term: "NOTA", definition: "None of the Above - a ballot option that allows the voter to indicate disapproval of all candidates." },
    { term: "Voter ID", definition: "A piece of identification required to verify a voter's identity at the polls." }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-16 py-8">
      {/* Search Header */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-slate-900">Knowledge Center</h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Get quick answers to common questions and understand the terminology of democracy.
        </p>
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search questions or terms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-brand-primary/50 outline-none transition-all shadow-sm bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* FAQ Section */}
        <section className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-brand-primary" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-slate-800">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${activeIndex === idx ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Glossary Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-brand-secondary" />
            Glossary
          </h2>
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
            {glossary.map((item, idx) => (
              <div key={idx} className="space-y-2 group">
                <div className="font-bold text-slate-900 group-hover:text-brand-secondary transition-colors">
                  {item.term}
                </div>
                <div className="text-sm text-slate-500 leading-relaxed">
                  {item.definition}
                </div>
                {idx < glossary.length - 1 && <div className="h-px bg-slate-100 w-full pt-4" />}
              </div>
            ))}
          </div>
          
          <div className="p-6 bg-brand-primary/5 rounded-3xl border border-brand-primary/10 space-y-4">
            <h3 className="font-bold text-brand-primary flex items-center gap-2">
              <HelpCircle className="w-4 h-4" />
              Need more help?
            </h3>
            <p className="text-sm text-slate-600">
              Check out official government sources for the most up-to-date and specific information for your area.
            </p>
            <button 
              onClick={() => window.open('https://voters.eci.gov.in/', '_blank')}
              className="text-sm font-bold text-brand-primary hover:underline"
            >
              Visit ECI Voter Portal →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default FAQ;
