
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Navbar from "../components/Navbar";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .fromTo(
          ".hero-image",
          {
            scale: 1.08,
          },
          {
            scale: 1,
            duration: 2.5,
            ease: "power2.out",
          },
          0
        )
        .fromTo(
          ".hero-eyebrow",
          {
            y: 20,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          0.4
        )
        .fromTo(
          ".hero-title",
          {
            y: 35,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
          },
          0.65
        )
        .fromTo(
          ".hero-description",
          {
            y: 20,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          1
        )
        .fromTo(
          ".hero-cta",
          {
            y: 15,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
          },
          1.25
        );
    },
    {
      scope: heroRef,
    }
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate flex min-h-svh w-full
        flex-col overflow-hidden bg-[#061B2A]"
    >
      {/* Background photograph */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src="/images/boudhanath-hero.webp"
          alt="Boudhanath Stupa in Kathmandu, Nepal"
          fetchPriority="high"
          className="hero-image h-full w-full
            object-cover object-center"
        />
      </div>

      {/* Cinematic overlays */}
      <div
        className="pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-r
          from-[#061B2A]/85
          via-[#061B2A]/45
          to-[#061B2A]/10"
      />

      <div
        className="pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-b
          from-[#061B2A]/35
          via-transparent
          to-[#061B2A]/65"
      />

      {/* Navigation */}
      <Navbar />

      {/* Hero content */}
      <div className="relative z-10 flex flex-1
        items-center px-[7%] pb-20 pt-20">

        <div className="max-w-2xl text-left">

          <p className="hero-eyebrow mb-7 flex items-center
            gap-3 text-[10px] font-medium
            tracking-[0.3em] text-[#E8BF76] sm:text-xs">

            A COUNTRY OF MANY STORIES
          </p>

          <h1 className="hero-title font-deva
            text-5xl font-medium leading-[1.55]
            text-[#FFF8EA]
            drop-shadow-[0_4px_25px_rgba(0,0,0,0.4)]
            sm:text-6xl lg:text-7xl">

            नेपाललाई
            <br />

            <span className="text-[#E8BF76]">
              नजिकबाट चिनौँ।
            </span>
          </h1>

          <p className="hero-description mt-7
            max-w-xl text-sm leading-8
            text-white/90
            drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]
            sm:text-base">

            Explore the landscapes, living traditions,
            ancient heritage and everyday stories
            that make Nepal extraordinary.
          </p>

          <a
            href="#discover"
            className="hero-cta mt-10 inline-flex
              items-center justify-center
              border border-[#E8BF76]/70
              bg-[#061B2A]/25
              px-8 py-4
              text-[10px] font-medium
              tracking-[2px] text-[#FFF8EA]
              backdrop-blur-sm
              transition-all duration-500
              hover:-translate-y-1
              hover:border-[#E8BF76]
              hover:bg-[#E8BF76]
              hover:text-[#061B2A]"
          >
            DISCOVER NEPAL
          </a>

        </div>
      </div>

    </section>
  );
};

export default Hero;

