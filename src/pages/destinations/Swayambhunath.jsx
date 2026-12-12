
import { useRef } from "react";
import { Link } from "react-router-dom";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);


/* =========================================
   SHARED COMPONENTS
========================================= */

const FlagFill = ({ children, baseColor = "#F5EFE3" }) => (
  <span
    className="
      inline-block whitespace-nowrap
      bg-clip-text text-transparent
      [-webkit-background-clip:text]
      [-webkit-text-fill-color:transparent]
      [background-size:0%_100%,100%_100%]
      [background-position:left_center]
      [background-repeat:no-repeat]
      transition-[background-size]
      duration-700 ease-in-out
      group-hover:[background-size:100%_100%,100%_100%]
    "
    style={{
      backgroundImage: `
        linear-gradient(90deg, #E52B50 0%, #4D8FE8 100%),
        linear-gradient(${baseColor}, ${baseColor})
      `,
    }}
  >
    {children}
  </span>
);


function ScrollArrow() {
  return (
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
  );
}


function DirectionArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="M4.5 12H19.5M19.5 12L12.5 5M19.5 12L12.5 19"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


function SectionLabel({ children, light = false }) {
  return (
    <p
      className={`mb-5 font-manrope text-[10px] font-semibold tracking-[0.25em] ${
        light ? "text-[#E8BF76]" : "text-[#DC143C]"
      }`}
    >
      {children}
    </p>
  );
}


/* =========================================
   PARALLAX IMAGE

   Portrait images keep their natural
   composition and do not use parallax.
========================================= */

function ParallaxImage({
  src,
  alt,
  className = "",
  strength = "subtle",
  imagePosition = "center",
  overlay = false,
  children,
  portrait = false,
}) {
  return (
    <div
      data-reveal
      data-parallax-card
      className={`group relative isolate overflow-hidden rounded-[18px] ${className}`}
    >
      <div
        {...(!portrait ? { "data-parallax": strength } : {})}
        className={
          portrait
            ? "absolute inset-0 z-0"
            : `
              absolute inset-x-0
              -top-[8%] z-0
              h-[116%] w-full
              will-change-transform
            `
        }
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: imagePosition }}
          className={`
            h-full w-full object-cover
            transition-transform duration-1000 ease-out
            ${portrait ? "" : "group-hover:scale-[1.05]"}
          `}
        />
      </div>

      {overlay && (
        <div
          className="
            absolute inset-0 z-10
            bg-gradient-to-t
            from-[#101E19]/80
            via-[#101E19]/10
            to-transparent
          "
        />
      )}

      {children}
    </div>
  );
}


/* =========================================
   SWAYAMBHUNATH DESTINATION PAGE
========================================= */

