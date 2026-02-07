import { Sparkles, ShoppingBag, Tag, Brain, Smartphone, MessageCircle } from 'lucide-react';

const ComingSoonCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="relative bg-white rounded-2xl p-6 border border-black/10 hover:shadow-xl transition-all duration-300 group">
    <div className="absolute top-4 right-4">
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-mid bg-[#f7f5f2] px-3 py-1 rounded-full">Planned</span>
    </div>
    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-lg font-bold text-ink mb-2">{title}</h3>
    <p className="text-mid text-sm leading-relaxed">{description}</p>
  </div>
);

const ComingSoon = () => {
  const upcoming = [
    {
      icon: ShoppingBag,
      title: 'Student Marketplace',
      description: 'Buy and sell old books, utensils, cycles, and more within your campus community.'
    },
    {
      icon: Tag,
      title: 'Hyperlocal Deals',
      description: 'Exclusive student discounts from nearby restaurants, stores, and services.'
    },
    {
      icon: Brain,
      title: 'Savings Suggestions',
      description: 'AI-based tips like “cook 2 meals at home to save ₹2000.”'
    },
    {
      icon: Smartphone,
      title: 'Multi-Device Access',
      description: 'Access your room data on phone and desktop.'
    },
    {
      icon: MessageCircle,
      title: 'Community Features',
      description: 'Group events, announcements, and student collaboration tools.'
    },
    {
      icon: Sparkles,
      title: 'Smart Alerts',
      description: 'Personalized reminders for bills, tasks, and budget limits.'
    },
    {
      icon: Sparkles,
      title: 'Referral Program',
      description: 'Invite friends and earn rewards once referrals go live.'
    }
  ];

  return (
    <section id="upcoming" className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent scroll-mt-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-left mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-6 border border-black/10">
            <Sparkles className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">UPCOMING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-4">
            Future Additions After MVP
          </h2>
          <p className="text-lg sm:text-xl text-mid max-w-2xl">
            We are building the student ecosystem step by step.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcoming.map((item, idx) => (
            <ComingSoonCard key={idx} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComingSoon;
