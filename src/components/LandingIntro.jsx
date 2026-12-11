
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const EVEREST_IMAGE = "/images/nepal-everest.jpg";

const LandingIntro = ({ onEnter }) => {
  const introRef = useRef(null);
  const leftCurtainRef = useRef(null);
  const rightCurtainRef = useRef(null);
  const overlayRef = useRef(null);

  const [isLeaving, setIsLeaving] = useState(false);

  // Initial landing animation
  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .fromTo(
          ".landing-image",
          { scale: 1.14 },
          {
            scale: 1,
            duration: 3.2,
            ease: "power2.out",
          },
          0
        )
        .fromTo(
          overlayRef.current,
          { opacity: 0.35 },
          {
            opacity: 1,
            duration: 1.6,
          },
          0
        )
        .fromTo(
          ".landing-kicker",
          {
            y: 18,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          0.45
        )
        .fromTo(
          ".landing-title",
          {
            y: 38,
            autoAlpha: 0,
            filter: "blur(8px)",
          },
          {
            y: 0,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 1.1,
          },
          0.75
        )
        .fromTo(
          ".landing-subtitle",
          {
            y: 22,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
          },
          1.15
        )
        .fromTo(
          ".landing-description",
          {
            y: 16,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          1.45
        )
        .fromTo(
          ".landing-enter",
          {
            y: 12,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
          },
          1.7
        );
    },
    {
      scope: introRef,
    }
  );

 
 
 
const handleEnter = () => {
  if (isLeaving) return;

  setIsLeaving(true);

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    onEnter?.();
    return;
  }

  const timeline = gsap.timeline({
    defaults: {
      ease: "power4.inOut",
    },
    onComplete: () => {
      onEnter?.();
    },
  });

  // Arrow moves down and disappears
  timeline.to(
    ".landing-enter",
    {
      y: 18,
      autoAlpha: 0,
      duration: 0.3,
      ease: "power2.in",
    },
    0
  );

  // Text gently disappears
  timeline.to(
    ".landing-content",
    {
      y: -15,
      autoAlpha: 0,
      duration: 0.4,
      ease: "power2.in",
    },
    0.05
  );

  // Entire Everest screen rolls upward
  timeline.to(
    introRef.current,
    {
      yPercent: -100,
      duration: 1.4,
      ease: "power4.inOut",
    },
    0.2
  );
};

;

  return (
    <section
      ref={introRef}
      aria-label="Welcome to Nepal"
      className="fixed inset-0 z-[100] isolate flex min-h-svh items-center justify-center overflow-hidden bg-[#061B2A] text-[#FFF8EA] will-change-transform"
    >
    




{/* FULL-SCREEN ROLLING SHUTTER */}
<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

  <img
    src="/images/nepal-everest.jpg"
    alt=""
    fetchPriority="high"
    draggable="false"
    className="landing-image h-full w-full object-cover object-[50%_46%]"
  />

</div>




      {/* --------------------------------
          CINEMATIC BLUE OVERLAY
      -------------------------------- */}

      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_43%,rgba(4,19,31,0.32)_0%,rgba(4,19,31,0.13)_46%,transparent_72%),linear-gradient(180deg,rgba(6,27,42,0.48)_0%,rgba(18,55,80,0.17)_42%,rgba(6,27,42,0.62)_100%)]"
      />

      {/* --------------------------------
          LANDING CONTENT
      -------------------------------- */}

      <div className="landing-content relative z-10 flex w-full max-w-5xl flex-col items-center px-6 py-16 text-center sm:px-10">

        <p className="landing-kicker mb-5 text-[9px] font-medium tracking-[0.32em] text-[#E8BF76] drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] sm:text-[11px]">
          THE SOUL OF THE HIMALAYAS
        </p>

        <h1 className="landing-title font-deva text-7xl font-medium leading-[1.35] text-[#FFF8EA] drop-shadow-[0_4px_28px_rgba(0,0,0,0.65)] sm:text-8xl lg:text-[9rem]">
          नेपाल
        </h1>

        <p className="landing-subtitle mt-2 font-deva text-xl text-[#F2C777] drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)] sm:text-2xl lg:text-3xl">
          हिमालको काखमा स्वागत छ।
        </p>

        <p className="landing-description mt-7 max-w-2xl text-sm leading-7 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] sm:text-base sm:leading-8">
          From the world's highest peaks to timeless traditions,
          discover the beauty, culture and spirit of Nepal.
        </p>

        {/* DOWNWARD ARROW */}
        <button
          type="button"
          onClick={handleEnter}
          disabled={isLeaving}
          aria-label="Open Nepal"
          className="landing-enter group mt-10 grid h-14 w-14 place-items-center bg-transparent text-[#FFF8EA]/90 transition-colors duration-300 hover:text-[#E8BF76] focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8BF76] disabled:pointer-events-none hover:cursor-pointer"
        >
          <svg
            viewBox="0 0 100 100"
            fill="none"
            aria-hidden="true"
            className="h-12 w-12 overflow-visible transition-transform duration-500 group-hover:translate-y-1"
          >
            <path
              d="M50 8 V78 M32 57 C41 60 47 69 50 81 C53 69 59 60 68 57"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

      </div>
    </section>
  );
};

export default LandingIntro;
