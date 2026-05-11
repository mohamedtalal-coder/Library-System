// Components/Profile/QuickStat.jsx
import React from "react";

const QuickStat = ({ icon, value, label, color, bg }) => (
  <div className="bg-white rounded-[32px] p-8 border border-zinc-100 shadow-sm flex items-center gap-6">
    <div
      className={`size-14 ${bg} ${color} rounded-2xl flex items-center justify-center`}
    >
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <div>
      <p className="text-3xl font-bold text-zinc-900 leading-none mb-1">
        {value}
      </p>
      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
        {label}
      </p>
    </div>
  </div>
);

export default QuickStat;
