
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// --------------------------------
// CULTURAL STORIES
// --------------------------------

const cultureStories = [
  {
    id: "chhath",
    number: "01",
    name: "छठ पर्व",
    english: "CHHATH PARVA",
    region: "MITHILA COMMUNITY",
    subtitle: "A FESTIVAL OF GRATITUDE",
    description:
      "A celebration of devotion and gratitude to the Sun, as families gather at rivers and ponds for traditional offerings at sunset and sunrise.",
    image: "/images/culture-chhath.png",
    imageAlt: "Chhath Parva celebrations in Madhesh, Nepal",
    position: "center",
  },
  {
    id: "indra-jatra",
    number: "02",
    name: "इन्द्र जात्रा",
    english: "INDRA JATRA",
    region: "KATHMANDU VALLEY",
    subtitle: "THE FESTIVAL OF INDRA",
    description:
      "Experience the vibrant Newar traditions through sacred processions, the Kumari chariot and spectacular Lakhey dances.",
    image: "/images/culture-indra-jatra.png",
    imageAlt: "Indra Jatra festival celebrations in Kathmandu",
    position: "center",
  },
  {
    id: "maghi",
    number: "03",
    name: "माघी",
    english: "MAGHI",
    region: "THARU COMMUNITY",
    subtitle: "A CELEBRATION OF NEW BEGINNINGS",
    description:
      "Tharu communities welcome the New Year through family gatherings, traditional food, music, dance and celebrations of community life.",
    image: "/images/culture-maghi.png",
    imageAlt: "Traditional Tharu celebrations during Maghi",
    position: "center",
  },
  {
    id: "tamu-lhosar",
    number: "04",
    name: "तमु ल्होसार",
    english: "TAMU LHOSAR",
    region: "GURUNG COMMUNITY",
    subtitle: "A NEW YEAR, A LIVING TRADITION",
    description:
      "Gurung communities celebrate their New Year with traditional attire, music, dance, gatherings and a deep connection to their heritage.",
    image: "/images/culture-tamu-lhosar.jpg",
    imageAlt: "Tamu Lhosar celebrations and traditional Gurung attire",
    position: "center",
  },
  {
    id: "mithila-art",
    number: "05",
    name: "मिथिला कला",
    english: "MITHILA ART",
    region: "JANAKPUR COMMUNITY",
    subtitle: "ART THAT TELLS STORIES",
    description:
      "Discover the expressive world of Mithila painting, where intricate patterns, nature, mythology and everyday life become works of art.",
    image: "/images/culture-mithila-art.png",
    imageAlt: "Traditional Mithila painting from Nepal",
    position: "center",
  },
  {
    id: "mani-rimdu",
    number: "06",
    name: "मणि रिम्दु",
    english: "MANI RIMDU",
    region: "EVEREST REGION · SHERPA COMMUNITY",
    subtitle: "SPIRITUALITY OF THE HIMALAYAS",
    description:
      "At Himalayan monasteries, this Buddhist festival brings together sacred ceremonies, masked dances and generations of spiritual traditions.",
    image: "/images/culture-mani-rimdu.png",
    imageAlt: "Mani Rimdu Buddhist festival in the Everest region",
    position: "center",
  },
];

// --------------------------------
// IMAGE PRELOADER
// --------------------------------

const preloadImage = (src, cache) => {
  if (cache.has(src)) {
    return cache.get(src);
  }

  const promise = new Promise((resolve) => {
    const image = new Image();
    let completed = false;

    const finish = async (success) => {
      if (completed) return;

      completed = true;

      if (success && image.decode) {
        try {
          await image.decode();
        } catch {
          // Continue if decoding is unsupported.
        }
      }

      if (!success) {
        cache.delete(src);
      }

      resolve(success);
    };

    image.onload = () => finish(true);
    image.onerror = () => finish(false);

    image.decoding = "async";
    image.src = src;

    if (image.complete) {
      finish(image.naturalWidth > 0);
    }
  });

  cache.set(src, promise);

  return promise;
};

