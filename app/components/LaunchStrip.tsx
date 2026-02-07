const LaunchStrip = () => {
  return (
    <section className="px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl border border-black/10 shadow-lg p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-soft mb-2">Launch</p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink">
              MVP launches August 15, 2026
            </h2>
            <p className="text-mid mt-3">
              Join the waitlist to get early access and launch updates.
            </p>
          </div>
          <a
            href="#waitlist"
            className="px-8 py-3 bg-black text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300"
          >
            Join Waitlist
          </a>
        </div>
      </div>
    </section>
  );
};

export default LaunchStrip;
