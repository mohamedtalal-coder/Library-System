// Components/Profile/SecurityItem.jsx
import React from "react";

const SecurityItem = ({ icon, label, value }) => (
  <div className="flex items-center justify-between p-4 hover:bg-zinc-50 rounded-2xl transition-colors group cursor-pointer">
    <div className="flex items-center gap-4">
      <span className="material-symbols-outlined text-zinc-400">{icon}</span>
      <div>
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none mb-1">{label}</p>
        <p className="text-sm font-bold text-zinc-800">{value}</p>
      </div>
    </div>
    <span className="material-symbols-outlined text-zinc-300 text-sm">chevron_right</span>
  </div>
);

export default SecurityItem;