import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import AppStores from "@/components/AppStores";
import Marketing from "@/components/Marketing";
import BusinessSolutions from "@/components/BusinessSolutions";
import WhyDevarc from "@/components/WhyDevarc";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Particles from "@/components/Particles";
import MouseGlow from "@/components/MouseGlow";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <Loader />
      <Particles />
      <MouseGlow />
      <SmoothScroll />

      <Navbar />
      <Hero />
      <Statement />

      <AppStores />

      <Marketing />

      <BusinessSolutions />

      <WhyDevarc />

      <Process />

      <Contact />

      <Footer />
    </>
  );
}
