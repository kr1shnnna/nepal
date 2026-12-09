
import { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!canHover) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;

    gsap.set([dot, ring], {
      xPercent: -50,
      yPercent: -50,
    });

    const dotX = gsap.quickTo(dot, "x", {
      duration: 0.08,
      ease: "power3.out",
    });

    const dotY = gsap.quickTo(dot, "y", {
      duration: 0.08,
      ease: "power3.out",
    });

    const ringX = gsap.quickTo(ring, "x", {
      duration: 0.35,
      ease: "power3.out",
    });

    const ringY = gsap.quickTo(ring, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const hoverTargets = "a, button, [data-cursor='hover']";

    const handleMove = (event) => {
      cursor.classList.add("is-visible");

      dotX(event.clientX);
      dotY(event.clientY);

      ringX(event.clientX);
      ringY(event.clientY);
    };

    const handleOver = (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest(hoverTargets)
      ) {
        ring.classList.add("cursor-ring--active");
      }
    };

    const handleOut = (event) => {
      const nextTarget = event.relatedTarget;

      if (
        !(nextTarget instanceof Element) ||
        !nextTarget.closest(hoverTargets)
      ) {
        ring.classList.remove("cursor-ring--active");
      }
    };

    const handleLeave = () => {
      cursor.classList.remove("is-visible");
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerover", handleOver);
    window.addEventListener("pointerout", handleOut);
    window.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      window.removeEventListener("pointerout", handleOut);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursorRef}>
      <div className="cursor-ring" ref={ringRef} />
      <div className="cursor-dot" ref={dotRef} />
    </div>
  );
};

export default CustomCursor;

