import React, { useEffect, useRef, useState } from "react";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const mousePos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  const [hovered, setHovered] = useState(false);

  const DOT_SIZE = 8;
  const RING_SIZE = 32;
  const HOVER_RING_SIZE = 56;

  useEffect(() => {
    const onMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      mousePos.current = { x, y };

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x - DOT_SIZE / 2}px, ${y - DOT_SIZE / 2}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${x - (hovered ? HOVER_RING_SIZE / 2 : RING_SIZE / 2)}px, ${y - (hovered ? HOVER_RING_SIZE / 2 : RING_SIZE / 2)}px, 0)`;
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.style.cursor === "pointer" ||
        target.getAttribute("role") === "button"
      ) {
        setHovered(true);
      }
    };

    const onMouseOut = () => setHovered(false);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mouseout", onMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mouseout", onMouseOut);
    };
  }, [hovered]);

  return (
    <>
      <style>{`body, * { cursor: none !important; }`}</style>

      {/* Green ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: hovered ? HOVER_RING_SIZE : RING_SIZE,
          height: hovered ? HOVER_RING_SIZE : RING_SIZE,
          borderRadius: "50%",
          border: `2.5px solid #00a000`,
          backgroundColor: hovered ? "rgba(0, 160, 0, 0.25)" : "transparent",
          pointerEvents: "none",
          zIndex: 1000,
          opacity: 1,
          transform: `translate3d(-${hovered ? HOVER_RING_SIZE / 2 : RING_SIZE / 2}px, -${hovered ? HOVER_RING_SIZE / 2 : RING_SIZE / 2}px, 0)`,
          transition: "width 0s, height 0s, background-color 0.15s ease, border-color 0.15s ease, transform 0s",
        }}
      />

      {/* Black dot */}
      {!hovered && (
        <div
          ref={dotRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: DOT_SIZE,
            height: DOT_SIZE,
            borderRadius: "50%",
            backgroundColor: "black",
            pointerEvents: "none",
            zIndex: 1002,
            transform: `translate3d(-${DOT_SIZE / 2}px, -${DOT_SIZE / 2}px, 0)`,
            transition: "opacity 0.15s ease",
          }}
        />
      )}
    </>
  );
};

export default CustomCursor;
