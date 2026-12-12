
import { Fragment ,useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";  

gsap.registerPlugin(ScrollTrigger, useGSAP);

const heritagePlaces = [
  {
    number: "02",
    name: "पशुपतिनाथ",
    english: "PASHUPATINATH",
    to : "/places/pashupatinath",
    subtitle: "SACRED BANKS OF THE BAGMATI",
    description:
      "A revered Hindu temple complex along the Bagmati River, reflecting centuries of devotion, architecture and tradition.",
    image: "/images/heritage-pashupatinath.webp",
    imageAlt: "Pashupatinath Temple in Kathmandu, Nepal",
    position: "center",
    overlay:
      "from-[#101E19]/90 via-[#101E19]/20 to-transparent",
  },
  {
    number: "03",
    name: "पाटन दरबार क्षेत्र",
    english: "PATAN DURBAR SQUARE",
    to: "/places/patan",
    subtitle: "THE CITY OF FINE ARTS",
    description:
      "Discover historic royal courtyards, intricately carved temples and the extraordinary craftsmanship of the Newar community.",
    image: "/images/heritage-patan.png",
    imageAlt: "Krishna Mandir and historic architecture in Patan",
    position: "center",
    overlay:
      "from-[#101E19]/95 via-[#101E19]/50 to-[#101E19]/15",
  },
];

const Heritage = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // --------------------------------
      // SCROLL REVEAL
      // --------------------------------

      if (!prefersReducedMotion) {
        const elements = gsap.utils.toArray(
          "[data-heritage-reveal]",
          sectionRef.current
        );

        elements.forEach((element) => {
          gsap.fromTo(
            element,
            {
              y: 30,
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

        // --------------------------------
        // IMAGE PARALLAX
        // --------------------------------

        const images = gsap.utils.toArray(
          "[data-heritage-parallax]",
          sectionRef.current
        );

        images.forEach((image) => {
          const intensity =
            image.dataset.parallax === "featured" ? 5 : 2.5;

          const card = image.closest("[data-parallax-card]");

          if (!card) return;

          gsap.fromTo(
            image,
            {
              yPercent: -intensity,
            },
            {
              yPercent: intensity,
              ease: "none",
              scrollTrigger: {
                trigger: card,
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
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      id="heritage"
      className="relative overflow-hidden bg-[#17231E] text-[#F5EFE3]"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 sm:py-24 md:px-16 lg:px-24 lg:py-28">

        {/* =================================
            SECTION INTRO
        ================================= */}

        <div
          data-heritage-reveal
          className="mb-12 grid gap-6 md:grid-cols-2 md:items-end lg:mb-16"
        >
          <div>
            <p className="mb-5 text-[10px] font-semibold tracking-[0.25em] text-[#E8BF76]">
              ANCIENT HERITAGE
            </p>

            <h2 className="font-deva text-4xl font-medium leading-[1.3] sm:text-5xl lg:text-6xl">
              ढुङ्गा, काठ र
              <span className="block text-[#D6B779]">
                आस्थाका कथा।
              </span>
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-white/70 md:justify-self-end md:pb-2 lg:text-base lg:leading-8">
            Across Nepal's ancient cities, temples and
            sacred spaces, generations of craftsmanship,
            devotion and living traditions continue to
            tell extraordinary stories.
          </p>
        </div>

     



{/* =================================
    01: BHAKTAPUR
    FULL-WIDTH CLICKABLE FEATURE
================================= */}

<Link
  to="/places/bhaktapur"
  aria-label="Read more about Bhaktapur"
  className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8BF76]"
>
  <article
    data-heritage-reveal
    data-parallax-card
    className="
      group relative isolate mb-7
      min-h-[430px] overflow-hidden
      bg-[#263B34]
      sm:min-h-[520px]
      lg:mb-10 lg:min-h-[620px]
      cursor-pointer
    "
  >

    {/* Parallax image */}

    <div
      data-heritage-parallax="featured"
      className="
        absolute inset-x-0
        -top-[8%] z-0
        h-[116%] overflow-hidden
        will-change-transform
      "
    >
      <img
        src="/images/heritage-bhaktapur.jpg"
        alt="Bhaktapur Durbar Square and traditional Newari architecture"
        loading="lazy"
        decoding="async"
        className="
          h-full w-full object-cover object-center
          brightness-[1.06]
          transition-transform duration-1000 ease-out
          group-hover:scale-105
        "
      />
    </div>


    {/* Cinematic overlay */}

    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0 z-10
        bg-gradient-to-t
        from-[#101E19]/85
        via-[#101E19]/15
        to-[#101E19]/5
      "
    />


    {/* Location label */}

    <div className="absolute left-7 top-7 z-20 sm:left-10 sm:top-10">
      <span className="text-[10px] font-medium tracking-[0.22em] text-white drop-shadow-lg">
        01 / BHAKTAPUR
      </span>
    </div>


    {/* Content */}

    <div className="absolute inset-x-0 bottom-0 z-20 p-7 sm:p-10 lg:p-14">

      <p className="mb-5 text-[10px] font-medium tracking-[0.25em] text-[#F2C777] drop-shadow-lg">
        THE LIVING HERITAGE OF NEPAL
      </p>

      <h3 className="font-deva text-4xl font-medium leading-tight text-[#FFF8EA] drop-shadow-lg sm:text-5xl lg:text-6xl">
        भक्तपुर दरबार क्षेत्र
      </h3>

      <p className="mt-5 max-w-xl text-sm leading-7 text-white/90 drop-shadow-lg sm:text-base">
        A historic city of intricate wood carvings,
        traditional courtyards and magnificent
        Newari architecture, where history lives
        in every corner.
      </p>


      <span
  className="
    mt-6 inline-flex items-center gap-3
    font-manrope text-[10px] tracking-[0.2em]
    text-[#E8BF76]
    transition-colors duration-300
    group-hover:text-white
  "
>
  READ MORE

  <span className="transition-transform duration-300 group-hover:translate-x-2">
    →
  </span>
</span>

    </div>

  </article>
</Link>




        {/* =================================
            02 — PASHUPATINATH
            03 — PATAN
            TWO-COLUMN LAYOUT
        ================================= */}

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">

         


{heritagePlaces.map((place) => {
  const card = (
    <article
      data-heritage-reveal
      data-parallax-card
      className="
        group relative isolate
        min-h-[460px] overflow-hidden
        bg-[#263B34]
        sm:min-h-[520px]
        lg:min-h-[560px]
      "
    >

      {/* Parallax image */}

      <div
        data-heritage-parallax="subtle"
        className="
          absolute inset-x-0
          -top-[8%] z-0
          h-[116%] overflow-hidden
          will-change-transform
        "
      >
        <img
          src={place.image}
          alt={place.imageAlt}
          loading="lazy"
          decoding="async"
          style={{
            objectPosition: place.position,
          }}
          className="
            h-full w-full object-cover
            transition-transform duration-1000 ease-out
            group-hover:scale-105
          "
        />
      </div>


      {/* Individual overlay */}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-t ${place.overlay}`}
      />


      {/* Location label */}

      <div className="absolute left-7 top-8 z-20 sm:left-9 sm:top-9">
        <span className="text-[10px] font-medium tracking-[0.22em] text-white/95 drop-shadow-lg">
          {place.number} / {place.english}
        </span>
      </div>


      {/* Content */}

      <div className="absolute inset-x-0 bottom-0 z-20 p-7 sm:p-9 lg:p-10">

        <p className="mb-5 text-[10px] font-medium tracking-[0.23em] text-[#F2C777] drop-shadow-lg">
          {place.subtitle}
        </p>

        <h3 className="font-deva text-4xl font-medium leading-tight text-[#FFF8EA] drop-shadow-lg sm:text-5xl">
          {place.name}
        </h3>

        <p className="mt-5 max-w-md text-sm leading-7 text-white/90 drop-shadow-md">
          {place.description}
        </p>


        {/* Read More */}

        {place.to && (
          <span
            className="
              mt-6 inline-flex items-center gap-3
              font-manrope text-[10px] tracking-[0.2em]
              text-[#E8BF76]
              transition-colors duration-300
              group-hover:text-white
            "
          >
            READ MORE

            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </span>
        )}

      </div>

    </article>
  );

  return (
    <Fragment key={place.english}>
      {place.to ? (
        <Link
          to={place.to}
          aria-label={`Read more about ${place.english}`}
          className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8BF76]"
        >
          {card}
        </Link>
      ) : (
        card
      )}
    </Fragment>
  );
})}




        </div>

      




{/* =================================
    04 — JANAKI MANDIR
    FULL-WIDTH CINEMATIC FEATURE
================================= */}

<Link
  to="/places/janaki-mandir"
  aria-label="Read more about Janaki Mandir"
  className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8BF76]"
>
  <article
    data-heritage-reveal
    data-parallax-card
    className="
      group relative isolate mt-8
      min-h-[520px] overflow-hidden
      bg-[#263B34]
      sm:min-h-[580px]
      lg:aspect-[2.6/1] lg:min-h-0
      cursor-pointer
    "
  >

    {/* Full-width photograph */}

    <div
      data-heritage-parallax="featured"
      className="
        absolute inset-x-0 -top-[6%] z-0
        h-[112%] overflow-hidden
        will-change-transform
      "
    >
      <img
        src="/images/heritage-janaki.webp"
        alt="Janaki Mandir in Janakpur, Nepal, at sunset"
        loading="lazy"
        decoding="async"
        className="
          h-full w-full object-cover object-center
          transition-transform duration-1000 ease-out
          group-hover:scale-105
        "
      />
    </div>


    {/* Cinematic overlays */}

    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0 z-10
        bg-gradient-to-r
        from-[#101E19]/65 via-[#101E19]/20 to-transparent
      "
    />

    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0 z-10
        bg-gradient-to-t
        from-[#101E19]/85 via-[#101E19]/15 to-transparent
      "
    />


    {/* Numbering */}

    <div className="absolute left-7 top-7 z-20 sm:left-10 sm:top-10">
      <span className="text-[10px] font-medium tracking-[0.22em] text-white drop-shadow-lg">
        04 / JANAKI TEMPLE
      </span>
    </div>


    {/* Cultural content */}

    <div className="absolute inset-x-0 bottom-0 z-20 max-w-3xl p-7 sm:p-10 lg:p-14">

      <p className="mb-5 text-[10px] font-medium tracking-[0.25em] text-[#F2C777] drop-shadow-lg">
        THE HEART OF MITHILA
      </p>

      <h3 className="
        font-deva text-5xl font-medium
        leading-tight text-[#FFF8EA]
        drop-shadow-[0_3px_15px_rgba(0,0,0,0.65)]
        sm:text-6xl lg:text-7xl
      ">
        जानकी मन्दिर
      </h3>

      <p className="mt-6 max-w-xl text-sm leading-7 text-white/90 drop-shadow-lg sm:text-base">
        Dedicated to Goddess Sita, Janaki Mandir
        stands as one of Janakpur's most recognisable
        sacred landmarks, celebrating the architecture,
        devotion and living heritage of Mithila.
      </p>


      {/* Read More */}

      <span
        className="
          mt-6 inline-flex items-center gap-3
          font-manrope text-[10px] tracking-[0.2em]
          text-[#E8BF76]
          transition-colors duration-300
          group-hover:text-white
        "
      >
        READ MORE

        <span className="transition-transform duration-300 group-hover:translate-x-2">
          →
        </span>
      </span>

    </div>

  </article>
</Link>







    

      


{/* =================================
    05 — SWAYAMBHUNATH
    CLICKABLE EDITORIAL FEATURE
================================= */}

<Link
  to="/places/swayambhunath"
  aria-label="Read more about Swayambhunath"
  className="group mt-8 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8BF76]"
>
  <article
    data-heritage-reveal
    data-parallax-card
    className="
      group relative grid overflow-hidden
      bg-[#20372D]
      md:min-h-[480px]
      md:grid-cols-[1.05fr_0.95fr]
      cursor-pointer
    "
  >

    {/* Image */}

    <div className="relative min-h-[300px] overflow-hidden md:min-h-[480px]">

      <div
        data-heritage-parallax="subtle"
        className="
          absolute inset-x-0 -top-[8%]
          z-0 h-[116%] overflow-hidden
          will-change-transform
        "
      >
        <img
          src="/images/heritage-swayambhu.jpg"
          alt="Swayambhunath Stupa overlooking Kathmandu Valley"
          loading="lazy"
          decoding="async"
          className="
            h-full w-full object-cover object-center
            transition-transform duration-1000 ease-out
            group-hover:scale-105
          "
        />
      </div>

    </div>


    {/* Information */}

    <div
      className="
        flex flex-col justify-center
        bg-[#20372D]
        px-7 py-12
        sm:px-10 lg:px-14
      "
    >

      <p className="mb-6 text-[10px] font-medium tracking-[0.23em] text-white">
        05 / THE HILLTOP STUPA
      </p>

      <h3 className="
        font-deva text-4xl font-medium
        leading-tight text-[#FFF8EA]
        sm:text-5xl
      ">
        स्वयम्भूनाथ
      </h3>

      <p className="mt-7 max-w-lg text-sm leading-8 text-white/75">
        Overlooking the Kathmandu Valley, this
        sacred Buddhist site is known for its
        white dome, golden spire, prayer flags
        and enduring spiritual significance.
      </p>


      {/* Read More */}

      <span
        className="
          mt-6 inline-flex items-center gap-3
          font-manrope text-[10px] tracking-[0.2em]
          text-[#E8BF76]
          transition-colors duration-300
          group-hover:text-white
        "
      >
        READ MORE

        <span className="transition-transform duration-300 group-hover:translate-x-2">
          →
        </span>
      </span>

    </div>

  </article>
</Link>




      </div>
    </section>
  );
};

export default Heritage;

