import React from "react";

const ReadingGoals = ({ goals }) => {
  return (
    <section className="rounded-2xl border border-zinc-100 bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg text-zinc-900">Reading goals</h2>
        <button className="text-sm text-primary hover:underline">
          Update
        </button>
      </div>
      <div className="mt-6 space-y-5">
        {goals.map((goal) => (
          <div key={goal.label}>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-600">{goal.label}</span>
              <span className="font-semibold text-zinc-900">
                {goal.current}/{goal.target}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${goal.progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-zinc-400">{goal.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReadingGoals;