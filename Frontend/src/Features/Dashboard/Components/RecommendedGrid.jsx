import React from "react";
import Button from "../../../Common/Components/Buttons/Button";

const RecommendedGrid = ({ items }) => {
  return (
    <section className="rounded-2xl border border-zinc-100 bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg text-zinc-900">Curated picks</h2>
        <Button variant="ghost" size="sm">
          Refresh
        </Button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex gap-4 rounded-xl border border-zinc-100 bg-zinc-50 p-4"
          >
            <div className="h-24 w-16 rounded-lg bg-gradient-to-br from-[#111827] via-[#384a6d] to-[#9aa7c0]" />
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-zinc-900">
                  {item.title}
                </p>
                <p className="text-xs text-zinc-500">{item.author}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>{item.genre}</span>
                <span>•</span>
                <span>{item.runtime}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default RecommendedGrid;
