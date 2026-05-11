import React from "react";

const InsightPanel = ({ insights }) => {
  return (
    <section className="rounded-2xl border border-zinc-100 bg-white p-6">
      <h2 className="font-heading text-lg text-zinc-900">Operational insights</h2>
      <div className="mt-6 space-y-4">
        {insights.map((insight) => (
          <div
            key={insight.label}
            className="rounded-xl border border-zinc-100 bg-zinc-50 p-4"
          >
            <p className="text-sm font-semibold text-zinc-900">
              {insight.label}
            </p>
            <p className="text-xs text-zinc-500 mt-1">{insight.detail}</p>
            <p className="text-xs text-zinc-400 mt-2">{insight.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InsightPanel;
