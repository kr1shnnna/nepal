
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
          className="
            h-full w-full object-cover
            transition-transform duration-1000 ease-out
            group-hover:scale-[1.05]
          "
        />
      </div>

      {overlay && (
        <div
          className="
            absolute inset-0 z-10
            bg-gradient-to-t
            from-[#071B19]/80
            via-[#071B19]/10
            to-transparent
          "
        />
      )}

      {children}
    </div>
  );
}


/* =========================================
   BHAKTAPUR DESTINATION PAGE
========================================= */

export default function Bhaktapur({ onScrollTo }) {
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
            transformOrigin: "center top",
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
          overflow-hidden bg-[#171717]
          text-[#FFF8EA]
        "
      >

        {/* Hero background */}
{/* Hero background */}

<div className="absolute inset-0 z-0 overflow-hidden">
<div className="absolute inset-y-0 left-[1%] w-[102%]">
    <img
      data-hero-image
      src="/images/bhaktapur/bhaktapur-hero.jpg"
      alt="Nyatapola Temple in Bhaktapur"
      loading="eager"
      fetchPriority="high"
      decoding="async"
      className="
        h-full w-full
        object-cover object-top
      "
    />
  </div>
</div>



        {/* Image overlays */}

        <div
          className="
            absolute inset-0 z-10
            bg-gradient-to-r
            from-black/65
            via-black/20
            to-transparent
          "
        />

        <div
          className="
            absolute inset-0 z-10
            bg-gradient-to-t
            from-black/75
            via-transparent
            to-black/35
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
                BHAKTAPUR / THE CITY OF DEVOTEES
              </p>


              <h1
                data-hero-reveal
                className="
                  font-deva text-6xl leading-[1.35]
                  text-[#FFF8EA]
                  sm:text-7xl md:text-8xl lg:text-[104px]
                "
              >
                भक्तपुर
              </h1>


              <p
                data-hero-reveal
                className="
                  mt-7 max-w-xl font-manrope
                  text-sm leading-8 text-white/90
                  sm:text-base sm:leading-9
                "
              >
                A city of timeless courtyards, intricate
                craftsmanship and centuries-old traditions,
                where Nepal's history continues to live
                in every street.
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
                <span>BAGMATI PROVINCE</span>

                <span className="h-1 w-1 rounded-full bg-[#E8BF76]" />

                <span>THE ANCIENT CITY</span>
              </div>


              {/* Discover Bhaktapur */}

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

                DISCOVER BHAKTAPUR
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
                THE CITY OF DEVOTEES
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                इतिहासको जीवित
                <span className="block text-[#A98248]">
                  सहर।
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
              Once the capital of the Malla kingdom,
              Bhaktapur preserves an extraordinary
              collection of temples, courtyards and
              traditional Newari architecture.
              Its historic centre is a place where
              everyday life unfolds among centuries
              of heritage.
            </p>

          </div>


          {/* Featured Durbar Square photograph */}

          <ParallaxImage
            src="/images/bhaktapur/bhaktapur-overview.jpg"
            alt="Historic Durbar Square in Bhaktapur"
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
                THE HISTORIC HEART OF BHAKTAPUR
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                भक्तपुर दरबार क्षेत्र
              </h3>

            </div>
          </ParallaxImage>


          {/* Supporting information */}

          <div
            className="
              mt-10 grid gap-7
              md:grid-cols-2 md:gap-16
              lg:mt-14
            "
          >

            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              From ancient courtyards to beautifully
              preserved temples, the city's historic
              centre reflects the extraordinary
              architectural legacy of the Newar people.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              The character of Bhaktapur is found in
              both its celebrated monuments and its
              everyday moments, from traditional
              craftsmanship to local community life.
            </p>

          </div>

        </div>
      </section>


      {/* =========================================
          ARCHITECTURE & COURTYARDS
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
                ARCHITECTURE & COURTYARDS
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                इतिहासको
                <span className="block text-[#E8BF76]">
                  कला र सौन्दर्य।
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
              Every courtyard reveals a different
              chapter of the city's architectural
              heritage, from monumental palace facades
              to extraordinary details crafted by hand.
            </p>

          </div>


          {/* Asymmetric architectural photographs */}

          <div
            className="
              grid grid-cols-1 gap-5
              md:grid-cols-12 md:auto-rows-[220px]
              lg:gap-6
            "
          >

            {/* 55 Window Palace */}

            <ParallaxImage
              src="/images/bhaktapur/bhaktapur-55-windows.jpg"
              alt="Intricately carved wooden windows of the 55-Window Palace"
              className="
                min-h-[380px]
                md:col-span-8 md:row-span-2
                md:min-h-0
              "
              strength="featured"
              overlay
            >

              <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

                <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                  THE ROYAL PALACE
                </p>

                <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                  ५५ झ्याले दरबार
                </h3>

                <p className="mt-2 font-manrope text-[10px] tracking-[0.12em] text-white/80">
                  THE 55-WINDOW PALACE
                </p>

              </div>

            </ParallaxImage>


            {/* Golden Gate */}

            <ParallaxImage
              src="/images/bhaktapur/bhaktapur-golden-gate.png"
              alt="The ornate Golden Gate of Bhaktapur"
              className="
                min-h-[320px]
                md:col-span-4 md:row-span-2
                md:min-h-0
              "
              strength="subtle"
              overlay
            >

              <div className="absolute bottom-7 left-7 z-20">

                <p className="font-manrope text-[9px] tracking-[0.22em] text-[#E8BF76]">
                  THE GOLDEN GATE
                </p>

                <h3 className="mt-3 font-deva text-2xl text-white sm:text-3xl">
                  सुनौलो ढोका
                </h3>

              </div>

            </ParallaxImage>

          </div>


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
              The 55-Window Palace is celebrated
              for its remarkable wooden architecture,
              with intricate windows and traditional
              decorative details.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#D0D8D0]
                sm:text-base sm:leading-9
              "
            >
              The Golden Gate stands as one of
              Bhaktapur's most admired examples of
              traditional metalwork and ornamental art.
            </p>

          </div>


          {/* Architectural statement */}

          <div
            data-reveal
            className="
              mt-20
              max-w-3xl
              lg:mt-28
            "
          >

            <p className="font-deva text-3xl leading-[1.5] text-[#E8BF76] md:text-5xl">
              कला र संस्कृतिको
              <span className="block">
                अमूल्य सम्पदा।
              </span>
            </p>

            <p className="mt-5 font-manrope text-[9px] tracking-[0.2em] text-[#D0D8D0]/60">
              AN INVALUABLE HERITAGE OF ART & CULTURE
            </p>

          </div>

        </div>
      </section>


      {/* =========================================
          CRAFTSMANSHIP
      ========================================= */}

      <section
        id="craftsmanship"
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
                THE ART OF MAKING
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                हातले बनेको
                <span className="block text-[#A45E42]">
                  परम्परा।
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
              In Bhaktapur, traditional craft is
              more than an art form. It is part of
              the rhythm of the city, passed from
              one generation to another.
            </p>

          </div>


          {/* Pottery feature */}

          <div className="grid gap-12 md:grid-cols-12 md:items-center md:gap-10 lg:gap-16">

            <ParallaxImage
              src="/images/bhaktapur/bhaktapur-pottery.jpg"
              alt="A traditional potter shaping clay in Bhaktapur"
              className="
                min-h-[360px]
                md:col-span-7
                sm:min-h-[450px]
                lg:min-h-[550px]
              "
              strength="featured"
              overlay
            >

              <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

                <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                  THE POTTERY SQUARE
                </p>

                <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                  माटोका कथाहरू
                </h3>

              </div>

            </ParallaxImage>


            <div
              data-reveal
              className="md:col-span-5 md:pl-2 lg:pl-8"
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#A45E42]">
                TRADITIONAL POTTERY
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#17231E] sm:text-4xl lg:text-5xl">
                माटोबाट
                <span className="block text-[#A45E42]">
                  जीवनसम्म।
                </span>
              </h3>

              <p className="mt-7 max-w-lg font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                In the open spaces of Pottery Square,
                clay is shaped by hand into vessels
                and everyday objects. The spinning
                wheel, patient hands and drying rows
                of earthenware are part of Bhaktapur's
                living identity.
              </p>


              <div className="mt-9">

                <ParallaxImage
                  src="/images/bhaktapur/bhaktapur-pottery-rows.jpg"
                  alt="Rows of handmade clay pots drying in the sun"
                  className="
                    min-h-[220px]
                    sm:min-h-[280px]
                  "
                  strength="subtle"
                />

              </div>

            </div>

          </div>


          {/* Woodcarving */}

          <div className="mt-20 grid gap-12 md:mt-32 md:grid-cols-12 md:items-center md:gap-10 lg:gap-16">

            <div
              data-reveal
              className="md:col-span-5"
            >

              <SectionLabel>
                THE ARTISANS
              </SectionLabel>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#17231E] sm:text-4xl lg:text-5xl">
                काठमा कुँदिएको
                <span className="block text-[#A45E42]">
                  सौन्दर्य।
                </span>
              </h3>

              <p className="mt-7 max-w-lg font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                Intricate wooden windows, doors
                and structural ornaments reveal
                the remarkable skill of traditional
                Newari woodcarvers. Their work gives
                Bhaktapur's streets and courtyards
                a character that cannot be replicated.
              </p>

              <p className="mt-6 font-manrope text-[9px] tracking-[0.2em] text-[#A45E42]">
                A LEGACY CARVED BY HAND
              </p>

            </div>


            <ParallaxImage
              src="/images/bhaktapur/bhaktapur-woodcarving.jpg"
              alt="Detailed traditional Newari wooden carving"
              className="
                min-h-[360px]
                md:col-span-7
                sm:min-h-[450px]
                lg:min-h-[540px]
              "
              strength="featured"
            />

          </div>

        </div>
      </section>


      {/* =========================================
          PEOPLE & CULTURE
      ========================================= */}

      <section
        id="culture"
        className="
          bg-[#F5EFE3]
          px-6 py-20
          sm:px-10 sm:py-24
          md:px-16 lg:px-24 lg:py-28
        "
      >
        <div className="mx-auto max-w-[1600px]">

          {/* Heading */}

          <div data-reveal>

            <SectionLabel>
              PEOPLE & CULTURE
            </SectionLabel>

            <h2
              className="
                font-deva text-4xl font-medium
                leading-[1.3] text-[#17231E]
                sm:text-5xl lg:text-6xl
              "
            >
              परम्पराले भरिएको
              <span className="block text-[#A98248]">
                जीवन।
              </span>
            </h2>

          </div>


          {/* Portrait street image */}

          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:gap-12">

            <div
              className="mx-auto w-full max-w-[470px] md:col-span-5 md:mx-0"
              data-reveal
            >

              <ParallaxImage
                src="/images/bhaktapur/bhaktapur-street.png"
                alt="A traditional narrow street in Bhaktapur"
                portrait
                className="
                  mx-auto aspect-[3/4]
                  w-full max-w-[450px]
                "
              />

              <p className="mt-4 font-manrope text-center text-[9px] tracking-[0.18em] text-[#8B806F]">
                THE STREETS OF BHAKTAPUR
              </p>

            </div>


            <div className="flex flex-col justify-center md:col-span-5 md:col-start-8 md:pt-12">

              <div data-reveal>

                <p className="font-deva text-3xl leading-[1.5] text-[#9A684A] md:text-4xl">
                  परम्परा जीवन हो।
                </p>

                <p className="mt-3 font-manrope text-[9px] tracking-[0.18em] text-[#8B806F]">
                  TRADITION IS LIFE
                </p>


                <p className="mt-9 font-manrope text-sm leading-8 text-[#596057] sm:text-base sm:leading-9">
                  Beyond its monuments, Bhaktapur
                  is shaped by the people who call
                  it home. Daily rituals, traditional
                  festivals, local gatherings and
                  familiar streets keep its cultural
                  identity alive.
                </p>


                <p className="mt-6 font-manrope text-sm leading-8 text-[#596057] sm:text-base sm:leading-9">
                  The city's Newari heritage is
                  experienced not just through its
                  architecture, but through its
                  communities, celebrations and
                  everyday traditions.
                </p>

              </div>

            </div>

          </div>


          {/* Bisket Jatra */}

          <div className="mt-20 grid gap-12 md:mt-32 md:grid-cols-12 md:items-center md:gap-10 lg:gap-16">

            <div
              data-reveal
              className="md:col-span-5"
            >

              <SectionLabel>
                BISKET JATRA
              </SectionLabel>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#17231E] sm:text-4xl lg:text-5xl">
                उत्सव र
                <span className="block text-[#A98248]">
                  परम्पराको सहर।
                </span>
              </h3>


              <p className="mt-7 max-w-lg font-manrope text-sm leading-8 text-[#596057] sm:text-base sm:leading-9">
                Bisket Jatra is one of Bhaktapur's
                best-known annual festivals. Its
                celebrations bring communities
                into the streets through ritual,
                music and the movement of ceremonial
                chariots.
              </p>


              <p className="mt-6 max-w-lg font-manrope text-sm leading-8 text-[#596057] sm:text-base sm:leading-9">
                It is a powerful expression of the
                city's living traditions and the
                cultural bonds that connect its people.
              </p>

            </div>


            <ParallaxImage
              src="/images/bhaktapur/bhaktapur-bisket-jatra.jpg"
              alt="People celebrating the Bisket Jatra festival in Bhaktapur"
              className="
                min-h-[360px]
                md:col-span-7
                sm:min-h-[450px]
                lg:min-h-[540px]
              "
              strength="featured"
              overlay
            >

              <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

                <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                  A CELEBRATION OF COMMUNITY
                </p>

                <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                  बिस्केट जात्रा
                </h3>

              </div>

            </ParallaxImage>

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
