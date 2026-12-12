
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
            from-[#352D25]/80
            via-[#352D25]/10
            to-transparent
          "
        />
      )}

      {children}
    </div>
  );
}


/* =========================================
   JANAKI MANDIR DESTINATION PAGE
========================================= */

export default function JanakiMandir({ onScrollTo }) {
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
          overflow-hidden bg-[#4A3930]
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
              src="/images/janaki/janaki-hero.png"
              alt="Janaki Mandir in Janakpur, Nepal"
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
            from-[#35291F]/65
            via-[#35291F]/20
            to-transparent
          "
        />

        <div
          className="
            absolute inset-0 z-10
            bg-gradient-to-t
            from-[#35291F]/80
            via-transparent
            to-[#35291F]/25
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
                JANAKPUR / THE SACRED CITY OF SITA
              </p>


              <h1
                data-hero-reveal
                className="
                  font-deva text-6xl leading-[1.35]
                  text-[#FFF8EA]
                  sm:text-7xl md:text-8xl lg:text-[104px]
                "
              >
                जनकपुर
              </h1>


              <p
                data-hero-reveal
                className="
                  mt-7 max-w-xl font-manrope
                  text-sm leading-8 text-white/90
                  sm:text-base sm:leading-9
                "
              >
                A sacred city woven with stories of
                Goddess Sita, ancient traditions and
                the cultural beauty of Mithila,
                where devotion lives in every corner.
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
                <span>DHANUSHA, NEPAL</span>

                <span className="h-1 w-1 rounded-full bg-[#E8BF76]" />

                <span>THE LAND OF SITA</span>
              </div>


              {/* Discover Janakpur */}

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

                DISCOVER JANAKPUR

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
                DISCOVER JANAKPUR
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                मिथिलाको पवित्र
                <span className="block text-[#A98248]">
                  भूमि।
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
              Janakpur is closely connected with
              the story of Goddess Sita and the
              cultural traditions of Mithila.
              The city brings together sacred
              landmarks, colourful architecture
              and a living artistic heritage.
            </p>

          </div>


          {/* Featured temple photograph */}

          <ParallaxImage
            src="/images/janaki/janaki-overview.png"
            alt="Front view of Janaki Mandir in Janakpur"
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
                THE HEART OF JANAKPUR
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                जानकी मन्दिर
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
              Known as an important centre of
              pilgrimage, Janakpur is home to
              sacred sites associated with the
              Ramayana and the story of Sita.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              Beyond its religious significance,
              the city carries the artistic identity
              of Mithila through its paintings,
              celebrations and traditional way
              of life.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          TEMPLE ARCHITECTURE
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
                THE TEMPLE ARCHITECTURE
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                सेतो महलमा
                <span className="block text-[#E8BF76]">
                  आस्थाको सौन्दर्य।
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
              Janaki Mandir is admired for its
              distinctive exterior, ornate arches,
              domes and decorative details.
              Its architecture creates a striking
              landmark within the heart of Janakpur.
            </p>

          </div>


          {/* Main architecture image */}

          <ParallaxImage
            src="/images/janaki/janaki-architecture.jpg"
            alt="Ornate facade and architectural details of Janaki Mandir"
            className="
              min-h-[360px]
              sm:min-h-[470px]
              lg:min-h-[580px]
            "
            strength="featured"
            overlay
          >

            <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                THE NAU LAKHA MANDIR
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                जानकी मन्दिरको वास्तुकला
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
              The temple's exterior is recognised
              for its rich decorative treatment,
              with arches, domes and ornamental
              elements that give the structure
              its distinctive appearance.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#D0D8D0]
                sm:text-base sm:leading-9
              "
            >
              Its visual character combines
              multiple architectural influences
              and creates one of the most
              recognisable sacred landmarks
              in the Mithila region.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          RAM & SITA
      ========================================= */}

      <section
        id="ram-sita"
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
                THE STORY OF RAM & SITA
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                विवाहको पवित्र
                <span className="block text-[#A98248]">
                  कथा।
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
              Janakpur is closely associated with
              the story of the marriage of Rama
              and Sita. Its sacred landmarks
              preserve this connection through
              places of worship and celebration.
            </p>

          </div>


          {/* Vivah Mandap */}

          <div
            className="
              grid grid-cols-1 gap-8
              md:grid-cols-12 md:items-center
              md:gap-12
            "
          >

            <div className="md:col-span-7">

              <ParallaxImage
                src="/images/janaki/janaki-vivah-mandap.jpg"
                alt="Vivah Mandap in Janakpur associated with the marriage of Rama and Sita"
                className="
                  min-h-[360px]
                  sm:min-h-[450px]
                  lg:min-h-[540px]
                "
                strength="featured"
                overlay
              >

                <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

                  <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                    THE SACRED WEDDING SITE
                  </p>

                  <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                    विवाह मण्डप
                  </h3>

                </div>

              </ParallaxImage>


              <div data-reveal className="mt-7">

                <p className="font-manrope text-[9px] tracking-[0.2em] text-[#A45E42]">
                  VIVAH MANDAP
                </p>

                <p className="mt-4 max-w-xl font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                  The Vivah Mandap is associated
                  with the traditional account of
                  the marriage of Rama and Sita.
                  It holds a special place in the
                  religious and cultural identity
                  of Janakpur.
                </p>

              </div>

            </div>


            {/* Ram Mandir */}

            <div className="md:col-span-5">

              <ParallaxImage
                src="/images/janaki/janaki-ram-mandir.jpg"
                alt="Ram Mandir in Janakpur"
                className="
                  min-h-[320px]
                  sm:min-h-[390px]
                  lg:min-h-[450px]
                "
                strength="subtle"
                overlay
              >

                <div className="absolute bottom-7 left-7 z-20">

                  <p className="font-manrope text-[9px] tracking-[0.22em] text-[#E8BF76]">
                    ANOTHER SACRED LANDMARK
                  </p>

                  <h3 className="mt-3 font-deva text-2xl text-white sm:text-3xl">
                    राम मन्दिर
                  </h3>

                </div>

              </ParallaxImage>


              <div data-reveal className="mt-6">

                <p className="font-manrope text-sm leading-8 text-[#65645C]">
                  Ram Mandir is another important
                  religious landmark in Janakpur,
                  adding to the city's sacred
                  landscape and its connection
                  with the Ramayana tradition.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          SACRED LANDSCAPE
      ========================================= */}

      <section
        id="sacred-landscape"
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
                SACRED LANDSCAPE
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                जल र आस्थाको
                <span className="block text-[#E8BF76]">
                  संगम।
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
              Janakpur's sacred landscape extends
              beyond its temples. Its ponds and
              surrounding landmarks are closely
              connected with the city's religious
              traditions and everyday life.
            </p>

          </div>


          {/* Ganga Sagar */}

          <ParallaxImage
            src="/images/janaki/janaki-ganga-sagar.jpg"
            alt="Ganga Sagar pond in Janakpur"
            className="
              min-h-[360px]
              sm:min-h-[460px]
              lg:min-h-[560px]
            "
            strength="featured"
            overlay
          >

            <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                THE SACRED POND
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                गंगासागर
              </h3>

            </div>

          </ParallaxImage>


          <div className="mt-10 grid gap-7 md:grid-cols-2 md:gap-16 lg:mt-14">

            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#D0D8D0]
                sm:text-base sm:leading-9
              "
            >
              Ganga Sagar is among Janakpur's
              well-known sacred ponds. Its
              surroundings form part of the
              city's broader religious landscape
              and cultural identity.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#D0D8D0]
                sm:text-base sm:leading-9
              "
            >
              The pond and nearby sacred sites
              provide a setting for traditional
              observances and moments of
              reflection throughout the year.
            </p>

          </div>


          {/* Evening temple */}

          <div className="mt-20 lg:mt-32">

            <ParallaxImage
              src="/images/janaki/janaki-night.png"
              alt="Janaki Mandir illuminated at night"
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
                  THE TEMPLE AFTER SUNSET
                </p>

                <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                  उज्यालोमा जानकी मन्दिर
                </h3>

              </div>

            </ParallaxImage>

          </div>

        </div>

      </section>


      {/* =========================================
          MITHILA CULTURE
      ========================================= */}

      <section
        id="mithila-culture"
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
                THE ART OF MITHILA
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                रङ्गमा कोरिएको
                <span className="block text-[#A98248]">
                  संस्कृति।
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
              The cultural identity of Janakpur
              is closely connected with Mithila
              art. Its traditional paintings
              express stories, beliefs, nature
              and everyday life through
              distinctive colours and patterns.
            </p>

          </div>


          {/* Portrait Mithila artwork */}

          <div
            className="
              grid grid-cols-1 gap-10
              md:grid-cols-12 md:items-center
              md:gap-14
            "
          >

            {/* Original portrait artwork */}

            <div
              className="
                mx-auto w-full max-w-[430px]
                md:col-span-5 md:mx-0
              "
            >

              <ParallaxImage
                src="/images/janaki/janaki-mithila-art.webp"
                alt="Traditional Mithila wall painting"
                portrait
                imagePosition="center"
                className="
                  aspect-[3/5]
                  w-full
                "
              />

              <p className="mt-4 font-manrope text-[9px] tracking-[0.18em] text-[#8B806F]">
                TRADITIONAL MITHILA ART
              </p>

            </div>


            {/* Culture information */}

            <div
              data-reveal
              className="
                flex flex-col justify-center
                md:col-span-6 md:col-start-7
                lg:pl-5
              "
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#A98248]">
                A LIVING ARTISTIC TRADITION
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#17231E] sm:text-4xl lg:text-5xl">
                चित्रमा बोल्ने
                <span className="block text-[#A98248]">
                  कथाहरू।
                </span>
              </h3>

              <p className="mt-7 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                Mithila painting is a traditional
                art form known for its expressive
                colours, patterned details and
                storytelling. It draws inspiration
                from religious narratives,
                mythology, nature and daily life.
              </p>

              <p className="mt-6 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                In the Janakpur region, this
                artistic heritage remains an
                important expression of local
                identity, connecting generations
                through creativity and tradition.
              </p>


              <p className="mt-8 font-manrope text-[9px] tracking-[0.2em] text-[#A98248]">
                THE COLOURS OF MITHILA
              </p>

            </div>

          </div>


       



{/* Vivah Panchami */}

<div
  className="
    mt-20 grid grid-cols-1
    items-center gap-10
    md:mt-28 md:grid-cols-12
    md:gap-12 lg:gap-16
  "
>

  {/* Festival information */}

  <div
    data-reveal
    className="md:col-span-5"
  >

    <p className="
      font-manrope text-[9px]
      tracking-[0.25em] text-[#A45E42]
    ">
      THE CELEBRATION OF RAM & SITA
    </p>

    <h3 className="
      mt-6 font-deva text-3xl
      leading-[1.5] text-[#17231E]
      sm:text-4xl lg:text-5xl
    ">
      विवाह पञ्चमी
    </h3>

    <p className="
      mt-7 font-manrope text-sm
      leading-8 text-[#65645C]
      sm:text-base sm:leading-9
    ">
      Vivah Panchami commemorates the
      sacred marriage of Lord Rama and
      Goddess Sita, whose story is deeply
      connected with the history and
      identity of Janakpur.
    </p>

    <p className="
      mt-5 font-manrope text-sm
      leading-8 text-[#65645C]
      sm:text-base sm:leading-9
    ">
      Every year, the city comes alive
      with traditional wedding reenactments,
      colourful processions, devotional
      music and cultural performances.
      The celebrations bring together
      devotees and visitors from Nepal
      and neighbouring India.
    </p>

    <p className="
      mt-7 font-manrope text-[9px]
      font-medium tracking-[0.2em]
      text-[#A45E42]
    ">
      A LIVING TRADITION OF MITHILA
    </p>

  </div>


  {/* Festival photograph */}

  <div
    className="
      mx-auto w-full max-w-[620px]
      md:col-span-6 md:col-start-7
    "
  >

    <ParallaxImage
      src="/images/janaki/janaki-vivah-panchami.png"
      alt="Vivah Panchami celebrations in Janakpur"
      portrait
      imagePosition="center"
      className="
        aspect-[816/823]
        w-full
      "
    />

    <p className="
      mt-4 font-manrope text-[9px]
      tracking-[0.18em] text-[#8B806F]
      text-center
    ">
      VIVAH PANCHAMI · JANAKPUR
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


