import React from "react";

const ActivityList = ({ items }) => {
  return (
    <section className="rounded-2xl border border-zinc-100 bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg text-zinc-900">Recent activity</h2>
        <button className="text-sm text-primary hover:underline">
          View all
        </button>
      </div>
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-4 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-zinc-900">
                {item.title}
              </p>
              <p className="text-xs text-zinc-500">{item.meta}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {item.status}
              </span>
              <span className="text-xs text-zinc-400">{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ActivityList;
