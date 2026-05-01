import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../context/UserContext';
import electionData from '../data/electionData.json';
import { Calendar, Clock, MapPin, ExternalLink, ChevronRight, Info, Globe } from 'lucide-react';

const Timeline = () => {
  const navigate = useNavigate();
  const { userData } = useUser();
  
  // Default to General Indian Election data
  const currentElectionInfo = electionData.find(
    e => e.country === 'India' && (e.state === userData.state || e.state === 'General')
  ) || electionData[0];

  const events = [
    {
      title: "Voter Registration (Form 6)",
      date: currentElectionInfo.registrationDeadline,
      desc: "Enroll in the electoral roll to get your voter card.",
      type: "deadline",
      color: "bg-red-500"
    },
    {
      title: "Campaigning Period",
      date: currentElectionInfo.earlyVoting[0],
      desc: "Parties and candidates present their vision to the public.",
      type: "start",
      color: "bg-blue-500"
    },
    {
      title: "Polling Day (Voting)",
      date: currentElectionInfo.electionDate,
      desc: "The most important day. Cast your vote at the assigned booth.",
      type: "main",
      color: "bg-brand-primary"
    },
    {
      title: "Counting & Results",
      date: new Date(new Date(currentElectionInfo.electionDate).getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      desc: "Official declaration of the winners.",
      type: "result",
      color: "bg-green-600"
    }
  ].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="space-y-12 py-8 px-4">
      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 text-brand-primary rounded-full text-sm font-bold">
          <Globe className="w-4 h-4" />
          India General Elections
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Election Timeline</h1>
      </header>

      {/* Countdown Timer */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-1 text-center md:text-left">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Countdown to Polling Day</p>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">
            {Math.ceil((new Date(currentElectionInfo.electionDate) - new Date()) / (1000 * 60 * 60 * 24))} Days Left
          </h2>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl font-bold border border-slate-100 shadow-inner">
              {Math.floor((new Date(currentElectionInfo.electionDate) - new Date()) / (1000 * 60 * 60 * 24))}
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase mt-1">Days</span>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl font-bold border border-slate-100 shadow-inner">
              {new Date().getHours()}
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase mt-1">Hrs</span>
          </div>
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-8 space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
        {events.map((event, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className={`absolute -left-[27px] top-1.5 w-6 h-6 rounded-full border-4 border-white ${event.color} shadow-sm group-hover:scale-125 transition-transform z-10`} />
            
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${event.color} text-white`}>
                  {new Date(event.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed">{event.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Official Links */}
      <section className="space-y-6 pt-12">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <ExternalLink className="w-6 h-6 text-slate-400" />
          ECI Official Resources
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentElectionInfo.officialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 hover:border-brand-primary group transition-all"
            >
              <div className="space-y-1">
                <div className="font-bold text-slate-900 group-hover:text-brand-primary transition-colors">{link.name}</div>
                <div className="text-sm text-slate-500">{link.url.split('/')[2]}</div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
            </a>
          ))}
        </div>
      </section>

      {/* State Info Callout */}
      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 flex gap-4">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
          <Info className="w-6 h-6 text-brand-primary" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-slate-900">Check State-Specific Dates</h4>
          <p className="text-sm text-slate-500 leading-relaxed">
            While these are general phases, your specific voting date depends on your constituency. 
            Check the official ECI schedule for details.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
