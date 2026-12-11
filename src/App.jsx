
import { useEffect, useState } from "react";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "lenis/dist/lenis.css";

import LandingIntro from "./components/LandingIntro";
import Hero from "./sections/Hero";
import Discover from "./sections/Discover";
import Heritage from "./sections/Heritage";
import Culture from "./sections/Culture";
import Gallery from "./sections/Gallery";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [hasEntered, setHasEntered] = useState(false);

  // Lock scrolling during the Everest landing screen
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;

    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;

    if (!hasEntered) {
      body.style.overflow = "hidden";
      html.style.overflow = "hidden";
      window.scrollTo(0, 0);
    }

    return () => {
      body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
    };
  }, [hasEntered]);

  // Initialize Lenis and synchronize with GSAP
  useEffect(() => {
    if (!hasEntered) return;

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
      respectReducedMotion: true,
    });

    // Update ScrollTrigger whenever Lenis scrolls
    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    // Drive Lenis through GSAP's ticker
    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Refresh triggers after the homepage becomes visible
    const refreshFrame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshFrame);

      gsap.ticker.remove(updateLenis);
      lenis.destroy();

      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [hasEntered]);

  return (
    <>
      {/* Actual website */}
      <main
        aria-hidden={!hasEntered}
        inert={!hasEntered}
      >
        <Hero />
        <Discover />
        <Heritage />
        <Culture />
        <Gallery />
        <Footer />
      </main>

      {/* Everest landing screen */}
      {!hasEntered && (
        <LandingIntro
          onEnter={() => setHasEntered(true)}
        />
      )}
    </>
  );
}

export default App;

