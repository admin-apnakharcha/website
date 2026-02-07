import { Users, MessageCircle, TrendingUp, Award, Star, CheckCircle2, HelpCircle } from "lucide-react";
import Footer from "../components/Footer";

const InfoCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-black/10">
    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-xl font-bold text-ink mb-2">{title}</h3>
    <p className="text-mid leading-relaxed">{description}</p>
  </div>
);

const FAQItem = ({ question, answer }: { question: string; answer: string }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-black/10">
    <h3 className="text-lg font-semibold text-ink mb-2 flex items-start gap-2">
      <HelpCircle className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
      {question}
    </h3>
    <p className="text-mid leading-relaxed pl-7">{answer}</p>
  </div>
);

export default function StudentNetwork() {
  const faqs = [
    {
      question: "What is the Student Partner Network?",
      answer: "A community-driven program where active students collaborate with Apna Kharcha to grow campuses, test features, and share feedback.",
    },
    {
      question: "What will I do as a Student Partner?",
      answer: "Engage with your campus community, share insights, and help students discover tools that make shared living easier.",
    },
    {
      question: "How do rewards and recognition work?",
      answer: "Rewards are tied to meaningful contributions like events, feedback, and campus engagement. Recognition includes badges and certificates.",
    },
    {
      question: "How much time is required?",
      answer: "Flexible. Most partners spend 3-10 hours per week depending on availability.",
    },
    {
      question: "How do I apply?",
      answer: "Email us with your details and campus involvement. We review applications regularly.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <Users className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">CAMPUS COMMUNITY</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">Student Partner Network</h1>
          <p className="text-xl text-mid leading-relaxed">
            Join a community-driven network focused on leadership, contribution, and campus growth.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <a
              href="mailto:community@apnakharcha.com?subject=Student%20Partner%20Network"
              className="px-7 py-3 bg-black text-white rounded-full font-semibold shadow-md"
            >
              Apply Now
            </a>
            <a
              href="#waitlist"
              className="px-7 py-3 bg-white text-ink rounded-full font-semibold border border-black/10"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </section>

      <section id="waitlist" className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl border border-black/10 shadow-xl p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.25em] text-soft mb-2">Waitlist</p>
            <h2 className="text-2xl md:text-3xl font-bold text-ink">Get early access to the MVP</h2>
            <p className="text-mid mt-2">Email us to join the waitlist and receive launch updates.</p>
            <div className="mt-4">
              <a
                href="mailto:hello@apnakharcha.com?subject=MVP%20Waitlist"
                className="inline-flex px-6 py-3 bg-black text-white rounded-full font-semibold"
              >
                Join Waitlist
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Your Role & Contribution</h2>
            <p className="text-lg text-mid max-w-2xl mx-auto">
              As a Student Partner, you help build the campus community around Apna Kharcha.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <InfoCard
              icon={MessageCircle}
              title="Community Engagement"
              description="Connect with students in your campus, share insights, and help build a supportive community."
            />
            <InfoCard
              icon={TrendingUp}
              title="Share Insights"
              description="Help shape the product with real student feedback and usage patterns."
            />
            <InfoCard
              icon={Users}
              title="Connect Students"
              description="Help fellow students discover Apna Kharcha through organic conversations."
            />
            <InfoCard
              icon={Award}
              title="Micro-Learning"
              description="Participate in skill-building activities and community challenges."
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Rewards & Recognition</h2>
            <p className="text-lg text-mid max-w-2xl mx-auto">Your contributions are valued and recognized.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8 text-center border border-black/10 shadow-sm">
              <Award className="w-12 h-12 text-black mx-auto mb-4" />
              <h3 className="text-xl font-bold text-ink mb-2">Earn Rewards</h3>
              <p className="text-mid">Rewards for campus contributions and participation.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center border border-black/10 shadow-sm">
              <Star className="w-12 h-12 text-black mx-auto mb-4" />
              <h3 className="text-xl font-bold text-ink mb-2">Recognition Badges</h3>
              <p className="text-mid">Digital badges and certificates for achievements.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center border border-black/10 shadow-sm">
              <TrendingUp className="w-12 h-12 text-black mx-auto mb-4" />
              <h3 className="text-xl font-bold text-ink mb-2">Growth Opportunities</h3>
              <p className="text-mid">Leadership pathways and learning opportunities.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section id="referral" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-3xl p-12 text-ink border border-black/10 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Referral Program (Upcoming)</h2>
            <p className="text-xl mb-6 text-mid">
              Invite friends and earn rewards once referrals go live.
            </p>
            <a
              href="/referral"
              className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Learn About Referrals
              <CheckCircle2 className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
