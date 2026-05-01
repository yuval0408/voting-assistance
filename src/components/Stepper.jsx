import React from 'react';
import { Check } from 'lucide-react';

const Stepper = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-center w-full mb-8">
      {steps.map((step, idx) => (
        <React.Fragment key={idx}>
          <div className="flex flex-col items-center relative">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                idx < currentStep
                  ? 'bg-green-500 text-white'
                  : idx === currentStep
                  ? 'bg-brand-primary text-white ring-4 ring-brand-primary/20'
                  : 'bg-slate-200 text-slate-500'
              }`}
            >
              {idx < currentStep ? (
                <Check className="w-6 h-6" />
              ) : (
                <span className="font-bold">{idx + 1}</span>
              )}
            </div>
            <span
              className={`absolute top-12 whitespace-nowrap text-xs font-bold uppercase tracking-wider hidden sm:block ${
                idx === currentStep ? 'text-brand-primary' : 'text-slate-400'
              }`}
            >
              {step}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div
              className={`h-1 w-full max-w-[60px] mx-2 rounded transition-all duration-300 ${
                idx < currentStep ? 'bg-green-500' : 'bg-slate-200'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Stepper;
