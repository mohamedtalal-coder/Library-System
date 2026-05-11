import React from "react";
const FeaturedGrid = () => {
  return (
    // Used var(--color-surface) for the section background
    <div className="grid grid-cols-12 gap-6 p-8 min-h-screen">
      {/* 1. Hero Card: The Catalog Reimagined */}
      <div className="col-span-12 bg-white rounded-[32px] overflow-hidden grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto border border-zinc-200">
        {/* Left Content */}
        <div className="p-12 flex flex-col justify-center">
          <h1 className="font-heading text-5xl font-bold tracking-tight text-zinc-900">
            The Catalog Reimagined
          </h1>

          <p className="mt-4 font-body text-secondary text-lg leading-relaxed">
            Browse thousands of titles with our high-density editorial grid that
            puts book covers and typography at the center.
          </p>

          <div className="mt-8 space-y-5">
            {[
              "Real-time availability status",
              "One-click reservation system",
              "Student-curated collections",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                {/* Material Symbol: Check Circle using primary color */}
                <span className="material-symbols-outlined text-primary text-[24px]">
                  check_circle
                </span>
                <span className="font-body text-lg text-zinc-800">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image Container */}
        <div className="bg-[#e8e5df] flex items-center justify-center p-10">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZzAh10qnSXeBuEbjnru5qYVv56j9_R85Xn02FsNLzAVn_VlTohUruJeob52uR5VKq-KRMpkYx2_ZD_KeV8lhsO0AkZuK7QBJPFonJntiFdu1B54bkLt4yAEgpB6T1u-DWDCpsRfMyu97iDl5pm2gfvd3hYsSC8W7Hc3yvO4TgaheU0pxKzWWzGqCtB53kXLVc6HTmZi3rfRDu95_tjo6B1q--HHBqlOWvsnZEWwFlz3rl2BDosReKN7gtuDIrDmD1Xft8XyRq6DI"
            alt="Book"
            className="w-[80%] object-contain drop-shadow-2xl rotate-2"
          />
        </div>
      </div>

      {/* 2. Due Date Card: Smart Alerts */}
      <div className="col-span-12 lg:col-span-4 bg-white rounded-[32px] p-10 border border-zinc-100 flex flex-col justify-between min-h-[200px]">
        <div className="flex justify-between items-center">
          <span className="material-symbols-outlined text-warning text-3xl">
            notifications_active
          </span>
          {/* Badge using your theme's badge container color */}
          <div className="inline-flex px-4 py-1 rounded-full bg-warning text-[10px] font-bold tracking-widest uppercase">
            Smart Alerts
          </div>
        </div>

        <div>
          <h2 className="font-heading text-3xl font-semibold text-zinc-900">
            Never Miss a Due Date
          </h2>
          <p className="mt-4 font-body text-secondary leading-relaxed text-lg">
            Gentle reminders sent to your inbox 48 hours before a book is due
            back.
          </p>
        </div>
      </div>

      {/* 3. Stats Card: Reading Stats */}
      <div className="col-span-12 lg:col-span-8 bg-[#ececec] rounded-[32px] p-12 flex flex-col lg:flex-row gap-12 justify-between items-center">
        <div className="w-full">
          <h2 className="font-heading text-4xl font-semibold text-zinc-900">
            Reading Stats
          </h2>
          <p className="mt-4 font-body text-secondary text-lg">
            Visualize your progress with personalized reading metrics and
            achievement badges.
          </p>

          {/* Progress Bar using primary color */}
          <div className="mt-10">
            <div className="w-full h-2.5 bg-white rounded-full overflow-hidden">
              <div className="w-[75%] h-full bg-primary rounded-full" />
            </div>
            <div className="flex justify-between mt-3 text-xs font-bold uppercase tracking-wide text-secondary">
              <span>12 books this semester</span>
              <span className="text-primary font-bold">75% of goal</span>
            </div>
          </div>
        </div>

        {/* Stats Boxes */}
        <div className="flex gap-4 w-full">
          <div className="flex-1 bg-white rounded-[24px] px-8 py-8 shadow-sm text-center min-w-[140px]">
            <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">
              Hours
            </p>
            <h3 className="font-heading text-4xl font-bold mt-2 text-zinc-900">
              128
            </h3>
          </div>

          <div className="flex-1 bg-white rounded-[24px] px-8 py-8 shadow-sm text-center min-w-[140px]">
            <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">
              Rank
            </p>
            <h3 className="font-heading text-4xl font-bold mt-2 text-primary">
              Top 5%
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedGrid;
