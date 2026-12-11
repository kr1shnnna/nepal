
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";


gsap.registerPlugin(ScrollTrigger, useGSAP);

const destinations = [
  {
    number: "02",
    name: "मुस्ताङ",
    english: "MUSTANG",
    subtitle: "THE FORBIDDEN KINGDOM",
    description:
      "A land of ancient villages, dramatic cliffs and timeless Himalayan traditions.",
    image: "/images/mustang.webp",
    imageAlt: "The ancient settlement and landscape of Upper Mustang",
    href: "/places/mustang",
  },
  {
    number: "03",
    name: "चितवन",
    english: "CHITWAN",
    subtitle: "THE WILD TERAI",
    description:
      "Discover the green wilderness, remarkable wildlife and natural beauty of the Terai.",
    image: "/images/chitwan.jpg",
    imageAlt: "Wildlife and grasslands of Chitwan, Nepal",
     href: "/places/chitwan",
  },
];

const Discover = () => {
  const sectionRef = useRef(null);





useGSAP(
  () => {
    // Scroll reveal animations
    const elements = gsap.utils.toArray(
      "[data-reveal]",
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

    // Parallax image animations
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
      const images = gsap.utils.toArray(
        "[data-parallax]",
        sectionRef.current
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
    scope: sectionRef,
  }
);







  return (
    <section
      ref={sectionRef}
      id="discover"
      className="relative overflow-hidden bg-[#F5EFE3] text-[#17231E]"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 sm:py-24 md:px-16 lg:px-24 lg:py-28">

        {/* SECTION INTRO */}
        <div
          data-reveal
          className="mb-12 grid gap-6 md:grid-cols-2 md:items-end lg:mb-16"
        >
          {/* Heading */}
          <div>
            <p className="mb-5 text-[10px] font-semibold tracking-[0.25em] text-[#DC143C]">
              DISCOVER NEPAL
            </p>

            <h2 className="font-deva text-4xl font-medium leading-[1.25] sm:text-5xl lg:text-6xl">
              पहाडदेखि
              <span className="block text-[#A98248]">
                तराईसम्म।
              </span>
            </h2>
          </div>

          {/* Introduction */}
          <p className="max-w-lg text-sm leading-7 text-[#65645C] md:justify-self-end md:pb-2 lg:text-base lg:leading-8">
            From peaceful lakeside mornings to high desert
            valleys and lush green wilderness, discover the
            extraordinary diversity that makes Nepal unique.
          </p>
        </div>

        {/* FEATURED DESTINATION — POKHARA */}

<Link
  to="/places/pokhara"
  className="block"
  aria-label="Explore Pokhara"
>


   <article
          data-reveal
          data-parallax-card
          className="group relative isolate mb-6 min-h-[420px] overflow-hidden bg-[#17231E] sm:min-h-[500px] lg:mb-8 lg:min-h-[600px]"
        >


          




<div
  data-parallax="featured"
  className="absolute inset-x-0 -top-[10%] -z-20 h-[120%] w-full overflow-hidden will-change-transform"
>
  <img
    src="/images/pokhara.webp"
    alt="Phewa Lake and the Himalayan mountains in Pokhara"
    loading="lazy"
    decoding="async"
    className="h-full w-full object-cover object-center
      transition-transform duration-1000 ease-out
      group-hover:scale-105"
  />
</div>




          {/* Image overlay */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071B22]/85 via-[#071B22]/15 to-transparent" />

          {/* Destination label — no background or blur */}
          <div className="absolute left-7 top-7 sm:left-10 sm:top-10">
            <span className="text-[10px] font-medium tracking-[0.22em] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
              01 / POKHARA
            </span>
          </div>

          {/* Destination information */}
          <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 lg:p-14">

            <p className="mb-5 text-[10px] font-medium tracking-[0.25em] text-[#E8BF76]">
              THE CITY OF LAKES
            </p>

            <h3 className="font-deva text-5xl font-medium leading-tight text-[#FFF8EA] sm:text-6xl lg:text-7xl">
              पोखरा
            </h3>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/90 sm:text-base">
              Where tranquil waters meet the towering
              Himalayas, and every sunrise feels like
              a new beginning.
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
  EXPLORE POKHARA

  <span className="transition-transform duration-300 group-hover:translate-x-2">
    →
  </span>
</span>


          </div>
        </article>

  
</Link>
      

       
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">

        


{destinations.map((destination) => {
  const Card = destination.href ? Link : "article";

  return (
    <Card
      key={destination.english}
      {...(
        destination.href
          ? {
              to: destination.href,
              "aria-label": `Explore ${destination.english}`,
            }
          : {}
      )}
      data-reveal
      data-parallax-card
      className={`group relative isolate min-h-[420px] overflow-hidden bg-[#17231E] sm:min-h-[500px] lg:min-h-[520px] ${
        destination.href
          ? "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A98248]"
          : ""
      }`}
    >
      {/* Parallax image */}
      <div
        data-parallax="subtle"
        className="absolute inset-x-0 -top-[10%] -z-20 h-[120%] w-full overflow-hidden will-change-transform"
      >
        <img
          src={destination.image}
          alt={destination.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
        />
      </div>

      {/* Image overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071B22]/90 via-[#071B22]/15 to-transparent" />

      {/* Destination number */}
      <div className="absolute left-7 top-8 sm:left-9">
        <span className="text-[10px] font-medium tracking-[0.22em] text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
          {destination.number} / {destination.english}
        </span>
      </div>

      {/* Destination information */}
      <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
        <p className="mb-5 text-[10px] font-medium tracking-[0.23em] text-[#E8BF76]">
          {destination.subtitle}
        </p>

        <h3 className="font-deva text-4xl font-medium leading-tight text-[#FFF8EA] sm:text-5xl">
          {destination.name}
        </h3>

        <p className="mt-5 max-w-sm text-sm leading-7 text-white/85">
          {destination.description}
        </p>

        {destination.href && (
        <span
  className="
    mt-6 inline-flex items-center gap-3
    font-manrope text-[10px] tracking-[0.2em]
    text-[#E8BF76]
    transition-colors duration-300
    group-hover:text-white
  "
>
  EXPLORE CHITWAN

  <span className="transition-transform duration-300 group-hover:translate-x-2">
    →
  </span>
</span>
        )}
      </div>
    </Card>
  );
})}



        </div>
      </div>
    </section>
  );
};

export default Discover;

