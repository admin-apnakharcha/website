import { Heart, Target, Users, Lightbulb, Shield, TrendingUp } from "lucide-react";
import Footer from "../components/Footer";

const ValueCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-black/10">
    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-xl font-bold text-ink mb-2">{title}</h3>
    <p className="text-mid leading-relaxed">{description}</p>
  </div>
);

export default function Team() {
  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <Heart className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">ABOUT US</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">Who We Are</h1>
          <p className="text-xl text-mid leading-relaxed">
            A student-led team building a practical, no-fluff tool for shared living. We started with real frustrations and built an MVP that focuses on clarity, fairness, and accountability.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
                <Target className="w-4 h-4 text-black" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">OUR MISSION</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Empowering Student Life</h2>
              <p className="text-lg text-mid leading-relaxed mb-6">
                We believe managing finances and shared responsibilities should be easy. Our mission is to give students a simple, transparent way to manage expenses, rooms, and tasks.
              </p>
              <p className="text-lg text-mid leading-relaxed">
                The MVP launches on August 15, 2026, focusing on core room management, expense splitting, and task assignments.
              </p>
            </div>
            <div className="bg-white rounded-3xl p-12 text-left border border-black/10 shadow-sm">
              <div className="text-xs uppercase tracking-[0.25em] text-soft mb-3">MVP FOCUS</div>
              <div className="text-2xl font-bold text-ink mb-2">Phase 1</div>
              <div className="text-mid mb-6">Room management, expenses, tasks, and emergency categories</div>
              <div className="text-2xl font-bold text-ink mb-2">Phase 2</div>
              <div className="text-mid">Analytics, savings suggestions, profiles, room open feature</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
              <Lightbulb className="w-4 h-4 text-black" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">OUR VISION</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Building the Future of Student Living</h2>
            <p className="text-lg text-mid max-w-3xl mx-auto leading-relaxed">
              We aim to build a student ecosystem: from expense tracking to marketplace, from task management to community building.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Our Values</h2>
            <p className="text-lg text-mid max-w-2xl mx-auto">The principles that guide everything we build</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ValueCard
              icon={Heart}
              title="Student-First"
              description="We prioritize student needs, budgets, and realities in every decision."
            />
            <ValueCard
              icon={Shield}
              title="Privacy & Trust"
              description="We respect user privacy and design responsibly from the start."
            />
            <ValueCard
              icon={Users}
              title="Community-Driven"
              description="Student feedback shapes every feature and iteration."
            />
            <ValueCard
              icon={TrendingUp}
              title="Free Forever Core"
              description="The core MVP features will always be free for students."
            />
            <ValueCard
              icon={Lightbulb}
              title="Innovation"
              description="We keep improving with practical, student-focused ideas."
            />
            <ValueCard
              icon={Heart}
              title="Transparency"
              description="Clear splits, clear tasks, and clear communication."
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Join Our Journey</h2>
          <p className="text-lg text-mid mb-8">Help us build the most useful student living assistant.</p>
          <a
            href="mailto:hello@apnakharcha.com?subject=Join%20the%20MVP"
            className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Join the MVP
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
