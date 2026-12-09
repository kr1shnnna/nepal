
import { useState } from "react";
import CustomCursor from "./components/CustomCursor";
import IntroLoader from "./components/IntroLoader";
import Hero from "./sections/Hero";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <CustomCursor />

      <main>
        <Hero />
      </main>

      {showIntro && (
        <IntroLoader
          onComplete={() => setShowIntro(false)}
        />
      )}
    </>
  );
}

export default App;

