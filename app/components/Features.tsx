import { Home, ListTodo, Users, TrendingUp, Zap } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, items }: { icon: any; title: string; items: string[] }) => (
  <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-black/10 group">
    <div className="flex items-center gap-4 mb-6">
      <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl sm:text-2xl font-bold text-ink">{title}</h3>
    </div>
    <ul className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-3">
          <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0" />
          <span className="text-mid leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Features = () => {
  const features = [
    {
      icon: Home,
      title: 'Room & Expense Management',
      items: [
        'Create or join rooms with roommates',
        'Track fixed expenses (rent, bijli, pani, safai, internet)',
        'Split shared expenses with equal or custom splits',
        'Personal expense tracking (recharge, chai, sutta, biryani, laundry)',
        'Emergency expense category for urgent needs',
        'Expense alerts when limits are breached'
      ]
    },
    {
      icon: ListTodo,
      title: 'Task & Time Management',
      items: [
        'Assign room tasks (cooking, cleaning, shopping, garbage)',
        'Weekly/monthly auto-rotation schedules',
        'To-do lists with daily reminders',
        'Clear ownership for each task',
        'Reduce room conflicts with transparency'
      ]
    },
    {
      icon: Users,
      title: 'Roommate Networking & Profiles',
      items: [
        'Profiles with basic info and habits (smoking/non-smoking)',
        'Spending pattern visibility to set expectations',
        '“Room Open” feature for available slots',
        'Approval workflow for new roommates',
        'Room history to track past stays and reasons'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Reports',
      items: [
        'Monthly breakdown by category and member',
        'Most-purchased items tracking',
        'Overspend vs save view for the room',
        'Savings suggestions (planned for Phase 2)'
      ]
    }
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-left md:flex md:items-end md:justify-between mb-10 sm:mb-16 gap-6 sm:gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
              <Zap className="w-4 h-4 text-black" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">MVP CORE MODULES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-4">
              Everything Needed for Shared Student Living
            </h2>
            <p className="text-lg sm:text-xl text-mid max-w-2xl">
              Built around real student workflows: rooms, bills, tasks, and fairness.
            </p>
          </div>
          <div className="bg-white border border-black/10 rounded-2xl px-5 py-4 shadow-sm">
            <p className="text-sm text-mid">
              Phase 1 focuses on clarity. Phase 2 expands into insights and matching.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
