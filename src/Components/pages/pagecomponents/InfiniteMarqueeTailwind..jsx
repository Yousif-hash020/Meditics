import React, { useEffect, useRef } from "react";

function getClientX(e) {
  if (!e) return 0;
  if (typeof e.clientX === "number") return e.clientX;
  if (e.touches?.[0]?.clientX != null) return e.touches[0].clientX;
  if (e.changedTouches?.[0]?.clientX != null) return e.changedTouches[0].clientX;
  const ne = e.nativeEvent || e;
  if (!ne) return 0;
  if (typeof ne.clientX === "number") return ne.clientX;
  if (ne.touches?.[0]?.clientX != null) return ne.touches[0].clientX;
  if (ne.changedTouches?.[0]?.clientX != null) return ne.changedTouches[0].clientX;
  return 0;
}

export default function InfiniteMarqueeTailwind({
  items = ["DERMATOLOGY",  "ORTHOPEDICS",   "DERMATOLOGY", "ORTHOPEDICS",  "NEUROLOGY"],
  speed = 80,
  height = "h-[108px]",
}) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  const repeatedItems = [...items, ...items];

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;

    if (container.scrollLeft === 0) container.scrollLeft = 1;

    function ensureScrollReset() {
      const half = content.scrollWidth / 2;
      if (container.scrollLeft >= half) {
        container.scrollLeft = container.scrollLeft - half;
      }
    }

    function step(time) {
      if (lastTimeRef.current == null) lastTimeRef.current = time;
      const dt = time - lastTimeRef.current;
      lastTimeRef.current = time;

      if (!isPausedRef.current && !isDraggingRef.current) {
        const distance = (speed * dt) / 1000;
        container.scrollLeft = container.scrollLeft + distance;
        ensureScrollReset();
      }

      rafRef.current = requestAnimationFrame(step);
    }

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTimeRef.current = null;
    };
  }, [speed, items]);

  function handlePointerEnter() {
    isPausedRef.current = true;
  }
  function handlePointerLeave() {
    if (!isDraggingRef.current) isPausedRef.current = false;
  }
  function handlePointerDown(e) {
    const container = containerRef.current;
    if (!container) return;
    isDraggingRef.current = true;
    isPausedRef.current = true;
    dragStartXRef.current = getClientX(e) || 0;
    dragStartScrollRef.current = container.scrollLeft;
  }
  function handlePointerMove(e) {
    if (!isDraggingRef.current) return;
    const container = containerRef.current;
    if (!container) return;
    const currentX = getClientX(e) || 0;
    const dx = dragStartXRef.current - currentX;
    container.scrollLeft = dragStartScrollRef.current + dx;
    const content = contentRef.current;
    if (content) {
      const half = content.scrollWidth / 2;
      if (container.scrollLeft >= half) {
        container.scrollLeft = container.scrollLeft - half;
        dragStartScrollRef.current = dragStartScrollRef.current - half;
      } else if (container.scrollLeft <= 0) {
        container.scrollLeft = container.scrollLeft + half;
        dragStartScrollRef.current = dragStartScrollRef.current + half;
      }
    }
  }
  function handlePointerUp() {
    isDraggingRef.current = false;
    setTimeout(() => {
      if (!isDraggingRef.current) isPausedRef.current = false;
    }, 150);
  }

  return (
    <div className={`relative ${height} w-full bg-[#DBE9A1]`}>
      <div
        ref={containerRef}
        className="w-full h-full overflow-hidden whitespace-nowrap flex items-center cursor-grab"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div ref={contentRef} className="flex items-center justify-center">
          {repeatedItems.map((text, idx) => (
            <div
              key={`${text}-${idx}`}
              className="flex items-center px-4 md:px-4 select-none text-black"
            >
              <div className="text-4xl md:text-4xl font-bold">{text}</div>
              <div className="ml-2 mb-3 text-5xl md:text-5xl font-extrabold">+</div>
            </div>
          ))}
        </div>
      </div>
    
    </div>
  );
}
