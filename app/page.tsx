import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import WhyMonolithic from "@/components/WhyMonolithic";
import Materials from "@/components/Materials";
import AIProcess from "@/components/AIProcess";
import Printer from "@/components/Printer";
import Reserve from "@/components/Reserve";
import BrandMark from "@/components/BrandMark";
import Investors from "@/components/Investors";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function HomePage() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <StatsBar />
        <WhyMonolithic />
        <Materials />
        <AIProcess />
        <Printer />
        <Reserve />
        <BrandMark />
        <Investors />
      </main>
      <Footer />
    </>
  );
}
