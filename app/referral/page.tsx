import { Users, Gift, Share2, TrendingUp, Award, ArrowRight } from "lucide-react";
import Footer from "../components/Footer";

const BenefitCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-black/10">
    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-xl font-bold text-ink mb-2">{title}</h3>
    <p className="text-mid leading-relaxed text-sm">{description}</p>
  </div>
);

export default function Referral() {
  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <Gift className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">REFERRAL PROGRAM</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">Referral Program (Planned)</h1>
          <p className="text-xl text-mid leading-relaxed">
            Invite friends, grow the community, and unlock rewards once the MVP is live.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">How It Will Work</h2>
            <p className="text-lg text-mid max-w-2xl mx-auto">Simple steps to help your friends and earn perks.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Share2 className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-white border border-black/10 rounded-full flex items-center justify-center mx-auto mb-4 text-ink font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-ink mb-2">Share Your Link</h3>
              <p className="text-mid">Get a unique link and invite your roommates or classmates.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-white border border-black/10 rounded-full flex items-center justify-center mx-auto mb-4 text-ink font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-ink mb-2">They Join</h3>
              <p className="text-mid">Friends sign up and start using the MVP.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <div className="w-8 h-8 bg-white border border-black/10 rounded-full flex items-center justify-center mx-auto mb-4 text-ink font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-ink mb-2">Both Earn</h3>
              <p className="text-mid">Rewards, badges, and early access perks.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">What You Get</h2>
            <p className="text-lg text-mid max-w-2xl mx-auto">Rewards for you and your friends once the program launches.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <BenefitCard
              icon={Gift}
              title="Rewards for You"
              description="Earn points, badges, and exclusive perks for each successful referral."
            />
            <BenefitCard
              icon={Award}
              title="Rewards for Friends"
              description="New users get welcome bonuses and early feature access."
            />
            <BenefitCard
              icon={TrendingUp}
              title="Room Bonuses"
              description="Unlock group benefits when roommates join together."
            />
            <BenefitCard
              icon={Users}
              title="Community Growth"
              description="Help build a stronger campus community and shape the product."
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Get Early Referral Access</h2>
          <p className="text-lg text-mid mb-8">Join the interest list and get notified when referrals go live.</p>
          <a
            href="mailto:hello@apnakharcha.com?subject=Referral%20Interest"
            className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Notify Me
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
