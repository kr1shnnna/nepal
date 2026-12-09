
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const LandingIntro = ({ onEnter }) => {
  const introRef = useRef(null);
  const [isLeaving, setIsLeaving] = useState(false);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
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
          ".landing-overlay",
          { opacity: 0.4 },
          { opacity: 1, duration: 1.8 },
          0
        )
        .fromTo(
          ".landing-kicker",
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 },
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
          { y: 22, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9 },
          1.15
        )
        .fromTo(
          ".landing-description",
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 },
          1.45
        )
        .fromTo(
          ".landing-enter",
          { y: 12, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.75 },
          1.7
        );
    },
    { scope: introRef }
  );

  const handleEnter = () => {
    if (isLeaving) return;

    setIsLeaving(true);

    gsap.to(introRef.current, {
      autoAlpha: 0,
      scale: 1.025,
      duration: 0.9,
      ease: "power3.inOut",
      onComplete: onEnter,
    });
  };

  return (
    <section
      ref={introRef}
      className="fixed inset-0 z-[100] isolate flex min-h-svh items-center justify-center overflow-hidden bg-[#061B2A] text-[#FFF8EA]"
      aria-label="Welcome to Nepal"
    >
      {/* Full-screen Everest photograph */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src="/images/nepal-everest.jpg"
          alt="Mount Everest rising above the Himalayan range"
          fetchPriority="high"
          className="landing-image h-full w-full object-cover object-[50%_46%] brightness-[0.96] saturate-[0.9]"
        />
      </div>

      {/* Cinematic midnight-blue overlay */}
      <div
        className="landing-overlay pointer-events-none absolute inset-0 -z-10
        bg-[radial-gradient(ellipse_at_50%_43%,rgba(4,19,31,0.32)_0%,rgba(4,19,31,0.13)_46%,transparent_72%),linear-gradient(180deg,rgba(6,27,42,0.48)_0%,rgba(18,55,80,0.17)_42%,rgba(6,27,42,0.62)_100%)]"
        aria-hidden="true"
      />

      {/* Subtle top cinematic shading */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#061B2A]/35 to-transparent"
        aria-hidden="true"
      />

      {/* Landing content */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-6 py-16 text-center sm:px-10">

        {/* Small editorial heading */}
        <p className="landing-kicker mb-5 text-[9px] font-medium tracking-[0.32em] text-[#E8BF76] drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] sm:text-[11px]">
          THE SOUL OF THE HIMALAYAS
        </p>

        {/* Main Nepali title */}
        <h1 className="landing-title font-deva text-7xl font-medium leading-[1.35] text-[#FFF8EA] drop-shadow-[0_4px_28px_rgba(0,0,0,0.65)] sm:text-8xl lg:text-[9rem]">
          नेपाल
        </h1>

        {/* Nepali subtitle */}
        <p className="landing-subtitle mt-2 font-deva text-xl text-[#F2C777] drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)] sm:text-2xl lg:text-3xl">
          हिमालको काखमा स्वागत छ।
        </p>

        {/* English description */}
        <p className="landing-description mt-7 max-w-2xl
  text-sm leading-7 text-white
  drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]
  sm:text-base sm:leading-8" >
          From the world's highest peaks to timeless traditions,
          discover the beauty, culture and spirit of Nepal.
        </p>

        



<button
  type="button"
  onClick={handleEnter}
  disabled={isLeaving}
  data-cursor="cta"
  aria-label="Enter Nepal"
  className="landing-enter mt-9 inline-flex min-h-14 min-w-40
    items-center justify-center gap-3
    rounded-full border border-[#FFF8EA]/75
    bg-[#FFF8EA]/90 px-5 py-2.5
    text-[#061B2A]
    shadow-[0_8px_30px_rgba(0,0,0,0.22)]
    backdrop-blur-xl
    transition-all duration-300
    hover:-translate-y-1
    hover:border-[#E8BF76]
    hover:bg-[#E8BF76]
    hover:shadow-[0_12px_35px_rgba(0,0,0,0.28)]
    disabled:pointer-events-none disabled:opacity-70"
>
  <img
    src="/images/namaste.png"
    alt=""
    aria-hidden="true"
    className="h-9 w-8 object-contain"
  />

  <span className="font-deva text-base font-semibold">
    नमस्ते
  </span>
</button>



      </div>
    </section>
  );
};

export default LandingIntro;

