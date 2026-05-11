// Components/Profile/GoalProgress.jsx
import React from "react";

const GoalProgress = ({ current, total }) => {
  const percentage = (current / total) * 100;
  
  return (
    <div className="text-center">
      <div className="relative size-48 mx-auto mb-6 flex items-center justify-center">
        <svg className="size-full -rotate-90">
          <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-zinc-100" />
          <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="502" strokeDashoffset={502 - (502 * percentage) / 100} className="text-primary transition-all duration-1000" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-zinc-900">{current}</span>
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">of {total} books</span>
        </div>
      </div>
      <p className="text-sm text-zinc-500 leading-relaxed px-4">
        You're <span className="font-bold text-primary">{percentage}%</span> of the way!
      </p>
    </div>
  );
};

export default GoalProgress;