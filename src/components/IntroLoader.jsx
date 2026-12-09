
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const IntroLoader = ({ onComplete }) => {
  const introRef = useRef(null);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".intro-kicker", {
          y: 20,
          opacity: 0,
          duration: 0.9,
        })
        .from(
          ".intro-mountains",
          {
            y: 90,
            opacity: 0,
            duration: 1.5,
          },
          "-=0.4"
        )
        .from(
          ".intro-title",
          {
            y: 45,
            opacity: 0,
            duration: 1.1,
          },
          "-=0.7"
        )
        .from(
          ".intro-subtitle",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".intro-enter",
          {
            y: 15,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3"
        );
    }, introRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = () => {
    if (entering) return;

    setEntering(true);

    gsap.to(introRef.current, {
      opacity: 0,
      scale: 1.04,
      duration: 1.2,
      ease: "power3.inOut",
      onComplete,
    });
  };

  return (
    <div className="intro-loader" ref={introRef}>
      <div className="intro-glow" />

      <div className="intro-topline">
        <span>NEPAL</span>
        <span>86°55' E — 27°59' N</span>
      </div>

      <div className="intro-content">
        <p className="intro-kicker">
          A JOURNEY BEGINS HERE
        </p>

        <svg
          className="intro-mountains"
          viewBox="0 0 1440 550"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mountainFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#52635D" />
              <stop offset="100%" stopColor="#17231E" />
            </linearGradient>
          </defs>

          <path
            d="M0 420 L160 265 L260 350 L430 110 L590 350 L730 220 L900 390 L1080 95 L1260 345 L1370 230 L1440 300 L1440 550 L0 550 Z"
            fill="#263B34"
          />

          <path
            d="M0 470 L190 330 L340 420 L515 195 L700 425 L850 275 L1040 435 L1210 175 L1440 440 L1440 550 L0 550 Z"
            fill="url(#mountainFill)"
          />

          <path
            d="M430 110 L385 184 L430 164 L464 205 L430 110 L470 180 L510 164 L590 350"
            fill="#DCE0D8"
            opacity=".75"
          />

          <path
            d="M1080 95 L1027 190 L1080 165 L1115 205 L1080 95 L1120 175 L1158 160 L1260 345"
            fill="#E4E6DA"
            opacity=".8"
          />

          <path
            d="M0 455 Q300 380 600 460 T1200 430 T1440 450 L1440 550 L0 550 Z"
            fill="#17231E"
            opacity=".7"
          />
        </svg>

        <h1 className="intro-title devanagari">
          नेपाल
        </h1>

        <p className="intro-subtitle devanagari">
          हिमालदेखि संस्कृतिसम्म
        </p>

        <p className="intro-english">
          THE SOUL OF THE HIMALAYAS
        </p>

        <button
          className="intro-enter"
          onClick={handleEnter}
          disabled={entering}
          data-cursor="hover"
        >
          <span>{entering ? "ENTERING..." : "ENTER NEPAL"}</span>
          <span className="enter-arrow">↗</span>
        </button>
      </div>

      <div className="intro-bottom">
        <span>LAND OF THE HIMALAYAS</span>
        <span>EST. IN THE HEART OF THE WORLD</span>
      </div>
    </div>
  );
};

export default IntroLoader;

