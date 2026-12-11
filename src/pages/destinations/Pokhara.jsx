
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
}) {
  return (
    <div
      data-reveal
      data-parallax-card
      className={`group relative isolate overflow-hidden rounded-[18px] ${className}`}
    >
      <div
        data-parallax={strength}
        className="
          absolute inset-x-0
          -top-[8%] z-0
          h-[116%] w-full
          will-change-transform
        "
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
   POKHARA DESTINATION PAGE
========================================= */

export default function Pokhara({ onScrollTo }) {
  const pageRef = useRef(null);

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


  /* Smooth scroll using the global Lenis instance */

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
              src="/images/pokhara/pokhara-hero.jpg"
              alt="Phewa Lake and the Himalayan mountains in Pokhara"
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
                POKHARA / THE CITY OF LAKES
              </p>

              <h1
                data-hero-reveal
                className="
                  font-deva text-6xl leading-[1.35]
                  text-[#FFF8EA]
                  sm:text-7xl md:text-8xl lg:text-[104px]
                "
              >
                पोखरा
              </h1>

              <p
                data-hero-reveal
                className="
                  mt-7 max-w-xl font-manrope
                  text-sm leading-8 text-white/90
                  sm:text-base sm:leading-9
                "
              >
                Where tranquil waters meet the towering
                Himalayas, and every sunrise feels like
                a new beginning.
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
                <span>GANDAKI PROVINCE</span>

                <span className="h-1 w-1 rounded-full bg-[#E8BF76]" />

                <span>THE CITY OF LAKES</span>
              </div>


              {/* Discover Pokhara */}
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

                DISCOVER POKHARA
              </a>

            </div>
          </div>
        </div>

      </section>


      {/* =========================================
          OVERVIEW — DISCOVER STYLE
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
                DISCOVER POKHARA
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                पहाड र पानीको
                <span className="block text-[#A98248]">
                  सुन्दर संगम।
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
              From peaceful lakeside mornings to
              panoramic Himalayan views, Pokhara
              brings together the calm of nature
              and the spirit of adventure.
            </p>

          </div>


          {/* Featured Phewa Lake photograph */}
          <ParallaxImage
            src="/images/pokhara/pokhara-overview.jpg"
            alt="Aerial view of Phewa Lake and Pokhara Valley"
            className="min-h-[380px] sm:min-h-[500px] lg:min-h-[590px]"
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
                THE HEART OF POKHARA
              </p>

              <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl lg:text-5xl">
                फेवाताल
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
              Set against the foothills of the Annapurna
              range, Pokhara is known for its beautiful
              lakes, green hills and mountain scenery.
            </p>

            <p
              data-reveal
              className="
                max-w-xl font-manrope
                text-sm leading-8 text-[#65645C]
                sm:text-base sm:leading-9
              "
            >
              The city offers a different rhythm of life:
              quiet mornings beside the water, distant
              mountain views and lively lakeside streets.
            </p>

          </div>

        </div>
      </section>


      {/* =========================================
          LAKES & LANDSCAPES
      ========================================= */}

      <section
        id="landscapes"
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
                LAKES & LANDSCAPES
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#FFF8EA]
                  sm:text-5xl lg:text-6xl
                "
              >
                हिमालको छायाँमा
                <span className="block text-[#E8BF76]">
                  शान्त संसार।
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
              Beyond the city, lakes and mountain
              viewpoints reveal a quieter side of
              the Pokhara Valley.
            </p>

          </div>


          {/* Asymmetric photographs */}
          <div
            className="
              grid grid-cols-1 gap-5
              md:grid-cols-12 md:auto-rows-[220px]
              lg:gap-6
            "
          >

            {/* Sarangkot */}
            <ParallaxImage
              src="/images/pokhara/pokhara-sarangkot.png"
              alt="Sunrise over the Annapurna mountains from Sarangkot"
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
                  ABOVE THE VALLEY
                </p>

                <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                  सराङकोट
                </h3>

              </div>
            </ParallaxImage>


            {/* Begnas Lake */}
            <ParallaxImage
              src="/images/pokhara/pokhara-begnas.jpg"
              alt="Begnas Lake surrounded by green hills"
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
                  A QUIETER ESCAPE
                </p>

                <h3 className="mt-3 font-deva text-2xl text-white sm:text-3xl">
                  बेगनास ताल
                </h3>

              </div>
            </ParallaxImage>

          </div>


          {/* Supporting description */}
          <div className="mt-10 grid gap-7 md:grid-cols-2 md:gap-16 lg:mt-14">

            <p
              data-reveal
              className="max-w-xl font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9"
            >
              At sunrise, Sarangkot offers a remarkable
              perspective of the Himalayan range, with
              changing light across the mountain peaks.
            </p>

            <p
              data-reveal
              className="max-w-xl font-manrope text-sm leading-8 text-[#D0D8D0] sm:text-base sm:leading-9"
            >
              Begnas Lake offers a more peaceful
              lakeside landscape, surrounded by
              green hills and village life.
            </p>

          </div>

        </div>
      </section>


      {/* =========================================
          LANDMARKS & PLACES
      ========================================= */}

      <section
        id="landmarks"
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
                PLACES & LANDMARKS
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                पोखराका
                <span className="block text-[#A98248]">
                  चिनारीहरू।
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
              From peaceful hilltop stupas to
              lakeside temples and hidden waterfalls,
              every place has a story of its own.
            </p>

          </div>


          {/* Asymmetric landmark grid */}
          <div
            className="
              grid grid-cols-1 gap-5
              md:grid-cols-12 md:auto-rows-[220px]
              lg:gap-6
            "
          >

            {/* Tal Barahi */}
            <ParallaxImage
              src="/images/pokhara/pokhara-tal-barahi.jpg"
              alt="Tal Barahi Temple in Phewa Lake"
              className="
                min-h-[380px]
                md:col-span-7 md:row-span-2
                md:min-h-0
              "
              strength="featured"
              overlay
            >
              <div className="absolute bottom-7 left-7 z-20 sm:bottom-10 sm:left-10">

                <p className="font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                  THE TEMPLE ON THE LAKE
                </p>

                <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                  ताल बाराही
                </h3>

              </div>
            </ParallaxImage>


            {/* World Peace Pagoda */}
            <ParallaxImage
              src="/images/pokhara/pokhara-peace-pagoda.jpg"
              alt="World Peace Pagoda overlooking Pokhara"
              className="
                min-h-[300px]
                md:col-span-5 md:row-span-1
                md:min-h-0
              "
              strength="subtle"
              overlay
            >
              <div className="absolute bottom-6 left-6 z-20">

                <p className="font-manrope text-[9px] tracking-[0.22em] text-[#E8BF76]">
                  ABOVE PHEWA LAKE
                </p>

                <h3 className="mt-2 font-deva text-2xl text-white sm:text-3xl">
                  विश्व शान्ति स्तूप
                </h3>

              </div>
            </ParallaxImage>


            {/* Davis Falls */}
            <ParallaxImage
              src="/images/pokhara/pokhara-davis-falls.jpg"
              alt="Davis Falls waterfall in Pokhara"
              className="
                min-h-[300px]
                md:col-span-5 md:row-span-1
                md:min-h-0
              "
              strength="subtle"
              overlay
            >
              <div className="absolute bottom-6 left-6 z-20">

                <p className="font-manrope text-[9px] tracking-[0.22em] text-[#E8BF76]">
                  THE HIDDEN WATERFALL
                </p>

                <h3 className="mt-2 font-deva text-2xl text-white sm:text-3xl">
                  डेभिस फल्स
                </h3>

              </div>
            </ParallaxImage>

          </div>

        </div>
      </section>


      {/* =========================================
          EXPERIENCES
      ========================================= */}

      <section
        id="experiences"
        className="
          bg-[#EDE3D2]
          px-6 py-20
          sm:px-10 sm:py-24
          md:px-16 lg:px-24 lg:py-28
        "
      >
        <div className="mx-auto max-w-[1600px]">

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
                EXPERIENCE POKHARA
              </SectionLabel>

              <h2
                className="
                  font-deva text-4xl font-medium
                  leading-[1.3] text-[#17231E]
                  sm:text-5xl lg:text-6xl
                "
              >
                साहस र
                <span className="block text-[#A98248]">
                  स्वतन्त्रताको अनुभूति।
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
              Whether floating across the lake or
              soaring above the valley, Pokhara
              offers unforgettable ways to experience
              its landscapes.
            </p>

          </div>


          {/* Paragliding and editorial information */}
          <div className="grid gap-12 md:grid-cols-12 md:items-center md:gap-10 lg:gap-16">

            <ParallaxImage
              src="/images/pokhara/pokhara-paragliding.jpg"
              alt="Paragliding over Pokhara Valley and Phewa Lake"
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
                  ABOVE THE VALLEY
                </p>

                <h3 className="mt-3 font-deva text-3xl text-white sm:text-4xl">
                  उड्ने सपना
                </h3>

              </div>
            </ParallaxImage>


            <div
              data-reveal
              className="md:col-span-5 md:pl-2 lg:pl-8"
            >

              <p className="font-manrope text-[9px] tracking-[0.25em] text-[#A98248]">
                PARAGLIDING & LAKESIDE LIFE
              </p>

              <h3 className="mt-5 font-deva text-3xl leading-[1.5] text-[#17231E] sm:text-4xl lg:text-5xl">
                आकाशदेखि
                <span className="block text-[#A98248]">
                  पानीसम्म।
                </span>
              </h3>

              <p className="mt-7 max-w-lg font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                Pokhara is known for paragliding above
                the valley, where the lakes and surrounding
                Himalayan landscapes create a memorable
                setting for adventure.
              </p>

              <p className="mt-6 max-w-lg font-manrope text-sm leading-8 text-[#65645C] sm:text-base sm:leading-9">
                On the water, quieter moments await through
                boating and relaxed lakeside experiences
                around Phewa Lake.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          BACK TO DISCOVER
      ========================================= */}

      <section className="bg-[#EDE3D2] px-[6%] pb-12 sm:pb-14">

        <div className="mx-auto flex max-w-[1500px] justify-end">

          <Link
            to="/#discover"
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

            BACK TO DISCOVER
          </Link>

        </div>

      </section>

    </main>
  );
}

