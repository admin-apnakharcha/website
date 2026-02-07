import { Heart, MonitorPlay, Handshake, ShoppingCart, Building2 } from 'lucide-react';

const RevenueCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="flex gap-4 items-start bg-white rounded-2xl p-6 border border-black/10 shadow-sm">
    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <div>
      <h3 className="font-semibold text-ink mb-1">{title}</h3>
      <p className="text-sm text-mid leading-relaxed">{description}</p>
    </div>
  </div>
);

const RevenueModel = () => {
  const models = [
    {
      icon: MonitorPlay,
      title: 'Smart, Student-Centric Ads',
      description: 'Relevant ads for food delivery, recharge plans, coaching centers, and budget brands.'
    },
    {
      icon: ShoppingCart,
      title: 'Marketplace Commission',
      description: '2-5% commission on student-to-student sales, with optional featured listings later.'
    },
    {
      icon: Handshake,
      title: 'Affiliate Partnerships',
      description: 'Amazon/Flipkart essentials, co-living referrals, and skill platforms.'
    },
    {
      icon: Building2,
      title: 'Local Tie-Ups',
      description: 'Mess, gym, library, and bookshop partnerships near campuses.'
    }
  ];

  return (
    <section className="py-24 px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-left mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <Heart className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">FREE FOR STUDENTS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-ink mb-4">
            How We Stay Free
          </h2>
          <p className="text-lg text-mid max-w-2xl">
            Monetization is built around partnerships, not student fees.
          </p>
        </div>

        <div className="rounded-3xl p-8 md:p-12 border border-black/10 bg-white/70 backdrop-blur">
          <div className="grid md:grid-cols-2 gap-6">
            {models.map((model, idx) => (
              <RevenueCard key={idx} {...model} />
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-black/10">
            <p className="text-center text-sm text-mid leading-relaxed">
              Our promise: students never pay to use the core product.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RevenueModel;
