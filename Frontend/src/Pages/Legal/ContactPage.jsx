import React from "react";

const ContactPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-4xl font-bold font-heading text-zinc-900">Contact Us</h1>
      <p className="text-zinc-500 mt-3 text-sm">
        Reach out to the library team for support or feedback.
      </p>

      <div className="mt-10 space-y-6">
        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Email</h2>
          <p className="text-sm text-zinc-600 mt-2">support@bookhaven.local</p>
        </section>

        <section className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900">Office hours</h2>
          <p className="text-sm text-zinc-600 mt-2">Sunday - Thursday, 9:00 AM - 4:00 PM</p>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;
