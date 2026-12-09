import { useEffect, useState } from "react";
import CustomCursor from "./components/CustomCursor";
import LandingIntro from "./components/LandingIntro";
import Hero from "./sections/Hero";

function App() {
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (hasEntered) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.scrollTo(0, 0);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [hasEntered]);

  return (
    <>
      <CustomCursor />
      {hasEntered ? (
        <main>
          <Hero />
        </main>
      ) : (
        <LandingIntro onEnter={() => setHasEntered(true)} />
      )}
    </>
  );
}

export default App;

