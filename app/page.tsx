import Hero from "./components/Hero";
import Features from "./components/Features";
import ComingSoon from "./components/ComingSoon";
import HowItWorks from "./components/HowItWorks";
import Screens from "./components/Screens";
import PathCards from "./components/PathCards";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <div id="features" className="scroll-mt-28">
        <Features />
      </div>
      <div id="how-it-works" className="scroll-mt-28">
        <HowItWorks />
      </div>
      <div id="mvp-modules" className="scroll-mt-28">
        <Screens />
      </div>
      <ComingSoon />
      <PathCards />
      <Footer />
    </div>
  );
}
