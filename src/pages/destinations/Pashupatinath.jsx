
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
   PASHUPATINATH DESTINATION PAGE
========================================= */

export default function Pashupatinath({ onScrollTo }) {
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
              src="/images/pashupatinath/pashupatinath-hero.jpg"
              alt="Golden pagoda roof of Pashupatinath Temple"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="
                h-full w-full
                object-cover object-center
              "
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
                PASHUPATINATH / THE SACRED ABODE
              </p>


              <h1
                data-hero-reveal
                className="
                  font-deva text-6xl leading-[1.35]
                  text-[#FFF8EA]
                  sm:text-7xl md:text-8xl lg:text-[104px]
                "
              >
                पशुपतिनाथ
              </h1>


              <p
                data-hero-reveal
                className="
                  mt-7 max-w-xl font-manrope
                  text-sm leading-8 text-white/90
                  sm:text-base sm:leading-9
                "
              >
                Along the sacred Bagmati River, a place
                of devotion, ancient architecture and
                living traditions carries a spiritual
                legacy through generations.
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

                <span>THE SACRED BAGMATI</span>
              </div>


              {/* Discover Pashupatinath */}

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

                DISCOVER PASHUPATINATH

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
                DISCOVER PASHUPATINATH
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                आस्थाको पवित्र
                <span className="block text-[#A98248]">
                  केन्द्र।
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
              Situated beside the Bagmati River,
              Pashupatinath is one of Nepal's most
              significant Hindu pilgrimage destinations.
              Its temple complex brings together
              sacred architecture, rituals and
              centuries of spiritual tradition.
            </p>

          </div>


          {/* Featured temple photograph */}

          <ParallaxImage
            src="/images/pashupatinath/pashupatinath-overview.jpg"
            alt="Pashupatinath Temple illuminated at night"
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
                THE SPIRITUAL HEART OF KATHMANDU
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                पशुपतिनाथ मन्दिर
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
              The temple complex is a place of daily
              worship and pilgrimage. Its courtyards,
              shrines and riverfront spaces form an
              important part of the spiritual
              landscape of Kathmandu.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              The atmosphere changes throughout the
              day, from quiet moments of prayer to
              the evening rituals beside the river,
              where light and devotion come together.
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
                काठ र सुनमा
                <span className="block text-[#E8BF76]">
                  कुँदिएको आस्था।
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
              Traditional pagoda forms, detailed
              woodwork and golden roof elements
              give the temple complex its distinctive
              architectural character.
            </p>

          </div>


          {/* Portrait architectural images */}

          <div
            className="
              grid grid-cols-1 gap-6
              md:grid-cols-12 md:items-center
              lg:gap-8
            "
          >

            {/* Main temple portrait */}

            <ParallaxImage
              src="/images/pashupatinath/pashupatinath-temple-portrait.jpg"
              alt="Full vertical view of Pashupatinath Temple"
              portrait
              imagePosition="center"
              className="
                mx-auto aspect-[2/3]
                w-full max-w-[440px]
                md:col-span-4 md:mx-0
              "
            />


            {/* Architectural information */}

            <div
              data-reveal
              className="
                flex flex-col justify-center
                md:col-span-4 md:px-3
                lg:px-5
              "
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                THE MAIN TEMPLE
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#FFF8EA] sm:text-4xl">
                प्यागोडा शैलीको
                <span className="block text-[#E8BF76]">
                  अनुपम वास्तुकला।
                </span>
              </h3>

              <p className="mt-7 font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9">
                The main temple is recognised for
                its traditional pagoda form, richly
                detailed wooden elements and
                distinctive golden roof. Its
                architecture reflects a long history
                of devotion and skilled craftsmanship.
              </p>

              <p className="mt-6 font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9">
                The surrounding complex contains
                smaller shrines and sacred spaces
                that form an essential part of the
                wider temple landscape.
              </p>

            </div>


            {/* Dusk portrait */}

            <ParallaxImage
              src="/images/pashupatinath/pashupatinath-dusk.png"
              alt="Pashupatinath Temple and its surroundings at dusk"
              portrait
              imagePosition="center"
              className="
                mx-auto aspect-[2/3]
                w-full max-w-[440px]
                md:col-span-4 md:mx-0
              "
            />

          </div>


          <div
            data-reveal
            className="mt-12 lg:mt-16"
          >

            <p className="font-manrope text-[9px] tracking-[0.2em] text-[#E8BF76]">
              A LIVING LEGACY OF NEPALI CRAFTSMANSHIP
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          BAGMATI RIVER & GHATS
      ========================================= */}

      <section
        id="bagmati"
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
                THE SACRED BAGMATI
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                नदीको किनारमा
                <span className="block text-[#A98248]">
                  जीवन र आस्था।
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
              The Bagmati River flows alongside
              Pashupatinath, shaping the spiritual
              and cultural life of the surrounding
              temple complex.
            </p>

          </div>


          {/* Riverfront photograph */}

          <ParallaxImage
            src="/images/pashupatinath/pashupatinath-river.jpg"
            alt="The Bagmati River and ghats beside Pashupatinath"
            className="
              min-h-[360px]
              sm:min-h-[450px]
              lg:min-h-[560px]
            "
            strength="featured"
            overlay
          >

            <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                BESIDE THE SACRED RIVER
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                बागमती नदी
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
              The ghats along the Bagmati are
              important spaces for religious
              observances and traditional rituals.
              They connect the temple complex
              with the river that flows beside it.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              From the terraces overlooking the
              river, visitors can observe the
              architecture, daily activities and
              ceremonies that make this landscape
              so significant.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          EVENING AARTI
      ========================================= */}

      <section
        id="aarti"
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
                THE EVENING RITUAL
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                साँझको आरती
                <span className="block text-[#E8BF76]">
                  दीप र प्रार्थना।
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
              As daylight fades, the riverfront
              becomes a place of prayer and
              reflection. The evening aarti brings
              together music, sacred rituals and
              the glow of lamps beside the Bagmati.
            </p>

          </div>


          {/* Evening Aarti photograph */}

          <ParallaxImage
            src="/images/pashupatinath/pashupatinath-aarti.png"
            alt="Evening aarti ceremony at Pashupatinath"
            className="
              min-h-[360px]
              sm:min-h-[460px]
              lg:min-h-[600px]
            "
            strength="featured"
            imagePosition="center"
            overlay
          >

            <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10 lg:bottom-14 lg:left-14">

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                LIGHT, MUSIC & DEVOTION
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                साँझको पवित्र क्षण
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
              The ceremony is an expression of
              devotion through traditional chants,
              offerings and the movement of
              illuminated lamps.
            </p>


            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#D0D8D0]
                sm:text-base sm:leading-9
              "
            >
              The riverfront offers a space to
              observe this public ritual respectfully
              and experience an important part
              of Kathmandu's spiritual life.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          LIVING TRADITIONS
      ========================================= */}

      <section
        id="traditions"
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
                LIVING TRADITIONS
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                पुस्तौंदेखिको
                <span className="block text-[#A98248]">
                  आस्था र उत्सव।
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
              The traditions around Pashupatinath
              connect generations of devotees
              through annual celebrations, pilgrimage
              and shared spiritual practices.
            </p>

          </div>


          {/* Festivals and portrait procession */}

          <div
            className="
              grid grid-cols-1 gap-10
              md:grid-cols-12 md:gap-12
            "
          >

            {/* Maha Shivaratri */}

            <div className="md:col-span-7">

              <ParallaxImage
                src="/images/pashupatinath/pashupatinath-shivaratri.jpg"
                alt="Maha Shivaratri celebrations at Pashupatinath"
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
                    THE NIGHT OF SHIVA
                  </p>

                  <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                    महाशिवरात्रि
                  </h3>

                </div>

              </ParallaxImage>


              <div data-reveal className="mt-7">

                <p className="font-manrope text-[9px] tracking-[0.2em] text-[#A98248]">
                  A FESTIVAL OF DEVOTION
                </p>

                <h3 className="mt-4 font-deva text-3xl leading-[1.4] text-[#17231E] sm:text-4xl">
                  A gathering of faith.
                </h3>

                <p className="mt-5 max-w-xl font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                  Maha Shivaratri is one of the
                  most significant annual occasions
                  associated with Pashupatinath.
                  Devotees gather at the temple
                  complex for prayer and worship
                  in honour of Lord Shiva.
                </p>

              </div>

            </div>


            {/* Portrait Jatra image */}

            <div className="mx-auto w-full max-w-[450px] md:col-span-5 md:mx-0">

              <ParallaxImage
                src="/images/pashupatinath/pashupatinath-jatra.jpg"
                alt="Traditional festival procession associated with Pashupatinath"
                portrait
                imagePosition="center"
                className="
                  aspect-[2/3]
                  w-full
                "
              />


              <div data-reveal className="mt-6">

                <p className="font-manrope text-[9px] tracking-[0.2em] text-[#A98248]">
                  FESTIVAL & PROCESSION
                </p>

                <h3 className="mt-4 font-deva text-2xl leading-[1.5] text-[#17231E] sm:text-3xl">
                  परम्पराको यात्रा
                </h3>

                <p className="mt-4 font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                  Traditional processions and
                  celebrations form an important
                  part of the wider cultural life
                  surrounding Nepal's sacred
                  heritage sites.
                </p>

              </div>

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

