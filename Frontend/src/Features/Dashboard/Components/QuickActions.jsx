import React from "react";

const QuickActions = ({ actions }) => {
  return (
    <section className="rounded-2xl border border-zinc-100 bg-white p-6">
      <h2 className="font-heading text-lg text-zinc-900">Quick Actions</h2>
      <div className="mt-6 space-y-3">
        {actions.map((action) => (
          <button
            key={action.label}
            onClick={action.onClick}
            className="flex w-full items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50 px-4 py-3 text-left text-sm font-medium text-zinc-700 transition hover:border-primary/30 hover:bg-primary/5"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[20px] text-primary">{action.icon}</span>
              <span>{action.label}</span>
            </div>
            <span className="text-xs text-zinc-400">{action.meta}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;
