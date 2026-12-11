
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Navbar from "../components/Navbar";

gsap.registerPlugin(useGSAP);

const Hero = ({ onScrollTo }) => {
  const heroRef = useRef(null);

  // Use the shared Lenis scroll function
  const handleDiscoverClick = (event) => {
    event.preventDefault();

    if (onScrollTo) {
      onScrollTo("#discover");
      return;
    }

    document
      .querySelector("#discover")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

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
      className="
        relative isolate flex min-h-svh w-full
        flex-col overflow-hidden bg-[#061B2A]
      "
    >

      {/* Background photograph */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src="/images/boudhanath-hero.webp"
          alt="Boudhanath Stupa in Kathmandu, Nepal"
          fetchPriority="high"
          decoding="async"
          className="
            hero-image h-full w-full
            object-cover object-[50%_38%]
          "
        />
      </div>


      {/* Cinematic overlays */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-r
          from-[#061B2A]/70
          via-[#061B2A]/30
          to-transparent
        "
      />

      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-b
          from-[#061B2A]/20
          via-transparent
          to-[#061B2A]/45
        "
      />


      {/* Navigation */}
      <Navbar />


      {/* Hero content */}
      <div
        className="
          relative z-10 flex flex-1
          items-center px-[7%] pb-20 pt-20
        "
      >

        <div className="max-w-2xl text-left">

          <p
            className="
              hero-eyebrow mb-7 flex items-center
              gap-3 text-[10px] font-medium
              tracking-[0.3em] text-[#E8BF76]
              sm:text-xs
            "
          >
            A COUNTRY OF MANY STORIES
          </p>


          <h1
            className="
              hero-title font-deva
              text-5xl font-medium
              leading-[1.55] text-[#FFF8EA]
              drop-shadow-[0_4px_25px_rgba(0,0,0,0.4)]
              sm:text-6xl lg:text-7xl
            "
          >
            नेपाललाई
            <br />

            <span className="text-[#E8BF76]">
              नजिकबाट चिनौँ।
            </span>
          </h1>


          <p
            className="
              hero-description mt-7
              max-w-xl text-sm leading-8
              text-white/90
              drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]
              sm:text-base
            "
          >
            Explore the landscapes, living traditions,
            ancient heritage and everyday stories
            that make Nepal extraordinary.
          </p>


          {/* Smooth Discover navigation */}
          <a
            href="#discover"
            onClick={handleDiscoverClick}
            className="
              hero-cta group mt-10 inline-flex
              items-center gap-4 text-[#FFF8EA]
              transition-colors duration-300
              hover:text-[#E8BF76]
            "
          >
            <svg
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
              className="
                h-10 w-10 shrink-0
                transition-transform duration-500
                group-hover:translate-y-1
              "
            >
              <path
                d="M50 8 V78 M32 57 C41 60 47 69 50 81 C53 69 59 60 68 57"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span
              className="
                text-[10px] font-semibold
                tracking-[2.5px]
              "
            >
              DISCOVER NEPAL
            </span>
          </a>

        </div>
      </div>

    </section>
  );
};

export default Hero;

