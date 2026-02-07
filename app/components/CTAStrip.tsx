const CTAStrip = () => {
  return (
    <section className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="bg-black text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/60 mb-2">Get Involved</p>
            <h2 className="text-3xl md:text-4xl font-bold">Join the MVP movement</h2>
            <p className="text-white/70 mt-3">
              Students get early access. Vendors get direct campus reach.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#waitlist"
              className="px-7 py-3 bg-white text-black rounded-full font-semibold shadow-md"
            >
              Join Waitlist
            </a>
            <a
              href="mailto:vendors@apnakharcha.com?subject=Partnership%20Inquiry"
              className="px-7 py-3 bg-white/10 border border-white/20 rounded-full font-semibold"
            >
              Partner With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTAStrip;
