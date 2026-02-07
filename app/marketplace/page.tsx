"use client";

import { ShoppingBag, Book, UtensilsCrossed, Bike, Laptop, Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";
import Footer from "../components/Footer";

const CategoryCard = ({ icon: Icon, title, description, items }: { icon: any; title: string; description: string; items: string[] }) => (
  <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-black/10">
    <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-xl font-bold text-ink mb-2">{title}</h3>
    <p className="text-mid mb-4 text-sm">{description}</p>
    <ul className="space-y-2">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-center gap-2 text-sm text-mid">
          <div className="w-1.5 h-1.5 bg-black rounded-full" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default function Marketplace() {
  const [email, setEmail] = useState("");

  const categories = [
    {
      icon: Book,
      title: "Books & Study Materials",
      description: "Buy and sell textbooks, notes, and study guides",
      items: ["Engineering textbooks", "Medical books", "Previous year papers", "Printed notes", "Reference books"],
    },
    {
      icon: UtensilsCrossed,
      title: "Kitchen & Utensils",
      description: "Essential items for hostel and PG life",
      items: ["Pressure cookers", "Plates & bowls", "Water bottles", "Tiffin boxes", "Kitchen tools"],
    },
    {
      icon: Bike,
      title: "Transportation",
      description: "Bikes, cycles, and transport accessories",
      items: ["Bicycles", "Bike accessories", "Helmets", "Locks", "Repair kits"],
    },
    {
      icon: Laptop,
      title: "Electronics & Gadgets",
      description: "Affordable tech for students",
      items: ["Laptops", "Mobile phones", "Headphones", "Chargers", "USB drives"],
    },
  ];

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Marketplace Waitlist");
    const body = encodeURIComponent(`Please add me to the marketplace waitlist. Email: ${email}`);
    window.location.href = `mailto:hello@apnakharcha.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full mb-6 border border-black/10">
            <Sparkles className="w-4 h-4 text-black" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-mid">PLANNED</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6">Student Marketplace</h1>
          <p className="text-xl text-mid leading-relaxed mb-8">
            Buy and sell within your campus community. A safe student-only marketplace for books, utensils, cycles, and more.
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full border border-black/10">
            <Sparkles className="w-5 h-5 text-black" />
            <span className="font-semibold text-ink">Launching after MVP</span>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">What to Expect</h2>
            <p className="text-lg text-mid max-w-2xl mx-auto">
              A safe and simple marketplace designed for student needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-8 shadow-md border border-black/10">
              <ShoppingBag className="w-12 h-12 text-black mb-4" />
              <h3 className="text-2xl font-bold text-ink mb-3">Campus-Only Marketplace</h3>
              <p className="text-mid leading-relaxed">Buy and sell within your campus community with student-focused listings.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-black/10">
              <Sparkles className="w-12 h-12 text-black mb-4" />
              <h3 className="text-2xl font-bold text-ink mb-3">Easy Listing & Discovery</h3>
              <p className="text-mid leading-relaxed">List items fast and find what you need through smart categories.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-black/10">
              <ArrowRight className="w-12 h-12 text-black mb-4" />
              <h3 className="text-2xl font-bold text-ink mb-3">Secure Transactions</h3>
              <p className="text-mid leading-relaxed">Simple, transparent student-to-student transactions.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md border border-black/10">
              <Sparkles className="w-12 h-12 text-black mb-4" />
              <h3 className="text-2xl font-bold text-ink mb-3">Student-Friendly Pricing</h3>
              <p className="text-mid leading-relaxed">Fair pricing without middlemen, focused on student budgets.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">Popular Categories</h2>
            <p className="text-lg text-mid max-w-2xl mx-auto">Everything students need, all in one place.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, idx) => (
              <CategoryCard key={idx} {...category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-3xl p-12 text-ink border border-black/10 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Be the First to Know</h2>
            <p className="text-xl mb-8 text-mid">Get notified when the Student Marketplace launches.</p>
            <form onSubmit={handleNotify} className="max-w-md mx-auto">
              <div className="flex gap-3 flex-col sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-6 py-4 rounded-full text-ink focus:outline-none focus:ring-2 focus:ring-black/20 border border-black/10"
                />
                <button className="px-8 py-4 bg-black text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  Notify Me
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
