import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-4xl font-bold font-heading text-zinc-900">Privacy Policy</h1>
      <p className="text-zinc-500 mt-3 text-sm">
        This summary explains how Book Haven handles your data.
      </p>

      <div className="mt-10 space-y-6">
        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">What we collect</h2>
          <p className="text-sm text-zinc-600 mt-2">
            We store your name, email, and borrowing activity to operate the library experience.
          </p>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">How we use data</h2>
          <p className="text-sm text-zinc-600 mt-2">
            Your data is used to manage checkouts, waitlists, and personalized views like your profile.
          </p>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Your choices</h2>
          <p className="text-sm text-zinc-600 mt-2">
            You can update your profile details at any time from the profile page.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
