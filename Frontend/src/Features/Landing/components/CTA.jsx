import React from "react";
import Button from "../../../Common/Components/Buttons/Button";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../../Common/Store/useAuthStore";

const CTA = () => {
  const navigate = useNavigate();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const user = useAuthStore((state) => state.user);

  const stats = [
    { value: "15k+", label: "Active Readers" },
    { value: "42k", label: "Books Borrowed" },
    { value: "98%", label: "On-time Returns" },
    { value: "24/7", label: "Digital Access" },
  ];

  return (
    <section className="px-8 py-20">
      {/* Stats */}
      <div className="bg-white px-8 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h2 className="text-5xl font-semibold tracking-tight">{stat.value}</h2>
              <p className="mt-3 text-zinc-500 text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Card */}
      <div className="mx-auto mt-24 bg-primary rounded-[48px] px-8 py-24 text-center">
        <h1 className="text-5xl lg:text-7xl font-semibold text-on-primary tracking-tight leading-tight max-w-4xl mx-auto">
          Ready to find your next great read?
        </h1>
        <p className="mt-8 text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
          Join thousands of students who are making their reading habits more
          organized and productive.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              if (isLoggedIn) {
                navigate(user?.priority === 1 ? "/dashboard" : "/library");
              } else {
                navigate("/auth", { state: { isLogin: false } });
              }
            }}
          >
            {isLoggedIn ? "Go to Library" : "Get Started Now"}
          </Button>
          <Button variant="primary" size="lg" className="bg-white/20 text-white border border-white/30 hover:bg-white/30" onClick={() => navigate("/library")}>
            View Catalog
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
