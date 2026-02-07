import { Shield, Lock, FileText } from "lucide-react";
import type { ReactNode } from "react";
import Footer from "../components/Footer";

const SectionCard = ({
  icon: Icon,
  title,
  children,
}: {
  icon: any;
  title: string;
  children: ReactNode;
}) => (
  <div className="bg-white rounded-2xl p-8 shadow-sm border border-black/10 mb-6">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
        <Icon className="w-5 h-5 text-white" />
      </div>
      <h2 className="text-2xl font-bold text-ink">{title}</h2>
    </div>
    <div className="text-mid leading-relaxed space-y-6">{children}</div>
  </div>
);

export default function Privacy() {
  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <Shield className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">
              LEGAL
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">
            Privacy Policy & Terms of Service
          </h1>
          <p className="text-xl text-mid leading-relaxed">
            This is a draft policy for the MVP. We will update it as features roll
            out.
          </p>
          <p className="text-sm text-soft mt-4">Last updated: February 7, 2026</p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionCard icon={Shield} title="Privacy Policy">
            <div>
              <h3 className="font-bold text-ink mb-2 text-lg">
                1. Information We Collect
              </h3>
              <p className="mb-4">We collect information that you provide directly, such as:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>Account details (name, email, phone, university)</li>
                <li>Room and expense data you add in the app</li>
                <li>Basic usage data to improve product experience</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-ink mb-2 text-lg">
                2. How We Use Your Information
              </h3>
              <p className="mb-4">We use your information to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>Provide and improve the service</li>
                <li>Process expense data and room workflows</li>
                <li>Send important updates and notifications</li>
                <li>Maintain safety and prevent abuse</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-ink mb-2 text-lg">3. Data Sharing</h3>
              <p className="mb-4">We do not sell personal data. We may share information only:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>With your roommates for shared expenses and tasks</li>
                <li>With service providers who support operations</li>
                <li>When required by law</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-ink mb-2 text-lg">4. Your Rights</h3>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>Access and correct your data</li>
                <li>Request deletion of your account</li>
                <li>Export your data where applicable</li>
              </ul>
            </div>
          </SectionCard>

          <SectionCard icon={FileText} title="Terms of Service">
            <div>
              <h3 className="font-bold text-ink mb-2 text-lg">1. Acceptance of Terms</h3>
              <p className="mb-4">
                By using Apna Kharcha, you agree to these terms. If you do not agree, please do not use the service.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-ink mb-2 text-lg">2. Eligibility</h3>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>At least 13 years old (or local age of majority)</li>
                <li>Capable of forming a binding contract</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-ink mb-2 text-lg">3. User Responsibilities</h3>
              <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                <li>Provide accurate information</li>
                <li>Use the service legally and responsibly</li>
                <li>Respect roommate privacy and consent</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-ink mb-2 text-lg">4. Service Availability</h3>
              <p>The MVP may change, pause, or evolve as we improve features and stability.</p>
            </div>
          </SectionCard>

          <div className="bg-white rounded-2xl p-8 text-left border border-black/10 shadow-sm">
            <h3 className="text-xl font-bold text-ink mb-4">Questions About Privacy or Terms?</h3>
            <p className="text-mid mb-6">Contact us anytime and we will respond promptly.</p>
            <a
              href="mailto:legal@apnakharcha.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full font-semibold"
            >
              <Lock className="w-5 h-5" />
              Contact Legal Team
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
