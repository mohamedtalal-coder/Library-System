import React from "react";

const TermsOfServicePage = () => {
  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-4xl font-bold font-heading text-zinc-900">Terms of Service</h1>
      <p className="text-zinc-500 mt-3 text-sm">
        By using Book Haven, you agree to the terms below.
      </p>

      <div className="mt-10 space-y-6">
        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Account responsibility</h2>
          <p className="text-sm text-zinc-600 mt-2">
            Keep your login information secure and up to date.
          </p>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Borrowing rules</h2>
          <p className="text-sm text-zinc-600 mt-2">
            Return items on time and follow the library guidelines set by administrators.
          </p>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Service availability</h2>
          <p className="text-sm text-zinc-600 mt-2">
            We aim to keep the service online, but maintenance or outages may occur.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