// --------------------------------
// NEXT ARROW
// --------------------------------

const NextArrow = () => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    aria-hidden="true"
    className="h-7 w-7 transition-transform duration-500
      group-hover/next:translate-x-1"
  >
    <path
      d="M50 8 V78 M32 57 C41 60 47 69 50 81 C53 69 59 60 68 57"
      transform="rotate(-90 50 50)"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// --------------------------------
// CINEMATIC OVERLAY
// --------------------------------

const ImageOverlay = () => (
  <>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0
        bg-gradient-to-r from-[#091914]/65
        via-[#091914]/25 to-transparent"
    />

    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0
        bg-gradient-to-t from-[#091914]/90
        via-[#091914]/25 to-[#091914]/5"
    />
  </>
);

// --------------------------------
// MAIN CULTURE COMPONENT
// --------------------------------

const Culture = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const slideRef = useRef(null);

  const imageCacheRef = useRef(new Map());

  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    deltaX: 0,
    width: 0,
  });

  const isTransitioning = useRef(false);
  const directionRef = useRef(1);

  // Important: reset only AFTER React updates the image.
  const pendingSlideResetRef = useRef(false);

  const prefersReducedMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
  );

  const hasRenderedStory = useRef(false);
  const transitionRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [previewDirection, setPreviewDirection] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  const activeStory = cultureStories[activeIndex];

  // Keep BOTH neighbouring photographs mounted.
  const nextStory =
    cultureStories[
      (activeIndex + 1) % cultureStories.length
    ];

  const previousStory =
    cultureStories[
      (activeIndex - 1 + cultureStories.length) %
        cultureStories.length
    ];

  // --------------------------------
  // PRELOAD CURRENT + BOTH NEIGHBOURS
  // --------------------------------

  useEffect(() => {
    preloadImage(
      activeStory.image,
      imageCacheRef.current
    );

    preloadImage(
      nextStory.image,
      imageCacheRef.current
    );

    preloadImage(
      previousStory.image,
      imageCacheRef.current
    );
  }, [activeIndex]);

  // --------------------------------
  // CRITICAL FIX:
  // RESET SLIDE AFTER DOM UPDATE
  // --------------------------------

  useLayoutEffect(() => {
    if (!pendingSlideResetRef.current) return;
    if (!slideRef.current) return;

    // React has now committed the incoming image.
    // Clear the outgoing slide's transform BEFORE paint.

    gsap.set(slideRef.current, {
      clearProps: "transform",
    });

    pendingSlideResetRef.current = false;
  }, [activeIndex]);

  // Clean up on unmount.
  useEffect(() => {
    return () => {
      transitionRef.current?.kill();
    };
  }, []);

  // --------------------------------
  // SECTION ENTRANCE
  // --------------------------------

  useGSAP(
    () => {
      if (prefersReducedMotion.current) return;

      gsap.fromTo(
        ".culture-heading",
        {
          y: 25,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        stageRef.current,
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
            trigger: stageRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    {
      scope: sectionRef,
    }
  );

  // --------------------------------
  // INCOMING TEXT ANIMATION
  // IMAGE IS NEVER FADED
  // --------------------------------

  useGSAP(
    () => {
      if (!hasRenderedStory.current) {
        hasRenderedStory.current = true;
        return;
      }

      const copy = slideRef.current?.querySelectorAll(
        "[data-slide-copy]"
      );

      if (!copy?.length) {
        isTransitioning.current = false;
        return;
      }

      if (prefersReducedMotion.current) {
        gsap.set(copy, {
          clearProps: "all",
        });

        isTransitioning.current = false;
        return;
      }

      const timeline = gsap.timeline({
        onComplete: () => {
          isTransitioning.current = false;
        },
      });

      timeline.fromTo(
        copy,
        {
          x: directionRef.current * 12,
          y: 10,
          autoAlpha: 0,
        },
        {
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      return () => timeline.kill();
    },
    {
      scope: stageRef,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    }
  );

  // --------------------------------
  // STORY TRANSITION
  // --------------------------------

  const changeStory = async (direction, width) => {
    if (isTransitioning.current) return;
    if (!slideRef.current) return;

    isTransitioning.current = true;
    directionRef.current = direction;

    const nextIndex =
      (activeIndex +
        direction +
        cultureStories.length) %
      cultureStories.length;

    const incomingStory = cultureStories[nextIndex];

    // Wait until the actual image is loaded AND decoded.

    const imageReady = await preloadImage(
      incomingStory.image,
      imageCacheRef.current
    );

    if (!imageReady) {
      isTransitioning.current = false;
      setPreviewDirection(1);

      gsap.to(slideRef.current, {
        x: 0,
        duration: 0.4,
        ease: "power3.out",
      });

      return;
    }

    if (!slideRef.current) {
      isTransitioning.current = false;
      return;
    }

    // Change the visible background direction only
    // after its photograph is ready.

    setPreviewDirection(direction);

    // Allow React to commit the background before
    // beginning the outgoing transition.

    await new Promise((resolve) => {
      requestAnimationFrame(resolve);
    });

    if (!slideRef.current) {
      isTransitioning.current = false;
      return;
    }

    // Reduced-motion mode: swap without movement.

    if (prefersReducedMotion.current) {
      pendingSlideResetRef.current = true;

      setActiveIndex(nextIndex);
      setPreviewDirection(1);

      return;
    }

    const exitPosition =
      direction === 1
        ? -(width || 1000) * 1.1
        : (width || 1000) * 1.1;

    // IMPORTANT:
    // Do not reset x inside onComplete.
    // React must update the image first.

    transitionRef.current = gsap.to(
      slideRef.current,
      {
        x: exitPosition,
        duration: 0.55,
        ease: "power3.in",

        onComplete: () => {
          pendingSlideResetRef.current = true;

          setActiveIndex(nextIndex);
          setPreviewDirection(1);
        },
      }
    );
  };

  // --------------------------------
  // POINTER DOWN
  // --------------------------------

  const handlePointerDown = (event) => {
    if (isTransitioning.current) return;

    if (
      event.target instanceof Element &&
      event.target.closest("[data-no-drag]")
    ) {
      return;
    }

    if (
      event.pointerType === "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    const bounds =
      event.currentTarget.getBoundingClientRect();

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      deltaX: 0,
      width: bounds.width,
    };

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    setIsDragging(true);
  };

  // --------------------------------
  // POINTER MOVE
  // --------------------------------

  const handlePointerMove = (event) => {
    const drag = dragRef.current;

    if (
      !drag.active ||
      drag.pointerId !== event.pointerId
    ) {
      return;
    }

    const deltaX = event.clientX - drag.startX;

    drag.deltaX = deltaX;

    if (Math.abs(deltaX) < 3) return;

    // Left = next, right = previous.

    const direction = deltaX < 0 ? 1 : -1;

    setPreviewDirection((current) =>
      current === direction ? current : direction
    );

    // Move only horizontally.
    gsap.set(slideRef.current, {
      x: deltaX,
    });
  };

  // --------------------------------
  // POINTER UP
  // --------------------------------

  const handlePointerUp = (event) => {
    const drag = dragRef.current;

    if (
      !drag.active ||
      drag.pointerId !== event.pointerId
    ) {
      return;
    }

    const { deltaX, width, pointerId } = drag;

    dragRef.current.active = false;
    dragRef.current.pointerId = null;

    if (
      event.currentTarget.hasPointerCapture(pointerId)
    ) {
      event.currentTarget.releasePointerCapture(
        pointerId
      );
    }

    setIsDragging(false);

    const threshold = Math.max(75, width * 0.16);

    if (Math.abs(deltaX) > threshold) {
      changeStory(deltaX < 0 ? 1 : -1, width);
    } else {
      gsap.to(slideRef.current, {
        x: 0,
        duration: 0.4,
        ease: "power3.out",
      });

      setPreviewDirection(1);
    }
  };

  // --------------------------------
  // POINTER CANCEL
  // --------------------------------

  const handlePointerCancel = () => {
    dragRef.current.active = false;
    dragRef.current.pointerId = null;

    setIsDragging(false);
    setPreviewDirection(1);

    if (!isTransitioning.current) {
      gsap.to(slideRef.current, {
        x: 0,
        duration: 0.4,
        ease: "power3.out",
      });
    }
  };

  // --------------------------------
  // KEYBOARD
  // --------------------------------

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();

      changeStory(
        1,
        stageRef.current?.clientWidth || 1000
      );
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();

      changeStory(
        -1,
        stageRef.current?.clientWidth || 1000
      );
    }
  };

  // --------------------------------
  // RENDER
  // --------------------------------

  return (
    <section
      ref={sectionRef}
      id="culture"
      className="relative overflow-hidden bg-[#EDE3D2] text-[#17231E]"
    >
      <div className="mx-auto max-w-[1500px] px-6 py-20 sm:px-10 sm:py-24 md:px-16 lg:px-20 lg:py-28">

        {/* SECTION INTRO */}

        <div className="culture-heading mb-12 grid gap-6 md:grid-cols-2 md:items-end lg:mb-14">

          <div>
            <p className="mb-5 text-[10px] font-semibold tracking-[0.25em] text-[#8A3039]">
              CULTURE & TRADITIONS
            </p>

            <h2 className="font-deva text-4xl font-medium leading-[1.3] sm:text-5xl lg:text-6xl">
              संस्कृतिका रङ,
              <span className="block text-[#8A3039]">
                नेपालका अनेक कथा।
              </span>
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-[#686052] md:justify-self-end md:pb-2 lg:text-base lg:leading-8">
            Discover the traditions, celebrations,
            art and communities that make Nepal
            a country of extraordinary cultural diversity.
          </p>
        </div>

        {/* CULTURE STAGE */}

        <div
          ref={stageRef}
          role="group"
          aria-roledescription="carousel"
          aria-label="Explore cultural stories of Nepal. Drag or swipe horizontally."
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onLostPointerCapture={handlePointerCancel}
          onDragStart={(event) => event.preventDefault()}
          className={`group relative isolate mx-auto
            h-[440px] max-w-[1360px] overflow-hidden
            rounded-2xl bg-[#17231E]
            shadow-[0_20px_60px_rgba(23,35,30,0.12)]
            touch-pan-y select-none
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-[#8A3039]
            sm:h-[500px] lg:h-[540px]
            ${
              isDragging
                ? "cursor-grabbing"
                : "cursor-grab"
            }`}
        >

          {/* --------------------------------
              BOTH PREVIEW IMAGES
              ALWAYS MOUNTED
          -------------------------------- */}

          <div
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#17231E]"
            aria-hidden="true"
          >

            {/* NEXT IMAGE */}

            <img
              src={nextStory.image}
              alt=""
              draggable="false"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              style={{
                objectPosition: nextStory.position,
                opacity: previewDirection === 1 ? 1 : 0,
              }}
              className="absolute inset-0 h-full w-full object-cover
                transition-transform duration-700 ease-out
                group-hover:scale-[1.025]"
            />

            {/* PREVIOUS IMAGE */}

            <img
              src={previousStory.image}
              alt=""
              draggable="false"
              loading="eager"
              decoding="async"
              style={{
                objectPosition: previousStory.position,
                opacity: previewDirection === -1 ? 1 : 0,
              }}
              className="absolute inset-0 h-full w-full object-cover
                transition-transform duration-700 ease-out
                group-hover:scale-[1.025]"
            />

            <ImageOverlay />

          </div>

          {/* --------------------------------
              ACTIVE IMAGE
              SLIDES AWAY
          -------------------------------- */}

          <div
            ref={slideRef}
            className="absolute inset-0 z-10 will-change-transform"
          >

            {/* Active photograph */}

            <div className="absolute inset-0 z-0 overflow-hidden">

              <img
                src={activeStory.image}
                alt={activeStory.imageAlt}
                draggable="false"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                style={{
                  objectPosition: activeStory.position,
                }}
                className="h-full w-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-[1.025]"
              />

            </div>

            {/* Overlays */}

            <div className="pointer-events-none absolute inset-0 z-10">
              <ImageOverlay />
            </div>

            {/* TOP LABEL */}

            <div
              data-slide-copy
              className="absolute left-7 top-7 z-20
                sm:left-10 sm:top-9 lg:left-12 lg:top-10"
            >
              <p className="text-[10px] font-semibold
                tracking-[0.23em] text-[#F2C777]
                drop-shadow-lg">
                NEPALI CULTURE
              </p>
            </div>

            {/* STORY COUNTER */}

            <div
              data-slide-copy
              className="absolute right-7 top-7 z-20
                sm:right-10 sm:top-9 lg:right-12 lg:top-10"
            >
              <p
                className="text-xs font-medium tracking-[0.18em]
                  text-white/90 drop-shadow-lg"
                aria-label={`Story ${activeIndex + 1} of ${cultureStories.length}`}
              >
                {activeStory.number}
                <span className="mx-1.5 text-white/45">/</span>
                {String(cultureStories.length).padStart(2, "0")}
              </p>
            </div>

            {/* STORY CONTENT */}

            <div
              aria-live="polite"
              aria-atomic="true"
              className="absolute inset-x-0 bottom-0 z-20
                flex flex-col gap-7
                px-7 pb-8 sm:px-10 sm:pb-10
                lg:flex-row lg:items-end
                lg:justify-between lg:gap-8
                lg:px-12 lg:pb-12"
            >

              <div className="max-w-3xl">

                <p
                  data-slide-copy
                  className="mb-4 text-[10px] font-medium
                    tracking-[0.24em] text-[#F2C777]
                    drop-shadow-lg sm:text-xs"
                >
                  {activeStory.region}
                </p>

                <p
                  data-slide-copy
                  className="mb-4 text-[10px] font-semibold
                    tracking-[0.22em] text-white/85
                    drop-shadow-lg"
                >
                  {activeStory.subtitle}
                </p>

                <h3
                  data-slide-copy
                  className="font-deva text-4xl font-medium
                    leading-tight text-[#FFF8EA]
                    drop-shadow-[0_3px_15px_rgba(0,0,0,0.6)]
                    sm:text-5xl lg:text-6xl"
                >
                  {activeStory.name}
                </h3>

                <p
                  data-slide-copy
                  className="mt-5 max-w-2xl text-sm
                    leading-7 text-white/90
                    drop-shadow-lg sm:text-base sm:leading-8"
                >
                  {activeStory.description}
                </p>

              </div>

              {/* NEXT STORY ARROW */}

              <button
                type="button"
                data-no-drag
                aria-label={`Next story: ${
                  cultureStories[
                    (activeIndex + 1) % cultureStories.length
                  ].english
                }`}
                onClick={() =>
                  changeStory(
                    1,
                    stageRef.current?.clientWidth || 1000
                  )
                }
                className="group/next inline-flex shrink-0
                  items-center gap-2.5 self-end
                  text-[#FFF8EA]
                  transition-colors duration-300
                  hover:text-[#F2C777]
                  hover:cursor-pointer
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#F2C777]"
              >
                <span className="text-[8px] font-medium
                  tracking-[0.16em] text-white/75
                  transition-colors duration-300
                  group-hover/next:text-[#F2C777]
                  sm:text-[9px]">
                  SWIPE OR TAP
                </span>

                <NextArrow />
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Culture;

