
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";

import { Analytics } from "@vercel/analytics/react";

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

import Chitwan from "./pages/destinations/Chitwan";

import Pokhara from "./pages/destinations/Pokhara";

import Mustang from "./pages/destinations/Mustang";

import Bhaktapur from "./pages/destinations/Bhaktapur";

import Pashupatinath from "./pages/destinations/Pashupatinath";


import Patan from "./pages/destinations/Patan";


import JanakiMandir from "./pages/destinations/JanakiMandir";

import Swayambhunath from "./pages/destinations/Swayambhunath";











gsap.registerPlugin(ScrollTrigger);


/* =========================================
   HOMEPAGE
========================================= */

function HomePage({ hasEntered, setHasEntered, showLandingIntro ,scrollToSection}) {
  return (
    <div id="top">

      {/* Actual website */}
      <main
        aria-hidden={!hasEntered}
        inert={!hasEntered}
      >


       <Hero onScrollTo={scrollToSection} />
        <Discover />
        <Heritage />
        <Culture />
        <Gallery />
        <Footer />
      </main>

      {/* Everest landing screen */}
      {showLandingIntro && (
        <LandingIntro
          onEnter={() => setHasEntered(true)}
        />
      )}

    </div>
  );
}


/* =========================================
   404 PAGE
========================================= */

function NotFound() {
  return (
    <main className="
      flex min-h-screen flex-col
      items-center justify-center
      bg-[#F5EFE3] px-6
      text-center text-[#17231E]
    ">

      <p className="mb-4 font-manrope text-xs tracking-[0.3em] text-[#A98248]">
        404 — PAGE NOT FOUND
      </p>

      <h1 className="font-deva text-4xl sm:text-5xl">
        यो पृष्ठ भेटिएन।
      </h1>

      <Link
        to="/"
        className="mt-8 font-manrope text-xs tracking-[0.2em] underline underline-offset-8"
      >
        BACK TO NEPAL
      </Link>

    </main>
  );
}


/* =========================================
   APP CONTENT
========================================= */

function AppContent() {
  const [hasEntered, setHasEntered] = useState(false);

  const location = useLocation();

  const lenisRef = useRef(null);




  const scrollToSection = (selector) => {
  const target = document.querySelector(selector);

  if (!target) return;

  if (lenisRef.current) {
    lenisRef.current.scrollTo(target, {
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      force: true,
    });
  } else {
    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};



 
 const isHome = location.pathname === "/";

const isHomepageSectionReturn =
  isHome &&
  ["#discover", "#heritage"].includes(location.hash);

const pageHasEntered = hasEntered || isHomepageSectionReturn;

const showLandingIntro = isHome && !pageHasEntered;


useLayoutEffect(() => {
  if (isHomepageSectionReturn && !hasEntered) {
    setHasEntered(true);
  }
}, [isHomepageSectionReturn, hasEntered]);





  /* =========================================
     BROWSER SCROLL RESTORATION
  ========================================= */

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;

    // Let our own route logic control scroll position
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);


  /* =========================================
     LOCK SCROLL DURING EVEREST INTRO
  ========================================= */

  useEffect(() => {
    if (!showLandingIntro) return;

    const body = document.body;
    const html = document.documentElement;

    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = html.style.overflow;

    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    window.scrollTo(0, 0);

    return () => {
      body.style.overflow = previousBodyOverflow;
      html.style.overflow = previousHtmlOverflow;
    };
  }, [showLandingIntro]);


  /* =========================================
     INITIALIZE LENIS
  ========================================= */

  useEffect(() => {
    // Don't initialize Lenis while the Everest intro is active
    if (showLandingIntro) return;

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      syncTouch: false,
      respectReducedMotion: true,
    });

    // Store the single active instance
    lenisRef.current = lenis;


    // Keep ScrollTrigger synchronized
    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);


    // Drive Lenis through GSAP ticker
    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);


    // Refresh after initialization
    const refreshFrame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });


    // Cleanup
    return () => {
      cancelAnimationFrame(refreshFrame);

      gsap.ticker.remove(updateLenis);

      lenis.off("scroll", handleScroll);
      lenis.destroy();

      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }

      gsap.ticker.lagSmoothing(500, 33);
    };

  }, [showLandingIntro]);


  /* =========================================
     ROUTE SCROLL RESTORATION
  ========================================= */

  useLayoutEffect(() => {

    const hash = location.hash;

    if (hash) {
      const target = document.querySelector(hash);

      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, {
            immediate: true,
            force: true,
          });
        } else {
          target.scrollIntoView({
            behavior: "instant",
          });
        }
      } else {
        window.scrollTo(0, 0);
      }

    } else {
      // Every new destination page starts at the top
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, {
          immediate: true,
          force: true,
        });
      }

      window.scrollTo(0, 0);
    }

    // Refresh ScrollTrigger after the page layout settles
    const refreshFrame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(refreshFrame);

  }, [location.pathname, location.hash]);


  /* =========================================
     ROUTES
  ========================================= */

  return (
    <Routes>

      {/* Homepage */}
      <Route
        path="/"
        element={
          <HomePage
            hasEntered={pageHasEntered}
            setHasEntered={setHasEntered}
            showLandingIntro={showLandingIntro}
            scrollToSection={scrollToSection}
          />
        }
      />


      {/* Chitwan destination */}
      <Route
        path="/places/chitwan"
        element={<Chitwan onScrollTo={scrollToSection}/>}
      />



      <Route
  path="/places/pokhara"
  element={<Pokhara onScrollTo={scrollToSection} />}
/>



<Route
  path="/places/mustang"
  element={<Mustang onScrollTo={scrollToSection} />}
/>



<Route
  path="/places/bhaktapur"
  element={<Bhaktapur onScrollTo={scrollToSection} />}
/>



<Route
  path="/places/pashupatinath"
  element={<Pashupatinath onScrollTo={scrollToSection} />}
/>


<Route
  path="/places/patan"
  element={<Patan onScrollTo={scrollToSection} />}
/>



<Route
  path="/places/janaki-mandir"
  element={<JanakiMandir onScrollTo={scrollToSection} />}
/>




<Route
  path="/places/swayambhunath"
  element={<Swayambhunath onScrollTo={scrollToSection} />}
/>






      {/* 404 */}
      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}


/* =========================================
   ROOT APP
========================================= */

function App() {
  return (
    <BrowserRouter>
      <AppContent />
      <Analytics />
    </BrowserRouter>
  );
}

export default App;

