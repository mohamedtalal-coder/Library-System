// Components/Profile/DetailedActivity.jsx
import React from "react";

const DetailedActivity = ({ icon, text, time }) => (
  <div className="flex gap-6 relative">
    <div className="size-12 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 z-10 shrink-0 border border-zinc-100">
      <span className="material-symbols-outlined text-xl">{icon}</span>
    </div>
    <div className="pt-1">
      <p className="text-sm text-zinc-600 leading-relaxed">{text}</p>
      <p className="text-xs text-zinc-400 mt-1 font-medium">{time}</p>
    </div>
  </div>
);

export default DetailedActivity;