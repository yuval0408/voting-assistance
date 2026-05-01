import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '../context/UserContext';
import Stepper from '../components/Stepper';
import electionData from '../data/electionData.json';
import { ChevronRight, ChevronLeft, CheckCircle, AlertCircle, Globe, Clock, UserCheck, HelpCircle } from 'lucide-react';

const Wizard = () => {
  const navigate = useNavigate();
  const { userData, updateUserData } = useUser();
  const [step, setStep] = useState(0);
  const steps = ["Welcome", "Eligibility", "Timeline", "Guidance"];

  const nextStep = () => setStep(s => Math.min(s + 1, steps.length - 1));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  const isEligible = userData.age >= 18 && userData.citizenship;

  const containerVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  const indianElectionData = electionData[0]; // Hardcoded to India General

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <Stepper steps={steps} currentStep={step} />

      <div className="mt-8 md:mt-16 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="h-2 bg-slate-100">
          <motion.div 
            className="h-full bg-brand-primary" 
            initial={{ width: 0 }}
            animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>

        <div className="p-8 md:p-12 min-h-[450px] flex flex-col">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="welcome"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-6 text-center py-4"
              >
                <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Globe className="w-10 h-10 text-brand-primary" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Voting Assistance India</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  Namaste! We'll guide you through the process of participating in the Indian democratic process. 
                  This will take less than 2 minutes.
                </p>
                <button
                  onClick={nextStep}
                  className="mt-8 px-8 py-4 bg-brand-primary text-white rounded-xl font-bold hover:bg-brand-primary/90 transition-all w-full md:w-auto"
                >
                  Start Check
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="eligibility"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-8"
              >
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-slate-900">Are you eligible to vote in India?</h2>
                  <p className="text-slate-500">Based on Election Commission of India (ECI) rules.</p>
                </div>

                <div className="space-y-6">
                  {/* Age Input */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700">How old are you?</label>
                    <input 
                      type="number"
                      value={userData.age}
                      onChange={(e) => updateUserData({ age: parseInt(e.target.value) || 0 })}
                      className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-brand-primary/50 outline-none"
                    />
                  </div>

                  {/* Citizenship Toggle */}
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-slate-50">
                    <span className="font-medium text-slate-700">Are you an Indian Citizen?</span>
                    <button 
                      onClick={() => updateUserData({ citizenship: !userData.citizenship })}
                      className={`px-6 py-2 rounded-lg font-bold transition-all ${userData.citizenship ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-500'}`}
                    >
                      {userData.citizenship ? 'Yes' : 'No'}
                    </button>
                  </div>

                  {/* Registered Toggle */}
                  <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-slate-50">
                    <span className="font-medium text-slate-700">Already in the Electoral Roll?</span>
                    <button 
                      onClick={() => updateUserData({ isRegistered: !userData.isRegistered })}
                      className={`px-6 py-2 rounded-lg font-bold transition-all ${userData.isRegistered ? 'bg-brand-primary text-white' : 'bg-slate-200 text-slate-500'}`}
                    >
                      {userData.isRegistered ? 'Yes' : 'No'}
                    </button>
                  </div>
                </div>

                {/* Eligibility Result */}
                <div className={`p-4 rounded-xl border ${isEligible ? 'bg-green-50 border-green-100 text-green-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
                  {isEligible ? (
                    <div className="flex gap-3 items-center">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-bold">You are eligible to vote!</span>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="flex gap-3 items-center">
                        <AlertCircle className="w-5 h-5" />
                        <span className="font-bold">Not yet eligible</span>
                      </div>
                      <p className="text-sm opacity-80 pl-8">
                        {userData.age < 18 && "Minimum age is 18. "}
                        {!userData.citizenship && "You must be an Indian citizen to vote."}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex justify-between pt-8">
                  <button onClick={prevStep} className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-800 transition-colors">
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                  <button 
                    onClick={nextStep} 
                    className="px-8 py-3 bg-brand-primary text-white rounded-xl font-bold hover:bg-brand-primary/90 transition-all"
                  >
                    Next: Timeline
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="timeline"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-8"
              >
                <div className="space-y-2 text-center">
                  <h2 className="text-2xl font-bold text-slate-900">Election Phases in India</h2>
                  <p className="text-slate-500">Key stages of the general election process.</p>
                </div>

                <div className="space-y-4">
                  {indianElectionData.phases.map((phase, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center font-bold text-brand-primary shrink-0">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{phase.name}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{phase.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between pt-8">
                  <button onClick={prevStep} className="flex items-center gap-2 text-slate-500 font-bold hover:text-slate-800 transition-colors">
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                  <button 
                    onClick={nextStep} 
                    className="px-8 py-3 bg-brand-primary text-white rounded-xl font-bold hover:bg-brand-primary/90 transition-all"
                  >
                    Next: Final Guidance
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="guidance"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="space-y-8"
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <UserCheck className="w-10 h-10 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">Next Steps for You</h2>
                  <p className="text-slate-500">Based on your eligibility and registration status.</p>
                </div>

                <div className="space-y-4">
                  {!userData.isRegistered && isEligible && (
                    <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 space-y-3">
                      <h4 className="font-bold text-amber-900 flex items-center gap-2">
                        <HelpCircle className="w-5 h-5" />
                        Action Required: Register Now
                      </h4>
                      <p className="text-sm text-amber-800">
                        You are eligible but not yet registered. You can fill **Form 6** online at the ECI Voter Portal to get your name on the electoral roll.
                      </p>
                      <a href="https://voters.eci.gov.in/" target="_blank" className="inline-block px-4 py-2 bg-amber-500 text-white rounded-lg font-bold text-sm shadow-sm">
                        Register Online
                      </a>
                    </div>
                  )}

                  {userData.isRegistered && isEligible && (
                    <div className="p-6 bg-green-50 rounded-2xl border border-green-100 space-y-3">
                      <h4 className="font-bold text-green-900 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        You're All Set!
                      </h4>
                      <p className="text-sm text-green-800">
                        Since you're already registered, keep your Voter ID ready and check your polling station as the election date approaches.
                      </p>
                    </div>
                  )}

                  {!isEligible && (
                    <div className="p-6 bg-slate-100 rounded-2xl border border-slate-200 space-y-3">
                      <h4 className="font-bold text-slate-700 flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        Future Voter
                      </h4>
                      <p className="text-sm text-slate-600">
                        Wait until you turn 18 or meet the citizenship requirements. Meanwhile, you can learn about the candidates and parties!
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-4">
                  <button 
                    onClick={() => navigate('/timeline')}
                    className="w-full py-4 bg-brand-primary text-white rounded-xl font-bold hover:bg-brand-primary/90 transition-all flex items-center justify-center gap-2"
                  >
                    View Official Timeline <ChevronRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setStep(0)}
                    className="w-full py-4 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-all"
                  >
                    Restart Wizard
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Wizard;
