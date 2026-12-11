
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const heritagePlaces = [
  {
    number: "02",
    name: "पशुपतिनाथ",
    english: "PASHUPATINATH",
    subtitle: "SACRED BANKS OF THE BAGMATI",
    description:
      "A revered Hindu temple complex along the Bagmati River, reflecting centuries of devotion, architecture and tradition.",
    image: "/images/heritage-pashupatinath.webp",
    imageAlt: "Pashupatinath Temple in Kathmandu, Nepal",
    position: "center",
  },
  {
    number: "03",
    name: "पाटन दरबार क्षेत्र",
    english: "PATAN DURBAR SQUARE",
    subtitle: "THE CITY OF FINE ARTS",
    description:
      "Discover historic royal courtyards, intricately carved temples and the extraordinary craftsmanship of the Newar community.",
    image: "/images/heritage-patan.png",
    imageAlt: "Krishna Mandir and historic architecture in Patan",
    position: "center",
  },
];

const Heritage = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const elements = gsap.utils.toArray(
        "[data-heritage-reveal]",
        sectionRef.current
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

        {/* SECTION INTRO */}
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

          <p className="max-w-lg text-sm leading-7 text-white/65 md:justify-self-end md:pb-2 lg:text-base lg:leading-8">
            Across Nepal's ancient cities, temples and
            sacred spaces, generations of craftsmanship,
            devotion and living traditions continue to
            tell extraordinary stories.
          </p>
        </div>

        {/* FEATURED — BHAKTAPUR */}
        <article
          data-heritage-reveal
          className="group relative isolate mb-6 min-h-[430px] overflow-hidden bg-[#263B34] sm:min-h-[520px] lg:mb-8 lg:min-h-[620px]"
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/images/heritage-bhaktapur.jpg"
              alt="Bhaktapur Durbar Square and traditional Newari architecture"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
            />
          </div>

          {/* Cinematic overlay */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#101E19]/90 via-[#101E19]/20 to-[#101E19]/5" />

          {/* Image label */}
          <div className="absolute left-7 top-7 z-20 sm:left-10 sm:top-10">
            <span className="text-[10px] font-medium tracking-[0.22em] text-white drop-shadow-lg">
              01 / BHAKTAPUR
            </span>
          </div>

          {/* Featured content */}
          <div className="absolute inset-x-0 bottom-0 z-20 p-7 sm:p-10 lg:p-14">

            <p className="mb-5 text-[10px] font-medium tracking-[0.25em] text-[#E8BF76]">
              THE LIVING HERITAGE OF NEPAL
            </p>

            <h3 className="font-deva text-4xl font-medium leading-tight text-[#FFF8EA] sm:text-5xl lg:text-6xl">
              भक्तपुर दरबार क्षेत्र
            </h3>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
              A historic city of intricate wood carvings,
              traditional courtyards and magnificent
              Newari architecture, where history lives
              in every corner.
            </p>

          </div>
        </article>

        {/* PASHUPATINATH + PATAN */}
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">

          {heritagePlaces.map((place) => (
            <article
              key={place.english}
              data-heritage-reveal
              className="group relative isolate min-h-[430px] overflow-hidden bg-[#263B34] sm:min-h-[520px]"
            >
              {/* Background image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={place.image}
                  alt={place.imageAlt}
                  loading="lazy"
                  decoding="async"
                  style={{
                    objectPosition: place.position,
                  }}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              </div>

              {/* Image overlay */}
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#101E19]/90 via-[#101E19]/15 to-transparent" />

              {/* Number */}
              <div className="absolute left-7 top-8 z-20 sm:left-9">
                <span className="text-[10px] font-medium tracking-[0.22em] text-white/90 drop-shadow-lg">
                  {place.number} / {place.english}
                </span>
              </div>

              {/* Text */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-7 sm:p-9">

                <p className="mb-5 text-[10px] font-medium tracking-[0.23em] text-[#E8BF76]">
                  {place.subtitle}
                </p>

                <h3 className="font-deva text-4xl font-medium leading-tight text-[#FFF8EA] sm:text-5xl">
                  {place.name}
                </h3>

                <p className="mt-5 max-w-sm text-sm leading-7 text-white/85">
                  {place.description}
                </p>

              </div>
            </article>
          ))}

        </div>

        {/* SWAYAMBHUNATH — EDITORIAL FEATURE */}
        <article
          data-heritage-reveal
          className="group mt-6 grid overflow-hidden bg-[#263B34] md:mt-8 md:grid-cols-[1.05fr_0.95fr]"
        >
          {/* Image */}
          <div className="relative min-h-[280px] overflow-hidden sm:min-h-[380px]">
            <img
              src="/images/heritage-swayambhu.jpg"
              alt="Swayambhunath Stupa overlooking Kathmandu Valley"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
            />
          </div>

          {/* Information */}
          <div className="flex flex-col justify-center px-7 py-10 sm:px-10 sm:py-12 lg:px-14">

            <p className="mb-5 text-[10px] font-medium tracking-[0.23em] text-[#E8BF76]">
              THE HILLTOP STUPA
            </p>

            <h3 className="font-deva text-4xl font-medium leading-tight text-[#FFF8EA] sm:text-5xl">
              स्वयम्भूनाथ
            </h3>

            <p className="mt-6 text-sm leading-8 text-white/70">
              Overlooking the Kathmandu Valley, this
              sacred Buddhist site is known for its
              white dome, golden spire, prayer flags
              and enduring spiritual significance.
            </p>

            <p className="mt-8 text-[10px] tracking-[0.22em] text-[#D6B779]">
              KATHMANDU VALLEY · NEPAL
            </p>

          </div>
        </article>

      </div>
    </section>
  );
};

export default Heritage;

