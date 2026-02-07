"use client";

import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import Footer from "../components/Footer";

interface FAQItem {
  question: string;
  answer: string;
  category: "students" | "partners" | "campus";
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "students" | "partners" | "campus"
  >("all");

  const faqs: FAQItem[] = [
    {
      category: "students",
      question: "What problem does Apna Kharcha solve?",
      answer:
        "It helps roommates manage expenses, split bills fairly, assign tasks, and stay organized in one shared room dashboard.",
    },
    {
      category: "students",
      question: "Is the MVP free for students?",
      answer:
        "Yes. The core MVP is free for students, supported by partnerships and marketplace revenue later.",
    },
    {
      category: "students",
      question: "What expenses can I track?",
      answer:
        "Fixed (rent, bijli, pani, internet), shared expenses, personal expenses like recharge/food, and emergency expenses.",
    },
    {
      category: "students",
      question: "Can I assign tasks to roommates?",
      answer:
        "Yes. The MVP includes task assignment, reminders, and weekly/monthly rotation.",
    },
    {
      category: "students",
      question: "When will the marketplace launch?",
      answer:
        "The marketplace is planned for a later phase after the core MVP is stable.",
    },
    {
      category: "campus",
      question: "Can our university collaborate?",
      answer:
        "Yes. We are open to campus collaborations and student partner programs.",
    },
    {
      category: "campus",
      question: "How do we onboard students?",
      answer:
        "We provide campus-specific onboarding, student ambassadors, and a simple room creation flow.",
    },
    {
      category: "partners",
      question: "How do vendor partnerships work?",
      answer:
        "Local vendors can promote student discounts and offers within the app in future phases.",
    },
    {
      category: "partners",
      question: "Do you offer affiliate opportunities?",
      answer:
        "Yes. Affiliate partnerships with student essentials and services are part of the monetization plan.",
    },
  ];

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "students", label: "For Students" },
    { id: "campus", label: "For Campus" },
    { id: "partners", label: "For Partners" },
  ];

  const filteredFAQs =
    selectedCategory === "all"
      ? faqs
      : faqs.filter((faq) => faq.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <HelpCircle className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">
              HELP CENTER
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-mid leading-relaxed">
            Answers for students, campuses, and partners.
          </p>
        </div>
      </section>

      <section className="px-6 mb-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id as any);
                  setOpenIndex(null);
                }}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === cat.id
                    ? "bg-black text-white shadow-md"
                    : "bg-white text-mid hover:bg-gray-50 border border-black/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-black/10 overflow-hidden transition-all duration-200 hover:shadow-md"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <HelpCircle className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
                    <span className="font-semibold text-ink pr-4">
                      {faq.question}
                    </span>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5 pl-14">
                    <p className="text-mid leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-left bg-white rounded-2xl p-8 shadow-sm border border-black/10">
            <h3 className="text-2xl font-bold text-ink mb-2">
              Still have questions?
            </h3>
            <p className="text-mid mb-6">
              Reach out and we will respond quickly.
            </p>
            <a
              href="mailto:support@apnakharcha.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-black text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              Contact Support
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
