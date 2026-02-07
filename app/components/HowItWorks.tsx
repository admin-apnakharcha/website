import { UserPlus, Wallet, ClipboardList, TrendingUp } from 'lucide-react';

const Step = ({ number, icon: Icon, title, description, isLast }: { number: number; icon: any; title: string; description: string; isLast?: boolean }) => (
  <div className="relative flex flex-col items-start text-left">
    <div className="relative mb-6">
      <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white border border-black/10 rounded-full flex items-center justify-center text-ink font-bold text-sm shadow-md">
        {number}
      </div>
    </div>

    <h3 className="text-2xl font-bold text-ink mb-3">{title}</h3>
    <p className="text-mid leading-relaxed max-w-xs">{description}</p>

    {!isLast && (
      <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-black/40 to-transparent"
           style={{ transform: 'translateX(50%)' }} />
    )}
  </div>
);

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      title: 'Create or Join Room',
      description: 'Start a room and invite roommates, or join an existing one'
    },
    {
      icon: Wallet,
      title: 'Track Expenses',
      description: 'Add fixed, shared, and personal expenses with clear splits'
    },
    {
      icon: ClipboardList,
      title: 'Assign Tasks',
      description: 'Auto-rotate tasks and keep everyone accountable'
    },
    {
      icon: TrendingUp,
      title: 'Review Insights',
      description: 'See monthly breakdowns and room-level summaries'
    }
  ];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-left mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink mb-4">
            How the MVP Works
          </h2>
          <p className="text-lg sm:text-xl text-mid max-w-2xl">
            Simple, fast setup for shared student life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {steps.map((step, idx) => (
            <Step
              key={idx}
              number={idx + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
              isLast={idx === steps.length - 1}
            />
          ))}
        </div>

        <div className="mt-16">
          <a
            href="mailto:hello@apnakharcha.com?subject=MVP%20Demo%20Request"
            className="inline-flex px-10 py-4 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Request an MVP Demo
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
