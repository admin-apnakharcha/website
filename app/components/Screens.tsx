import { Home, Wallet, CheckSquare, BarChart3, Users, Rocket, Flag } from 'lucide-react';

const ModuleCard = ({ icon: Icon, title, description, color }: { icon: any; title: string; description: string; color: string }) => (
  <div className="group relative">
    <div className="relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-black/10">
      <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-bold text-ink mb-2">{title}</h3>
      <p className="text-sm text-mid leading-relaxed">{description}</p>
    </div>
  </div>
);

const Screens = () => {
  const modules = [
    {
      icon: Home,
      title: 'Room Hub',
      description: 'Create or join rooms, invite members, and track room status.',
      color: 'bg-gradient-to-br from-blue-500 to-blue-700'
    },
    {
      icon: Wallet,
      title: 'Expenses',
      description: 'Fixed, shared, personal, and emergency expenses in one view.',
      color: 'bg-gradient-to-br from-emerald-500 to-teal-700'
    },
    {
      icon: CheckSquare,
      title: 'Tasks',
      description: 'Assign, rotate, and remind roommates about daily tasks.',
      color: 'bg-gradient-to-br from-amber-500 to-orange-700'
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Monthly breakdowns and member-wise insights.',
      color: 'bg-gradient-to-br from-rose-500 to-red-700'
    },
    {
      icon: Users,
      title: 'Profiles',
      description: 'Habits, spending patterns, and roommate approvals.',
      color: 'bg-gradient-to-br from-cyan-500 to-blue-700'
    }
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-200/60 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-200/60 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-left mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">MVP MODULES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-ink mb-6 leading-tight">
            Clean, Practical,
            <span className="text-mid"> Student-First</span>
          </h2>
          <p className="text-lg sm:text-xl text-mid max-w-3xl leading-relaxed">
            Focused on the workflows students actually need from day one.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 mb-14 sm:mb-20">
          {modules.map((module, idx) => (
            <ModuleCard key={idx} {...module} />
          ))}
        </div>

        <div id="mvp-roadmap" className="relative scroll-mt-28">
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent rounded-3xl blur-2xl" />

          <div className="relative bg-white rounded-3xl p-6 sm:p-12 border border-black/10 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-soft mb-3">ROADMAP</p>
                <h3 className="text-4xl font-bold text-ink mb-4">
                  MVP Roadmap
                </h3>
                <p className="text-mid text-lg leading-relaxed mb-8">
                  We are launching in phases to keep the MVP fast, stable, and student-friendly.
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-3 items-start">
                    <Rocket className="w-6 h-6 text-black mt-0.5" />
                    <div>
                      <p className="font-semibold text-ink">Phase 1</p>
                      <p className="text-mid">Room management, expenses, task assigning, personal + emergency categories</p>
                    </div>
                  </li>
                  <li className="flex gap-3 items-start">
                    <Flag className="w-6 h-6 text-emerald-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-ink">Phase 2</p>
                      <p className="text-mid">Analytics, savings suggestions, roommate profiles, room open feature</p>
                    </div>
                  </li>
                  <li className="flex gap-3 items-start">
                    <Flag className="w-6 h-6 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-ink">Phase 3</p>
                      <p className="text-mid">Marketplace, smart ads, and affiliate partnerships</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <a
                  href="mailto:hello@apnakharcha.com?subject=MVP%20Waitlist"
                  className="group px-8 py-4 bg-black text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Join MVP Waitlist
                </a>

                <a
                  href="mailto:partnerships@apnakharcha.com?subject=Campus%20Partnership"
                  className="px-8 py-4 bg-white text-ink rounded-full font-bold shadow-md hover:shadow-lg transition-all duration-300 border border-black/10 text-center"
                >
                  Partner With Us
                </a>

                <a
                  href="/student-network"
                  className="px-8 py-4 bg-[#f7f5f2] text-ink rounded-full font-bold shadow-md hover:shadow-lg transition-all duration-300 border border-black/5 text-center"
                >
                  Join Student Network
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Screens;
