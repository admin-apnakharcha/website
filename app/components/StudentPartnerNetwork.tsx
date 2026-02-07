import Link from "next/link";
import {
  Users,
  Zap,
  Award,
  Star,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const BenefitCard = ({
  icon: Icon,
  title,
  description,
}: {
  icon: any;
  title: string;
  description: string;
}) => (
  <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-black/10 group">
    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-lg font-bold text-ink mb-2">{title}</h3>
    <p className="text-mid text-sm leading-relaxed">{description}</p>
  </div>
);

const StudentPartnerNetwork = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Early Access",
      description: "Be among the first to test new features and provide feedback.",
    },
    {
      icon: TrendingUp,
      title: "Skill Building",
      description: "Leadership growth pathways and community experience.",
    },
    {
      icon: Award,
      title: "Earn Rewards",
      description: "Get rewarded for campus contributions and engagement.",
    },
    {
      icon: Star,
      title: "Recognition",
      description: "Badges, certificates, and public recognition for impact.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect with students across campuses building together.",
    },
  ];

  return (
    <section
      id="student-network"
      className="py-24 px-6 bg-transparent"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <Users className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">
              CAMPUS COMMUNITY
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-ink mb-4">
            Join the Student Partner Network
          </h2>
          <p className="text-xl text-mid max-w-3xl leading-relaxed">
            We collaborate with active students across universities who help grow
            our community, test new features, and represent Apna Kharcha in their
            campus ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, idx) => (
            <BenefitCard key={idx} {...benefit} />
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-black/10 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-ink mb-2">
            Apply to Join
          </h3>
          <p className="text-mid mb-8">
            Selected students become part of our campus community team, get
            micro-learning tasks, and access special opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:community@apnakharcha.com?subject=Student%20Partner%20Network"
              className="px-8 py-4 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Email to Apply
            </a>
            <Link
              href="/student-network"
              className="px-8 py-4 bg-[#f7f5f2] text-ink rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300 border border-black/10"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/student-network"
            className="inline-flex items-center gap-2 text-black font-semibold transition-colors"
          >
            Learn more about the Student Partner Network
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StudentPartnerNetwork;
