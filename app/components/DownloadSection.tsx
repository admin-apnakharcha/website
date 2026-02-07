const DownloadSection = () => {
  return (
    <section className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl border border-black/10 shadow-xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-soft mb-2">Download</p>
              <h2 className="text-3xl md:text-4xl font-bold text-ink">App downloads are coming soon</h2>
              <p className="text-mid mt-3 max-w-xl">
                App Store and Google Play links will go live on launch day. Join the waitlist for early access.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-6 py-3 rounded-full border border-black/10 bg-[#f7f5f2] text-ink font-semibold shadow-sm">
                App Store (Coming Soon)
              </button>
              <button className="px-6 py-3 rounded-full border border-black/10 bg-[#f7f5f2] text-ink font-semibold shadow-sm">
                Google Play (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadSection;
