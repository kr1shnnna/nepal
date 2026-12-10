
import { useEffect, useState } from "react";
import LandingIntro from "./components/LandingIntro";
import Hero from "./sections/Hero";

function App() {
  const [hasEntered, setHasEntered] = useState(false);

  // Prevent scrolling and interaction until the intro finishes.
  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    if (!hasEntered) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      window.scrollTo(0, 0);
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [hasEntered]);

  return (
    <>
      {/* Actual homepage underneath the landing screen */}
      <main
        aria-hidden={!hasEntered}
        inert={!hasEntered}
        className={
          hasEntered
            ? ""
            : "pointer-events-none select-none"
        }
      >
        <Hero />
      </main>

      {/* Cinematic Everest entrance */}
      {!hasEntered && (
        <LandingIntro
          onEnter={() => setHasEntered(true)}
        />
      )}
    </>
  );
}

export default App;