export default function Swayambhunath({ onScrollTo }) {
  const pageRef = useRef(null);


  /* =========================================
     GSAP ANIMATIONS
  ========================================= */

  useGSAP(
    () => {
      /* Hero entrance animation */

      const heroImage = pageRef.current.querySelector(
        "[data-hero-image]"
      );

      const heroElements = gsap.utils.toArray(
        "[data-hero-reveal]",
        pageRef.current
      );

      const heroTimeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      if (heroImage) {
        heroTimeline.fromTo(
          heroImage,
          {
            scale: 1.07,
            autoAlpha: 0.75,
          },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 1.5,
          },
          0
        );
      }

      if (heroElements.length) {
        heroTimeline.fromTo(
          heroElements,
          {
            y: 28,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.13,
          },
          0.2
        );
      }


      /* Section reveal animations */

      const elements = gsap.utils.toArray(
        "[data-reveal]",
        pageRef.current
      );

      elements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 35,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });


      /* Image parallax */

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!prefersReducedMotion) {
        const images = gsap.utils.toArray(
          "[data-parallax]",
          pageRef.current
        );

        images.forEach((image) => {
          const intensity =
            image.dataset.parallax === "featured" ? 7 : 4;

          gsap.fromTo(
            image,
            {
              yPercent: -intensity,
            },
            {
              yPercent: intensity,
              ease: "none",
              scrollTrigger: {
                trigger: image.closest("[data-parallax-card]"),
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            }
          );
        });
      }
    },
    {
      scope: pageRef,
    }
  );


  /* =========================================
     SMOOTH SCROLL USING GLOBAL LENIS
  ========================================= */

  const handleDiscoverClick = (event) => {
    event.preventDefault();

    if (onScrollTo) {
      onScrollTo("#overview");
      return;
    }

    document
      .querySelector("#overview")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };


  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#F5EFE3] text-[#17231E]"
    >


      {/* =========================================
          HERO
      ========================================= */}

      <section
        className="
          relative isolate
          h-[100svh] min-h-[700px] max-h-[1050px]
          overflow-hidden bg-[#17231E]
          text-[#FFF8EA]
        "
      >

        {/* Hero background */}

        <div
          data-parallax-card
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <div
            data-parallax="featured"
            className="
              absolute inset-x-0
              -top-[8%] h-[116%]
              will-change-transform
            "
          >
            <img
              data-hero-image
              src="/images/swayambhunath/swayambhunath-hero.jpg"
              alt="Panoramic view of Swayambhunath Stupa above Kathmandu"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>


        {/* Image overlays */}

        <div
          className="
            absolute inset-0 z-10
            bg-gradient-to-r
            from-[#071B19]/65
            via-[#071B19]/20
            to-transparent
          "
        />

        <div
          className="
            absolute inset-0 z-10
            bg-gradient-to-t
            from-[#071B19]/75
            via-transparent
            to-[#071B19]/25
          "
        />


        {/* Navbar */}

        <div className="absolute inset-x-0 top-0 z-30 px-[6%] pt-9 sm:pt-11">

          <div className="mx-auto flex max-w-[1600px] items-center">

            <Link
              to="/"
              aria-label="Nepal homepage"
              className="
                group inline-flex items-baseline gap-0
                font-manrope text-3xl font-bold
                leading-none tracking-tight
                drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]
              "
            >
              <FlagFill>Nepal</FlagFill>
              <FlagFill baseColor="#DC143C">.</FlagFill>
            </Link>

          </div>

        </div>


        {/* Hero content */}

        <div
          className="
            absolute inset-x-0 bottom-0 z-20
            px-[6%] pb-20
            sm:pb-24 md:pb-28
          "
        >

          <div className="mx-auto max-w-[1600px]">

            <div className="max-w-3xl">

              <p
                data-hero-reveal
                className="
                  mb-7 font-manrope
                  text-[10px] tracking-[0.3em]
                  text-[#E8BF76]
                "
              >
                SWAYAMBHUNATH / THE ANCIENT STUPA
              </p>


              <h1
                data-hero-reveal
                className="
                  font-deva text-6xl leading-[1.35]
                  text-[#FFF8EA]
                  sm:text-7xl md:text-8xl lg:text-[104px]
                "
              >
                स्वयम्भूनाथ
              </h1>


              <p
                data-hero-reveal
                className="
                  mt-7 max-w-xl font-manrope
                  text-sm leading-8 text-white/90
                  sm:text-base sm:leading-9
                "
              >
                Above the Kathmandu Valley, an ancient
                hilltop sanctuary brings together
                sacred architecture, prayer flags
                and centuries of spiritual tradition.
              </p>


              <div
                data-hero-reveal
                className="
                  mt-8 flex flex-wrap items-center
                  gap-x-5 gap-y-3
                  font-manrope text-[9px]
                  tracking-[0.18em] text-white/80
                "
              >
                <span>KATHMANDU VALLEY</span>

                <span className="h-1 w-1 rounded-full bg-[#E8BF76]" />

                <span>THE HILLTOP SANCTUARY</span>
              </div>


              {/* Discover Swayambhunath */}

              <a
                href="#overview"
                onClick={handleDiscoverClick}
                className="
                  group mt-12 inline-flex
                  items-center gap-6
                  font-manrope text-[10px]
                  tracking-[0.22em]
                  text-[#FFF8EA]
                  transition-colors duration-300
                  hover:text-[#E8BF76]
                "
              >

                <span
                  className="
                    transition-transform duration-500
                    group-hover:translate-y-1
                  "
                >
                  <ScrollArrow />
                </span>

                DISCOVER SWAYAMBHUNATH

              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          OVERVIEW
      ========================================= */}

      <section
        id="overview"
        className="
          bg-[#F5EFE3]
          px-6 py-20
          sm:px-10 sm:py-24
          md:px-16 lg:px-24 lg:py-28
        "
      >

        <div className="mx-auto max-w-[1600px]">

          {/* Editorial introduction */}

          <div
            data-reveal
            className="
              mb-12 grid gap-6
              md:grid-cols-2 md:items-end
              lg:mb-16
            "
          >

            <div>

              <SectionLabel>
                DISCOVER SWAYAMBHUNATH
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                काठमाडौँमाथि
                <span className="block text-[#A98248]">
                  शान्तिको पहाड।
                </span>
              </h2>

            </div>


            <p
              className="
                max-w-lg font-manrope
                text-sm leading-7 text-[#65645C]
                md:justify-self-end md:pb-2
                lg:text-base lg:leading-8
              "
            >
              Swayambhunath is one of the
              Kathmandu Valley's most recognised
              sacred sites. Set on a hill overlooking
              the city, its stupa, surrounding shrines
              and prayer flags create a distinctive
              spiritual landscape.
            </p>

          </div>


          {/* Featured overview photograph */}

          <ParallaxImage
            src="/images/swayambhunath/swayambhunath-overview.png"
            alt="Swayambhunath Stupa overlooking Kathmandu Valley"
            className="
              min-h-[380px]
              sm:min-h-[500px]
              lg:min-h-[590px]
            "
            strength="featured"
            imagePosition="center"
            overlay
          >

            <div
              className="
                absolute bottom-7 left-7 z-20
                sm:bottom-10 sm:left-10
                lg:bottom-14 lg:left-14
              "
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                ABOVE THE KATHMANDU VALLEY
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                स्वयम्भू स्तूप
              </h3>

            </div>

          </ParallaxImage>


          {/* Supporting information */}

          <div className="mt-10 grid gap-7 md:grid-cols-2 md:gap-16 lg:mt-14">

            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              The hilltop complex is known for
              its white stupa, smaller shrines,
              monasteries and traditional
              Buddhist symbols.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              Its elevated setting offers views
              across Kathmandu, while the
              surrounding spaces remain active
              with prayer, ritual and everyday
              temple life.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          SACRED ARCHITECTURE
      ========================================= */}

      <section
        id="architecture"
        className="
          bg-[#17231E] text-[#FFF8EA]
          px-6 py-20
          sm:px-10 sm:py-24
          md:px-16 lg:px-24 lg:py-28
        "
      >

        <div className="mx-auto max-w-[1600px]">

          {/* Heading */}

          <div
            data-reveal
            className="
              mb-12 grid gap-6
              md:grid-cols-2 md:items-end
              lg:mb-16
            "
          >

            <div>

              <SectionLabel light>
                SACRED ARCHITECTURE
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                शान्तिको
                <span className="block text-[#E8BF76]">
                  पवित्र प्रतीक।
                </span>
              </h2>

            </div>


            <p
              className="
                max-w-lg font-manrope
                text-sm leading-7 text-[#D0D8D0]
                md:justify-self-end md:pb-2
                lg:text-base lg:leading-8
              "
            >
              The main stupa is recognised for
              its white dome, golden spire and
              the all-seeing Buddha eyes.
              Its architecture brings together
              symbolic forms and traditional
              Buddhist design.
            </p>

          </div>


          {/* Main stupa */}

          <ParallaxImage
            src="/images/swayambhunath/swayambhunath-stupa.jpg"
            alt="White dome and golden spire of Swayambhunath Stupa"
            className="
              min-h-[360px]
              sm:min-h-[460px]
              lg:min-h-[570px]
            "
            strength="featured"
            overlay
          >

            <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                THE MAIN STUPA
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                स्तूपको शान्त स्वरूप
              </h3>

            </div>

          </ParallaxImage>


          {/* Buddha eyes portrait */}

          <div
            className="
              mt-16 grid grid-cols-1 gap-10
              md:mt-24 md:grid-cols-12
              md:items-center md:gap-12
            "
          >

            <div className="mx-auto w-full max-w-[430px] md:col-span-5 md:mx-0">

              <ParallaxImage
                src="/images/swayambhunath/swayambhunath-buddha-eyes.jpg"
                alt="The Buddha eyes and golden spire of Swayambhunath"
                portrait
                imagePosition="center"
                className="aspect-[3/4] w-full"
              />

              <p className="mt-4 font-manrope text-[9px] text-center tracking-[0.18em] text-[#D0D8D0]/60">
                THE EYES OF THE BUDDHA
              </p>

            </div>


            <div
              data-reveal
              className="
                flex flex-col justify-center
                md:col-span-6 md:col-start-7
                lg:pl-5
              "
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                A SYMBOL OF AWARENESS
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#FFF8EA] sm:text-4xl lg:text-5xl">
                बुद्धका
                <span className="block text-[#E8BF76]">
                  करुणामय आँखा।
                </span>
              </h3>

              <p className="mt-7 font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9">
                The Buddha eyes painted on the
                stupa are among its most
                recognisable features. They
                represent awareness and wisdom
                within Buddhist tradition.
              </p>

              <p className="mt-6 font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9">
                Looking out in all four directions,
                the eyes have become an enduring
                visual symbol of Swayambhunath
                and its spiritual identity.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          THE SACRED ASCENT
      ========================================= */}

      <section
        id="sacred-ascent"
        className="
          bg-[#EDE3D2]
          px-6 py-20
          sm:px-10 sm:py-24
          md:px-16 lg:px-24 lg:py-28
        "
      >

        <div className="mx-auto max-w-[1600px]">

          {/* Heading */}

          <div
            data-reveal
            className="
              mb-12 grid gap-6
              md:grid-cols-2 md:items-end
              lg:mb-16
            "
          >

            <div>

              <SectionLabel>
                THE SACRED ASCENT
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                पाइला पाइला
                <span className="block text-[#A98248]">
                  आध्यात्मिक यात्रा।
                </span>
              </h2>

            </div>


            <p
              className="
                max-w-lg font-manrope
                text-sm leading-7 text-[#65645C]
                md:justify-self-end md:pb-2
                lg:text-base lg:leading-8
              "
            >
              The climb towards the hilltop
              complex is part of the experience
              of visiting Swayambhunath.
              Along the way, visitors encounter
              sacred structures, smaller shrines
              and views across the valley.
            </p>

          </div>


          {/* Staircase portrait and information */}

          <div
            className="
              grid grid-cols-1 gap-10
              md:grid-cols-12 md:items-center
              md:gap-12
            "
          >

            <div className="mx-auto w-full max-w-[450px] md:col-span-5 md:mx-0">

              <ParallaxImage
                src="/images/swayambhunath/swayambhunath-stairs.jpg"
                alt="Stone staircase leading up to Swayambhunath"
                portrait
                imagePosition="center"
                className="aspect-[3/4] w-full"
              />

              <p className="mt-4 font-manrope text-[9px] text-center tracking-[0.18em] text-[#897D6A]">
                THE STAIRWAY TO SWAYAMBHU
              </p>

            </div>


            <div
              data-reveal
              className="
                flex flex-col justify-center
                md:col-span-6 md:col-start-7
                lg:pl-5
              "
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#A45E42]">
                THE JOURNEY UPHILL
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#17231E] sm:text-4xl lg:text-5xl">
                मन्दिरतर्फका
                <span className="block text-[#A98248]">
                  ढुङ्गे सिँढीहरू।
                </span>
              </h3>

              <p className="mt-7 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                The stone staircase leading
                towards the hilltop sanctuary
                is one of its defining features.
                Each step brings visitors closer
                to the stupa and the surrounding
                religious complex.
              </p>

              <p className="mt-6 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                Prayer flags, resting places
                and smaller shrines make the
                ascent a memorable part of
                the wider temple experience.
              </p>

            </div>

          </div>


          {/* Ajima shrines portrait */}

          <div
            className="
              mt-20 grid grid-cols-1 gap-10
              md:mt-32 md:grid-cols-12
              md:items-center md:gap-12
            "
          >

            <div
              data-reveal
              className="md:col-span-5"
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#A45E42]">
                SHRINES OF THE COMPLEX
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#17231E] sm:text-4xl">
                अजिमा र
                <span className="block text-[#A98248]">
                  वरिपरिका देवालय।
                </span>
              </h3>

              <p className="mt-7 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                Beyond the central stupa,
                the hilltop complex includes
                smaller shrines and sacred
                structures that contribute
                to its rich religious landscape.
              </p>

              <p className="mt-6 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                These surrounding spaces
                reveal another layer of the
                site's heritage, where local
                traditions and Buddhist
                practices share the same
                historic landscape.
              </p>

            </div>


            <div className="mx-auto w-full max-w-[400px] md:col-span-5 md:col-start-8">

              <ParallaxImage
                src="/images/swayambhunath/swayambhunath-ajima-shrines.jpg"
                alt="Ajima shrine and smaller sacred structures at Swayambhunath"
                portrait
                imagePosition="center"
                className="aspect-[2729/3769] w-full"
              />

              <p className="mt-4 font-manrope text-[9px]  text-center tracking-[0.18em] text-[#897D6A]">
                AJIMA SHRINES / SWAYAMBHUNATH
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          PRAYER & RITUAL
      ========================================= */}

      <section
        id="prayer-ritual"
        className="
          bg-[#17231E] text-[#FFF8EA]
          px-6 py-20
          sm:px-10 sm:py-24
          md:px-16 lg:px-24 lg:py-28
        "
      >

        <div className="mx-auto max-w-[1600px]">

          {/* Heading */}

          <div
            data-reveal
            className="
              mb-12 grid gap-6
              md:grid-cols-2 md:items-end
              lg:mb-16
            "
          >

            <div>

              <SectionLabel light>
                PRAYER & RITUAL
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                प्रार्थनाको
                <span className="block text-[#E8BF76]">
                  निरन्तर प्रवाह।
                </span>
              </h2>

            </div>


            <p
              className="
                max-w-lg font-manrope
                text-sm leading-7 text-[#D0D8D0]
                md:justify-self-end md:pb-2
                lg:text-base lg:leading-8
              "
            >
              Prayer wheels, colourful flags
              and everyday devotional practices
              are part of the atmosphere
              surrounding the hilltop complex.
            </p>

          </div>


          {/* Prayer wheels photograph */}

          <ParallaxImage
            src="/images/swayambhunath/swayambhunath-prayer-wheels.jpg"
            alt="Traditional prayer wheels at Swayambhunath"
            className="
              min-h-[360px]
              sm:min-h-[460px]
              lg:min-h-[580px]
            "
            strength="featured"
            overlay
          >

            <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10 lg:bottom-14 lg:left-14">

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                THE RHYTHM OF DEVOTION
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                प्रार्थना चक्र
              </h3>

            </div>

          </ParallaxImage>


          {/* Supporting information */}

          <div className="mt-10 grid gap-7 md:grid-cols-2 md:gap-16 lg:mt-14">

            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#D0D8D0]
                sm:text-base sm:leading-9
              "
            >
              Prayer wheels are an important
              part of Tibetan Buddhist practice.
              They are traditionally turned
              as an act of devotion and
              spiritual reflection.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#D0D8D0]
                sm:text-base sm:leading-9
              "
            >
              Alongside prayer flags and
              sacred symbols, these rituals
              contribute to the distinctive
              spiritual atmosphere of
              Swayambhunath.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          LIFE ON THE HILL
      ========================================= */}

      <section
        id="life-on-the-hill"
        className="
          bg-[#F5EFE3]
          px-6 py-20
          sm:px-10 sm:py-24
          md:px-16 lg:px-24 lg:py-28
        "
      >

        <div className="mx-auto max-w-[1600px]">

          {/* Heading */}

          <div
            data-reveal
            className="
              mb-12 grid gap-6
              md:grid-cols-2 md:items-end
              lg:mb-16
            "
          >

            <div>

              <SectionLabel>
                LIFE ON THE HILL
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                मन्दिरभन्दा
                <span className="block text-[#A98248]">
                  परको जीवन।
                </span>
              </h2>

            </div>


            <p
              className="
                max-w-lg font-manrope
                text-sm leading-7 text-[#65645C]
                md:justify-self-end md:pb-2
                lg:text-base lg:leading-8
              "
            >
              The hill is also a living
              natural environment. Monkeys,
              local activity and visitors
              form part of the everyday
              character of this historic site.
            </p>

          </div>


          {/* Monkey portrait */}

          <div
            className="
              grid grid-cols-1 gap-10
              md:grid-cols-12 md:items-center
              md:gap-12
            "
          >

            <div className="mx-auto w-full max-w-[450px] md:col-span-5 md:mx-0">

              <ParallaxImage
                src="/images/swayambhunath/swayambhunath-monkeys.png"
                alt="Monkey at Swayambhunath Temple in Kathmandu"
                portrait
                imagePosition="center"
                className="aspect-[3/4] w-full"
              />

              <p className="mt-4 font-manrope text-[9px]  text-center tracking-[0.18em] text-[#8B806F]">
                THE RESIDENTS OF THE HILL
              </p>

            </div>


            <div
              data-reveal
              className="
                flex flex-col justify-center
                md:col-span-6 md:col-start-7
                lg:pl-5
              "
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#A98248]">
                THE MONKEY TEMPLE
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#17231E] sm:text-4xl lg:text-5xl">
                पहाडका
                <span className="block text-[#A98248]">
                  चञ्चल बासिन्दा।
                </span>
              </h3>

              <p className="mt-7 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                Swayambhunath is popularly
                known as the Monkey Temple
                because of the monkeys
                that inhabit the hill.
                They have become a familiar
                part of the visitor experience.
              </p>

              <p className="mt-6 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                Along with the stupa, shrines
                and surrounding greenery,
                they contribute to the unique
                character of this hilltop
                sanctuary.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          BACK TO HERITAGE
      ========================================= */}

      <section
        className="
          bg-[#F5EFE3]
          px-[6%] pb-12
          sm:pb-14
        "
      >

        <div className="mx-auto flex max-w-[1500px] justify-end">

          <Link
            to="/#heritage"
            className="
              group inline-flex items-center gap-4
              font-manrope text-[10px]
              tracking-[0.2em] text-[#17231E]
              transition-colors duration-300
              hover:text-[#A98248]
            "
          >

            <span className="rotate-180 transition-transform duration-300 group-hover:-translate-x-1">
              <DirectionArrow />
            </span>

            BACK TO HERITAGE

          </Link>

        </div>

      </section>

    </main>
  );
}


