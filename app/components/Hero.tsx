import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative px-4 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(30,98,255,0.12),_transparent_45%)]" />
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center relative z-10">
        <div>
          <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2 bg-white rounded-full shadow-sm mb-6 border border-black/10">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-mid">
              MVP for Students & Bachelors
            </span>
            <span className="hidden sm:block h-4 w-px bg-black/10" />
            <span className="text-[10px] sm:text-xs font-semibold text-ink">
              Launching Aug 15, 2026
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-ink mb-6 leading-[1.05]">
            Student Expense &
            <br />
            <span className="text-ink">Room Management</span>
            <br />
            <span className="text-mid">Without the chaos.</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-mid mb-8 sm:mb-10 max-w-xl leading-relaxed">
            Build rooms, split bills fairly, auto-rotate tasks, and keep everyone
            aligned. Designed as a practical MVP for real student life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:hello@apnakharcha.com?subject=MVP%20Waitlist"
              className="group px-7 py-4 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 justify-center"
            >
              Join Waitlist
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "Free for Students", body: "Powered by partnerships, not fees" },
              { title: "MVP-First Build", body: "Core room + expense workflows" },
              { title: "Campus Community", body: "Built with student feedback" },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-black/10 p-4 sm:p-5 shadow-sm"
              >
                <div className="text-[11px] sm:text-sm uppercase tracking-[0.18em] text-soft mb-2">
                  {item.title}
                </div>
                <div className="text-sm text-mid">{item.body}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-blue-500/20 via-white to-emerald-200/40 blur-2xl" />
          <div className="relative bg-white rounded-[32px] border border-black/10 p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-soft">MVP STACK</p>
                <h3 className="text-xl sm:text-2xl font-semibold text-ink">Room Intelligence</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-black text-white text-xs">
                Planned
              </span>
            </div>
            <div className="space-y-4">
              {[
                "Create & join rooms in seconds",
                "Fixed, shared, personal, emergency expenses",
                "Task assignment with auto-rotation",
                "Roommate profiles & approvals",
                "Monthly analytics & insights",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-3 rounded-2xl bg-[#f7f5f2] border border-black/5"
                >
                  <div className="mt-1 h-2.5 w-2.5 rounded-full bg-black" />
                  <p className="text-sm text-mid">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-mid">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Phase 1 ready
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Phase 2 in design
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
