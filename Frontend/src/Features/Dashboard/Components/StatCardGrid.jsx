import React from "react";

const StatCardGrid = ({ stats }) => {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-[20px]">
                {stat.icon}
              </span>
            </div>
            
          </div>
          <div className="mt-4">
            <p className="text-2xl font-semibold text-zinc-900">{stat.value}</p>
            <p className="text-sm text-zinc-500">{stat.label}</p>
          </div>
        </article>
      ))}
    </section>
  );
};

export default StatCardGrid;
