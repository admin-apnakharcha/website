import { PiggyBank, Shield, CheckCircle2, BarChart3, UserSearch, Smile } from 'lucide-react';

const BenefitCard = ({ icon: Icon, title, description, index }: { icon: any; title: string; description: string; index: number }) => {
  const colors = [
    'from-emerald-500 to-teal-600',
    'from-blue-500 to-cyan-600',
    'from-amber-500 to-orange-600',
    'from-rose-500 to-red-600',
    'from-violet-500 to-purple-600',
    'from-cyan-500 to-blue-600'
  ];

  return (
    <div className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-black/10">
      <div className={`absolute inset-0 bg-gradient-to-br ${colors[index]} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

      <div className="relative">
        <div className={`w-16 h-16 bg-gradient-to-br ${colors[index]} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
          <Icon className="w-8 h-8 text-white" />
        </div>

        <h3 className="text-2xl font-bold text-ink mb-3">{title}</h3>
        <p className="text-mid leading-relaxed text-lg">{description}</p>

        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colors[index]} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
      </div>
    </div>
  );
};

const WhyApnaKharcha = () => {
  const benefits = [
    {
      icon: PiggyBank,
      title: 'Financial Clarity',
      description: 'Know exactly who paid what and how much is owed, without messy spreadsheets.'
    },
    {
      icon: Shield,
      title: 'Less Conflict',
      description: 'Transparent splits and task ownership reduce roommate fights.'
    },
    {
      icon: CheckCircle2,
      title: 'Always Organized',
      description: 'Bills, tasks, and reminders stay in one place for the whole room.'
    },
    {
      icon: BarChart3,
      title: 'Room Insights',
      description: 'Monthly breakdowns help the room understand spending patterns.'
    },
    {
      icon: UserSearch,
      title: 'Better Roommates',
      description: 'Profiles and approvals help match expectations before someone joins.'
    },
    {
      icon: Smile,
      title: 'Student-First',
      description: 'Free for students, built around real student habits and constraints.'
    }
  ];

  return (
    <section className="py-24 px-6 bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">WHY US</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-ink mb-6 leading-tight">
            Built for the realities of shared student living.
          </h2>
          <p className="text-xl text-mid max-w-3xl leading-relaxed">
            Practical, transparent, and designed to reduce the friction that students feel every month.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, idx) => (
            <BenefitCard key={idx} {...benefit} index={idx} />
          ))}
        </div>

        <div className="mt-16">
          <div className="bg-white rounded-3xl px-8 py-10 md:px-12 md:py-12 border border-black/10 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-soft mb-2">EARLY ACCESS</p>
              <p className="text-lg text-mid">
                Get early access to the MVP and help shape the product direction.
              </p>
            </div>
            <a
              href="mailto:hello@apnakharcha.com?subject=Early%20Access%20Request"
              className="px-8 py-3 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Request Early Access
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyApnaKharcha;
