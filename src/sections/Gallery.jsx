
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    id: "himalayas",
    number: "01",
    title: "The Great Himalayas",
    location: "HIMALAYAN RANGE",
    image: "/images/gallery-himalayas.webp",
    alt: "Panoramic view of the Himalayan mountain range in Nepal",
    className:
      "md:col-span-8 md:row-span-2 min-h-[420px] md:min-h-[580px]",

  },
  {
    id: "bhaktapur",
    number: "02",
    title: "Life in Bhaktapur",
    location: "BHAKTAPUR, NEPAL",
    image: "/images/gallery-bhaktapur-street.png",
    alt: "Traditional street in the historic city of Bhaktapur",
    className:
      "md:col-span-4 md:row-span-2 min-h-[420px] md:min-h-[580px]",
  },
  {
    id: "terraces",
    number: "03",
    title: "Layers of the Land",
    location: "NEPAL",
    image: "/images/gallery-terraces.png",
    alt: "Green terraced farmland across the hills of Nepal",
    className: "md:col-span-4 min-h-[290px]",
  },
  {
    id: "pottery",
    number: "04",
    title: "Hands That Create",
    location: "TRADITIONAL POTTERY",
    image: "/images/gallery-pottery.png",
    alt: "Traditional pottery makers working with clay",
    className: "md:col-span-4 min-h-[290px]",
  },
  {
    id: "woodcraft",
    number: "05",
    title: "The Art of Wood",
    location: "NEPALESE CRAFTSMANSHIP",
    image: "/images/gallery-woodcraft.png",
    alt: "Traditional wood craftsmanship in Nepal",
    className: "md:col-span-4 min-h-[290px]",
  },
  {
    id: "village",
    number: "06",
    title: "Somewhere in Nepal",
    location: "VILLAGE LIFE",
    image: "/images/gallery-village.png",
    alt: "A village landscape in Nepal",
    className: "md:col-span-8 md:row-span-2 min-h-[420px] md:min-h-[520px]",
  },
];

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`h-5 w-5 ${
        direction === "left" ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path
        d="M4.5 12H19.5M19.5 12L12.5 5M19.5 12L12.5 19"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Gallery() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const activeItem =
    activeIndex !== null ? galleryItems[activeIndex] : null;

  // Scroll reveal animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils
        .toArray("[data-gallery-reveal]")
        .forEach((element, index) => {
          gsap.fromTo(
            element,
            {
              opacity: 0,
              y: 45,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              delay: index === 0 ? 0 : 0.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Lightbox keyboard controls and scroll locking
  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current + 1) % galleryItems.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + galleryItems.length) %
              galleryItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + galleryItems.length) %
          galleryItems.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % galleryItems.length
    );
  };

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative overflow-hidden bg-[#0D1D27] px-5 py-24 text-[#FFF8EA] sm:px-8 md:px-14 md:py-32 lg:px-20"
      >
        <div className="mx-auto max-w-[1600px]">
          {/* Section introduction */}
          <div
            data-gallery-reveal
            className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end"
          >
            <div className="max-w-3xl">
              <p className="mb-6 font-manrope text-[10px] tracking-[0.25em] text-[#E8BF76] ">
                THE VISUAL JOURNAL
              </p>

              <h2 className="font-deva text-3xl leading-[1.5] text-[#FFF8EA] sm:text-4xl md:text-5xl lg:text-6xl">
                नेपालका अनगिन्ती दृश्यहरू।
              </h2>
            </div>

            <p className="max-w-sm font-manrope text-sm leading-7 text-[#B7C2C3] md:pb-2">
              A collection of landscapes, people, places and
              moments that make Nepal unforgettable.
            </p>
          </div>

          {/* Asymmetric photo grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[260px] md:grid-cols-12 md:gap-5">
            {galleryItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                data-gallery-reveal
                aria-label={`Open photograph: ${item.title}`}
                className={`group relative block w-full overflow-hidden bg-[#20333D] text-left ${item.className}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Image overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#06151E]/80 via-[#06151E]/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6 md:p-7">
                  <div>
                    <p className="mb-2 font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76] sm:text-[10px]">
                      {item.number} / {item.location}
                    </p>

                    <h3 className="font-deva text-xl text-[#FFF8EA] sm:text-2xl md:text-3xl">
                      {item.title}
                    </h3>
                  </div>

                  <span className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[#E8BF76] group-hover:bg-[#E8BF76] group-hover:text-[#0D1D27]">
                    <ArrowIcon />
                  </span>
                </div>

                {/* Small view label */}
                <span className="absolute right-5 top-5 font-manrope text-[9px] tracking-[0.2em] text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  VIEW PHOTOGRAPH
                </span>
              </button>
            ))}

            {/* Editorial closing panel */}
            <div
              data-gallery-reveal
              className="flex min-h-[300px] flex-col justify-between border border-[#FFF8EA]/15 bg-[#142B37] p-7 sm:col-span-2 md:col-span-4 md:row-span-2 md:p-9"
            >
              <div>
                <p className="mb-5 font-manrope text-[10px] tracking-[0.3em] text-[#E8BF76]">
                  BEYOND THE FRAME
                </p>

                <h3 className="font-deva text-3xl leading-[1.5] text-[#FFF8EA] md:text-4xl">
                  हरेक दृश्यमा एउटा कथा छ।
                </h3>

                <p className="mt-5 max-w-xs font-manrope text-sm leading-7 text-[#B7C2C3]">
                  From the silence of the mountains to the
                  rhythm of everyday life, there is always
                  something more to discover.
                </p>
              </div>

              <a
                href="#discover"
                className="group mt-10 inline-flex w-fit items-center gap-4 font-manrope text-[10px] tracking-[0.25em] text-[#E8BF76] transition-colors hover:text-[#FFF8EA]"
              >
                EXPLORE NEPAL
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  <ArrowIcon />
                </span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Full-screen lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061019]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph: ${activeItem.title}`}
            className="relative flex max-h-full w-full max-w-6xl flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Lightbox top bar */}
            <div className="mb-5 flex items-center justify-between">
              <p className="font-manrope text-[10px] tracking-[0.25em] text-[#E8BF76]">
                NEPAL — THE VISUAL JOURNAL
              </p>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photograph"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-[#E8BF76] hover:text-[#E8BF76]"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Main photograph */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[68vh] max-w-full object-contain"
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photograph"
                className="absolute left-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-sm transition-colors hover:border-[#E8BF76] hover:text-[#E8BF76] sm:left-3"
              >
                <ArrowIcon direction="left" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="absolute right-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white backdrop-blur-sm transition-colors hover:border-[#E8BF76] hover:text-[#E8BF76] sm:right-3"
              >
                <ArrowIcon />
              </button>
            </div>

            {/* Lightbox caption */}
            <div className="mt-5 flex flex-col justify-between gap-3 border-t border-white/20 pt-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-2 font-manrope text-[9px] tracking-[0.25em] text-[#E8BF76]">
                  {activeItem.number} / {activeItem.location}
                </p>

                <h3 className="font-deva text-2xl text-[#FFF8EA] sm:text-3xl">
                  {activeItem.title}
                </h3>
              </div>

              <p className="font-manrope text-xs tracking-widest text-[#9EAFB3]">
                {String(activeIndex + 1).padStart(2, "0")}{" "}
                / {String(galleryItems.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
