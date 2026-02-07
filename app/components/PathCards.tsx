import Link from "next/link";
import { Users, Store, Sparkles } from "lucide-react";

const PathCard = ({ icon: Icon, title, description, cta, href }: { icon: any; title: string; description: string; cta: string; href: string }) => (
  <Link href={href} className="group">
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-black/10 h-full">
      <div className="w-11 h-11 sm:w-12 sm:h-12 bg-black rounded-xl flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg sm:text-xl font-bold text-ink mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-mid mb-4">{description}</p>
      <span className="text-sm font-semibold text-ink group-hover:underline">
        {cta}
      </span>
    </div>
  </Link>
);

const PathCards = () => {
  return (
    <section className="px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-left mb-8 sm:mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-soft mb-2">Paths</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink">Choose your path</h2>
          <p className="text-sm sm:text-base text-mid mt-2">Students, vendors, and community members all have a place here.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
          <PathCard
            icon={Users}
            title="For Students"
            description="Join the Student Partner Network and get early access benefits."
            cta="Join Student Network"
            href="/student-network"
          />
          <PathCard
            icon={Store}
            title="For Vendors"
            description="Advertise to students or explore campus partnerships."
            cta="Partner With Us"
            href="/vendors"
          />
          <PathCard
            icon={Sparkles}
            title="For Community"
            description="Referral rewards and community growth programs (coming soon)."
            cta="Explore Referral Program"
            href="/referral"
          />
        </div>
      </div>
    </section>
  );
};

export default PathCards;
