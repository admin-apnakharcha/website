import Link from "next/link";

const AboutPreview = () => {
  return (
    <section className="px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl border border-black/10 shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-soft mb-2">About Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink">Built by students, for students</h2>
            <p className="text-mid mt-3 max-w-2xl">
              Apna Kharcha started with a simple frustration: messy splits, forgotten tasks, and unclear expectations. The MVP focuses on core room and expense workflows and grows into a full student ecosystem over time.
            </p>
          </div>
          <Link
            href="/team"
            className="px-8 py-3 bg-black text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all"
          >
            Read Our Story
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
