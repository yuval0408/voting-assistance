import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Clock, HelpCircle, ArrowRight, MessageSquare } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-12 py-8">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-semibold tracking-wide uppercase">
            Empowering Your Voice
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
            Indian Elections <span className="text-brand-secondary">Simplified</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Your personalized guide to participating in the world's largest democracy. 
            Check eligibility, track phases, and find official ECI resources.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => navigate('/chatbot')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-brand-primary hover:bg-brand-primary/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all transform hover:scale-105 shadow-lg"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Chat with Assistant</span>
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate('/faq')}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white border-2 border-slate-200 hover:border-brand-primary text-slate-700 px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-sm"
          >
            Learn More
          </button>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
        {[
          {
            title: "Eligibility Checker",
            desc: "Instantly find out if you can vote in your region based on age and residency.",
            icon: ShieldCheck,
            color: "text-blue-500",
            bg: "bg-blue-50"
          },
          {
            title: "Smart Deadlines",
            desc: "Never miss an election date with our interactive countdown and timeline.",
            icon: Clock,
            color: "text-red-500",
            bg: "bg-red-50"
          },
          {
            title: "Simplified Jargon",
            desc: "Clear explanations of complex voting terms and official requirements.",
            icon: HelpCircle,
            color: "text-amber-500",
            bg: "bg-amber-50"
          }
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group"
          >
            <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <feature.icon className={`w-6 h-6 ${feature.color}`} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Quick Tools Section */}
      <section className="bg-brand-primary text-white rounded-3xl p-8 md:p-12 shadow-xl overflow-hidden relative">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Ready to take the next step?</h2>
            <p className="text-brand-primary-foreground/80 text-lg">
              Check your registration status or find your polling station in seconds.
            </p>
          </div>
          <div className="flex flex-col space-y-3">
            <button className="flex items-center justify-between p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-left group">
              <div>
                <div className="font-bold">Next Step Recommender</div>
                <div className="text-sm opacity-80">Personalized action plan</div>
              </div>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </button>
            <button className="flex items-center justify-between p-4 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-left group">
              <div>
                <div className="font-bold">Check Deadline Countdown</div>
                <div className="text-sm opacity-80">Real-time alerts for your area</div>
              </div>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl"></div>
      </section>
    </div>
  );
};

export default Home;
