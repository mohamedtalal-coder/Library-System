import React from "react";
import Button from "../../../Common/Components/Buttons/Button";

const DashboardHeader = ({
  userName,
  dateLabel,
  onPrimaryAction,
  onSecondaryAction,
}) => {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-zinc-100 bg-white p-6 md:p-8">
      <div className="absolute -right-24 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-[#f0d6b3] via-[#f7e5cf] to-transparent blur-2xl" />
      <div className="absolute -left-24 -bottom-24 h-56 w-56 rounded-full bg-gradient-to-tr from-[#c7d9ef] via-[#e6eef8] to-transparent blur-2xl" />
      <div className="relative flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
            {dateLabel}
          </p>
          <h1 className="font-heading text-3xl md:text-4xl text-zinc-900">
            Welcome back, {userName}
          </h1>
          <p className="text-sm md:text-base text-zinc-500 max-w-2xl">
            Your reading studio is ready. Track progress, surface insights, and
            keep the library flow organized.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex items-center gap-3 rounded-full bg-zinc-100 px-4 py-3 text-sm text-zinc-500">
            <span className="material-symbols-outlined text-[18px]">
              search
            </span>
            <input
              className="w-full md:w-72 bg-transparent outline-none"
              placeholder="Search by title, author, or tag"
              type="text"
            />
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onSecondaryAction}>
              Manage shelves
            </Button>
            <Button variant="primary" size="sm" onClick={onPrimaryAction}>
              Add new book
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardHeader;
