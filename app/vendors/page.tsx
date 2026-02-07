import { Store, TrendingUp, Users, Target, Mail, Phone, CheckCircle2 } from "lucide-react";
import Footer from "../components/Footer";

const BenefitCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => (
  <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-black/10">
    <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-xl font-bold text-ink mb-2">{title}</h3>
    <p className="text-mid leading-relaxed">{description}</p>
  </div>
);

export default function VendorPartnership() {
  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <Store className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">BUSINESS PARTNERSHIPS</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">Partner With Us</h1>
          <p className="text-xl text-mid leading-relaxed">
            Advertise to students and reach campus audiences through Apna Kharcha. Ideal for messes, dhabas, gyms, coaching centers, and local businesses.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Why Partner With Apna Kharcha?</h2>
            <p className="text-lg text-mid max-w-2xl mx-auto">
              Reach active students who are looking for deals and services near campus.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BenefitCard
              icon={Users}
              title="Targeted Reach"
              description="Engage students who track expenses daily and value smart deals."
            />
            <BenefitCard
              icon={Target}
              title="Hyperlocal Focus"
              description="Perfect for campus-area businesses and student-first services."
            />
            <BenefitCard
              icon={TrendingUp}
              title="Increase Visibility"
              description="Get featured within a platform students check regularly."
            />
            <BenefitCard
              icon={CheckCircle2}
              title="Student Discounts"
              description="Promote special offers and drive repeat visits."
            />
            <BenefitCard
              icon={Store}
              title="Marketplace Access"
              description="Join the upcoming marketplace to reach student buyers."
            />
            <BenefitCard
              icon={Users}
              title="Community Building"
              description="Build loyalty with a student-first community approach."
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Partnership Options</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-black/10 shadow-sm">
              <h3 className="text-2xl font-bold text-ink mb-4">Smart Advertising</h3>
              <p className="text-mid mb-6 leading-relaxed">
                Non-intrusive ads that feel relevant. Category-driven, campus-specific placements.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-mid">Targeted by location and student preferences</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-mid">Multiple ad formats</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-mid">Performance tracking and insights</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-black/10 shadow-sm">
              <h3 className="text-2xl font-bold text-ink mb-4">Hyperlocal Deals</h3>
              <p className="text-mid mb-6 leading-relaxed">
                Promote discounts and offers directly to students in your area.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-mid">Featured in the deals section</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-mid">Push notifications to nearby students</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                  <span className="text-mid">Track redemption and engagement</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-black/10">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Get Started Today</h2>
              <p className="text-lg text-mid">Ready to reach students? Contact our partnerships team.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-4 p-4 bg-[#f7f5f2] rounded-lg border border-black/10">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-mid">Email</p>
                  <a href="mailto:vendors@apnakharcha.com" className="font-semibold text-ink hover:text-black">
                    vendors@apnakharcha.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-[#f7f5f2] rounded-lg border border-black/10">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-mid">Phone</p>
                  <a href="tel:+919876543210" className="font-semibold text-ink hover:text-black">
                    +91 98765 43210
                  </a>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a
                href="mailto:vendors@apnakharcha.com?subject=Partnership%20Inquiry"
                className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Partner With Us
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
