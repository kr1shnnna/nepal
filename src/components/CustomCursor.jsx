import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const hasMoved = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState("default");

  useEffect(() => {
    const supportsCustomCursor = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!supportsCustomCursor || !cursorRef.current) return undefined;

    const cursor = cursorRef.current;

    // Hide the browser cursor only on devices that have a precise pointer.
    document.documentElement.classList.add("has-custom-cursor");

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
    });

    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.12,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.12,
      ease: "power3.out",
    });

    const handlePointerMove = (event) => {
      if (!hasMoved.current) {
        gsap.set(cursor, { x: event.clientX, y: event.clientY });
        hasMoved.current = true;
        setIsVisible(true);
        return;
      }

      moveX(event.clientX);
      moveY(event.clientY);
    };

    const handlePointerOver = (event) => {
      if (!(event.target instanceof Element)) return;

      const cursorTarget = event.target.closest("[data-cursor]");
      setCursorMode(cursorTarget?.getAttribute("data-cursor") || "default");
    };

    const handlePointerOut = (event) => {
      if (event.relatedTarget instanceof Element) {
        const cursorTarget = event.relatedTarget.closest("[data-cursor]");
        setCursorMode(cursorTarget?.getAttribute("data-cursor") || "default");
      } else {
        setCursorMode("default");
      }
    };

    const hideCursor = () => {
      setIsVisible(false);
      setCursorMode("default");
    };

    const showCursor = () => {
      if (hasMoved.current) setIsVisible(true);
    };

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);
    document.addEventListener("pointerleave", hideCursor);
    document.addEventListener("pointerenter", showCursor);
    window.addEventListener("blur", hideCursor);
    window.addEventListener("focus", showCursor);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("pointerout", handlePointerOut);
      document.removeEventListener("pointerleave", hideCursor);
      document.removeEventListener("pointerenter", showCursor);
      window.removeEventListener("blur", hideCursor);
      window.removeEventListener("focus", showCursor);
      document.documentElement.classList.remove("has-custom-cursor");
      gsap.killTweensOf(cursor);
      hasMoved.current = false;
    };
  }, []);

  const cursorAppearance = {
    default: "h-1.5 w-1.5 rounded-full bg-[#F5EFE3]",
    brand:
      "h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#DC143C] to-[#003893] shadow-[0_0_12px_rgba(220,20,60,0.28)]",
    nav: "h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#DC143C] to-[#003893]",
    cta: "h-2 w-2 rounded-full bg-[#D6B779]",
  };

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[9999] grid place-items-center transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <span
        className={`block transition-[width,height,border-radius,background-color] duration-300 ${
          cursorAppearance[cursorMode] || cursorAppearance.default
        }`}
      />
    </div>
  );
};

export default CustomCursor;

