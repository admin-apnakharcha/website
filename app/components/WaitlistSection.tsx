"use client";

import { useState } from "react";

const WaitlistSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("MVP Waitlist");
    const body = encodeURIComponent(`Please add me to the waitlist. Email: ${email}`);
    window.location.href = `mailto:hello@apnakharcha.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="waitlist" className="px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl border border-black/10 shadow-xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-soft mb-2">Waitlist</p>
              <h2 className="text-3xl md:text-4xl font-bold text-ink">Get early access</h2>
              <p className="text-mid mt-3 max-w-xl">
                Be the first to try Apna Kharcha when the MVP launches on August 15, 2026.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="w-full md:w-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  className="w-full sm:w-72 px-5 py-3 rounded-full border border-black/10 focus:outline-none focus:ring-2 focus:ring-black/20"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-black text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Join Waitlist
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaitlistSection;
