import React from "react";

const HelpCenterPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-4xl font-bold font-heading text-zinc-900">Help Center</h1>
      <p className="text-zinc-500 mt-3 text-sm">
        Quick answers to common questions about Book Haven.
      </p>

      <div className="mt-10 space-y-6">
        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Borrowing</h2>
          <p className="text-sm text-zinc-600 mt-2">
            Borrow an available book, or join the waitlist if it is currently in use.
          </p>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Returning</h2>
          <p className="text-sm text-zinc-600 mt-2">
            Return books from the library card or your profile borrowed list.
          </p>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Account updates</h2>
          <p className="text-sm text-zinc-600 mt-2">
            Update your profile details from the profile page.
          </p>
        </section>
      </div>
    </div>
  );
};

export default HelpCenterPage;
