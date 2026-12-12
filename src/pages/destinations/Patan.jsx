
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
   PATAN DESTINATION PAGE
========================================= */

export default function Patan({ onScrollTo }) {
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
              src="/images/patan/patan-hero.webp"
              alt="Historic Patan Durbar Square in Lalitpur"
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
                PATAN / THE CITY OF FINE ARTS
              </p>


              <h1
                data-hero-reveal
                className="
                  font-deva text-6xl leading-[1.35]
                  text-[#FFF8EA]
                  sm:text-7xl md:text-8xl lg:text-[104px]
                "
              >
                पाटन
              </h1>


              <p
                data-hero-reveal
                className="
                  mt-7 max-w-xl font-manrope
                  text-sm leading-8 text-white/90
                  sm:text-base sm:leading-9
                "
              >
                Where ancient courtyards hold stories
                of art and devotion, and generations of
                artisans continue to shape the cultural
                heart of Lalitpur.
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
                <span>LALITPUR, NEPAL</span>

                <span className="h-1 w-1 rounded-full bg-[#E8BF76]" />

                <span>THE CITY OF FINE ARTS</span>
              </div>


              {/* Discover Patan */}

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

                DISCOVER PATAN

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
                DISCOVER PATAN
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                कलाको नगरी
                <span className="block text-[#A98248]">
                  ललितपुर।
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
              Patan, also known as Lalitpur, is
              celebrated for its remarkable
              architecture, traditional courtyards
              and artistic heritage. Its historic
              centre preserves the craftsmanship
              and cultural traditions of the
              Newar community.
            </p>

          </div>


          {/* Featured Durbar Square photograph */}

          <ParallaxImage
            src="/images/patan/patan-overview.jpg"
            alt="Historic Patan Durbar Square and its surrounding architecture"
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
                THE HISTORIC HEART OF LALITPUR
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                पाटन दरबार क्षेत्र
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
              The historic square brings together
              royal architecture, temples and
              traditional courtyards. Its spaces
              reflect the artistic achievements
              that have shaped Patan through
              generations.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              From the detailed stonework of
              Krishna Mandir to the craftsmanship
              found in its traditional workshops,
              the city's heritage remains part of
              everyday life.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          ARCHITECTURE & ROYAL COURTYARDS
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
                ARCHITECTURE & ROYAL COURTYARDS
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                ढुङ्गामा कुँदिएको
                <span className="block text-[#E8BF76]">
                  इतिहास।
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
              Patan's historic architecture
              reveals a remarkable tradition
              of stone carving, royal patronage
              and intricate Newari design.
            </p>

          </div>


          {/* Krishna Mandir portrait and information */}

          <div
            className="
              grid grid-cols-1 gap-10
              md:grid-cols-12 md:items-center
              md:gap-12
            "
          >

            {/* Vertical Krishna Mandir image */}

            <div className="mx-auto w-full max-w-[470px] md:col-span-5 md:mx-0">

              <ParallaxImage
                src="/images/patan/patan-krishna-mandir.jpg"
                alt="Krishna Mandir stone temple in Patan"
                portrait
                imagePosition="center"
                className="
                  aspect-[3/4]
                  w-full
                "
              />

              <p className="mt-4 font-manrope text-[9px] text-center tracking-[0.18em] text-[#D0D8D0]/60">
                KRISHNA MANDIR / PATAN DURBAR SQUARE
              </p>

            </div>


            {/* Information */}

            <div
              data-reveal
              className="
                flex flex-col justify-center
                md:col-span-6 md:col-start-7
                lg:pl-5
              "
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                THE STONE TEMPLE
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#FFF8EA] sm:text-4xl lg:text-5xl">
                कृष्ण मन्दिर
              </h3>

              <p className="mt-7 font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9">
                Standing within Patan Durbar
                Square, Krishna Mandir is
                distinguished by its stone
                architecture and carefully
                detailed craftsmanship.
              </p>

              <p className="mt-6 font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9">
                Its layered structure and
                sculptural details reflect the
                artistic traditions that make
                Patan one of Nepal's most
                important historic cities.
              </p>

              <p className="mt-8 font-manrope text-[9px] tracking-[0.2em] text-[#E8BF76]">
                A LANDMARK OF STONE ARCHITECTURE
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          BUDDHIST HERITAGE
      ========================================= */}

      <section
        id="buddhist-heritage"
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
                BUDDHIST HERITAGE
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                शान्ति र
                <span className="block text-[#A98248]">
                  आध्यात्मिक परम्परा।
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
              Beyond its royal courtyards,
              Patan is home to remarkable
              Buddhist monuments and traditional
              courtyards that preserve centuries
              of religious and artistic heritage.
            </p>

          </div>


          {/* Golden Temple and Mahabouddha */}

          <div
            className="
              grid grid-cols-1 gap-6
              md:grid-cols-12 md:items-start
              lg:gap-8
            "
          >

            {/* Golden Temple */}

            <div className="md:col-span-7">

              <ParallaxImage
                src="/images/patan/patan-golden-temple.jpg"
                alt="Hiranya Varna Mahavihar, the Golden Temple in Patan"
                className="
                  min-h-[360px]
                  sm:min-h-[450px]
                  lg:min-h-[520px]
                "
                strength="featured"
                overlay
              >

                <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

                  <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                    HIRANYA VARNA MAHAVIHAR
                  </p>

                  <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                    स्वर्ण मन्दिर
                  </h3>

                </div>

              </ParallaxImage>


              <div data-reveal className="mt-7">

                <p className="font-manrope text-[9px]  tracking-[0.2em] text-[#A45E42]">
                  THE GOLDEN TEMPLE
                </p>

                <p className="mt-4 max-w-xl font-manrope  text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                  Hiranya Varna Mahavihar,
                  commonly known as the Golden
                  Temple, is an important Buddhist
                  monastery in Patan. Its courtyard
                  and detailed ornamentation reflect
                  a rich tradition of Buddhist
                  art and architecture.
                </p>

              </div>

            </div>


            {/* Mahabouddha portrait */}

            <div className="mx-auto w-full max-w-[440px] md:col-span-4 md:col-start-9 md:mx-0">

              <ParallaxImage
                src="/images/patan/patan-mahabouddha.png"
                alt="Mahabouddha Temple in Patan"
                portrait
                imagePosition="center"
                className="
                  aspect-[2/3]
                  w-full
                "
              />


              <div data-reveal className="mt-6">

                <p className="font-manrope text-[9px] tracking-[0.2em] text-[#A45E42]">
                  THE TEMPLE OF A THOUSAND BUDDHAS
                </p>

                <h3 className="mt-4 font-deva text-2xl leading-[1.5] text-[#17231E] sm:text-3xl">
                  महाबौद्ध मन्दिर
                </h3>

                <p className="mt-4 font-manrope text-sm leading-8 text-[#65645C]">
                  Known for its terracotta
                  architecture and repeated
                  Buddha imagery, Mahabouddha
                  is a distinctive expression
                  of Patan's Buddhist heritage.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          CRAFTSMANSHIP
      ========================================= */}

      <section
        id="craftsmanship"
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
                THE CITY OF ARTISANS
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                हातमा बसेको
                <span className="block text-[#E8BF76]">
                  कला।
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
              Patan's identity is closely
              connected to its artisans.
              Generations of metalworkers,
              woodcarvers and traditional
              craftspeople have helped preserve
              the city's artistic character.
            </p>

          </div>


          {/* Metalwork portrait and woodcarving */}

          <div
            className="
              grid grid-cols-1 gap-10
              md:grid-cols-12 md:items-start
              md:gap-12
            "
          >

            {/* Vertical metalwork photograph */}

            <div className="mx-auto w-full max-w-[460px] md:col-span-5 md:mx-0">

              <ParallaxImage
                src="/images/patan/patan-metalwork.jpg"
                alt="Traditional metalwork and sculpture from Patan"
                portrait
                imagePosition="center"
                className="
                  aspect-[3/4]
                  w-full
                "
              />

              <p className="mt-4 font-manrope text-[9px] text-center tracking-[0.18em] text-[#D0D8D0]/60">
                TRADITIONAL METALWORK
              </p>

            </div>


            {/* Text and woodcarving image */}

            <div className="md:col-span-7 md:pt-4">

              <div data-reveal>

                <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                  CRAFTED THROUGH GENERATIONS
                </p>

                <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#FFF8EA] sm:text-4xl lg:text-5xl">
                  धातु र काठमा
                  <span className="block text-[#E8BF76]">
                    अमर शिल्प।
                  </span>
                </h3>

                <p className="mt-7 font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9">
                  The traditional workshops of
                  Patan are known for metal
                  sculptures, religious objects
                  and decorative work. These
                  crafts carry techniques and
                  artistic knowledge passed
                  through generations.
                </p>

                <p className="mt-6 font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9">
                  Woodcarving adds another layer
                  to the city's identity, appearing
                  in doors, windows and the
                  architectural details of its
                  historic courtyards.
                </p>

              </div>


              <div className="mt-9">

                <ParallaxImage
                  src="/images/patan/patan-woodcarving.jpg"
                  alt="Traditional carved wooden details in Patan"
                  className="
                    min-h-[250px]
                    sm:min-h-[320px]
                    lg:min-h-[400px]
                  "
                  strength="featured"
                />

                <p className="mt-4 font-manrope text-[9px] text-center tracking-[0.18em] text-[#D0D8D0]/60">
                  THE DETAIL OF NEWARI WOODCARVING
                </p>

              </div>

            </div>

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
                PEOPLE & CULTURE
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                परम्पराले जोडिएको
                <span className="block text-[#A98248]">
                  समुदाय।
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
              Patan's cultural life continues
              through its festivals, community
              traditions and shared celebrations.
              These experiences connect its
              historic spaces with the people
              who call the city home.
            </p>

          </div>


          {/* Rato Machhindranath Jatra */}

          <ParallaxImage
            src="/images/patan/patan-jatra.jpg"
            alt="Rato Machhindranath Jatra celebration in Patan"
            className="
              min-h-[380px]
              sm:min-h-[480px]
              lg:min-h-[600px]
            "
            strength="featured"
            overlay
          >

            <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10 lg:bottom-14 lg:left-14">

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                A CELEBRATION OF LIVING HERITAGE
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                रातो मच्छिन्द्रनाथ जात्रा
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
              Rato Machhindranath Jatra is
              one of the major traditional
              festivals associated with the
              Kathmandu Valley. Its grand
              chariot procession brings
              communities together through
              shared rituals and celebrations.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              For Patan, traditions like these
              are an important expression of
              cultural continuity, keeping
              community identity and heritage
              alive across generations.
            </p>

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


