import { useLayoutEffect, useRef, useState } from "react";
import { beforeLayerStyle, isQuad, quadLayerStyle, type PhotoAlign } from "../lib/photo-align";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** Where the edit sits inside the original, when the edit is cropped or turned. */
  align?: PhotoAlign | undefined;
}

/**
 * Draggable before/after comparison. The "after" image defines the box size;
 * the "before" image is layered on top and revealed from the left via clip-path
 * so both versions render at identical dimensions. Drag anywhere on the image.
 * When the edit is a crop of the original, `align` scales and shifts the original
 * so the same features sit under each other (see src/lib/photo-align.ts).
 * Keyboard: it is a slider (arrows, Page Up/Down, Home, End). Touch drags stay
 * inside it, so they don't reach the lightbox's swipe-to-next-photo handler.
 */
const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc,
  afterSrc,
  beforeLabel = "Original",
  afterLabel = "Edited",
  align,
}) => {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  // A perspective quad is warped in pixels, so it needs the box size.
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const quad = isQuad(align) ? align.quad : null;
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!quad || !el) return;
    const measure = (): void => {
      const { width, height } = el.getBoundingClientRect();
      setBox((prev) => (prev?.w === width && prev.h === height ? prev : { w: width, h: height }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, [quad]);

  const setFromClientX = (clientX: number): void => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  };

  const onPointerDown = (e: React.PointerEvent): void => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent): void => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const stopDrag = (): void => {
    dragging.current = false;
  };
  const onKeyDown = (e: React.KeyboardEvent): void => {
    const steps: Record<string, number> = {
      ArrowLeft: -2,
      ArrowDown: -2,
      ArrowRight: 2,
      ArrowUp: 2,
      PageDown: -10,
      PageUp: 10,
    };
    let next: number | null = null;
    if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 100;
    else if (e.key in steps) next = pos + (steps[e.key] ?? 0);
    if (next === null) return;
    // Keep the lightbox's own arrow keys (previous/next photo) out of it.
    e.preventDefault();
    e.stopPropagation();
    setPos(Math.max(0, Math.min(100, next)));
  };
  const stopTouch = (e: React.TouchEvent): void => {
    e.stopPropagation();
  };
  const layerStyle = quad
    ? box
      ? quadLayerStyle(quad, box.w, box.h)
      : { visibility: "hidden" as const }
    : beforeLayerStyle(isQuad(align) ? undefined : align);
  const rounded = Math.round(pos);

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Compare ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={rounded}
      aria-valuetext={`${rounded}% ${beforeLabel.toLowerCase()}`}
      aria-orientation="horizontal"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onKeyDown={onKeyDown}
      onTouchStart={stopTouch}
      onTouchMove={stopTouch}
      onTouchEnd={stopTouch}
      className="relative inline-block select-none touch-none cursor-ew-resize rounded shadow-2xl overflow-hidden
        focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
    >
      {/* After image defines the rendered box */}
      <img
        src={afterSrc}
        alt={afterLabel}
        draggable={false}
        className="block max-h-[80vh] max-w-full w-auto"
      />
      {/* Before image, revealed from the left edge to `pos`% */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={beforeLabel}
          draggable={false}
          className="absolute max-w-none"
          style={layerStyle}
        />
      </div>

      {/* Divider + handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-[0_0_6px_rgba(0,0,0,0.6)] pointer-events-none -translate-x-1/2"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 shadow-lg flex items-center justify-center text-black text-xs font-bold">
          ‹›
        </div>
      </div>

      {/* Labels */}
      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-monospace uppercase tracking-wider pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-monospace uppercase tracking-wider pointer-events-none">
        {afterLabel}
      </span>
    </div>
  );
};

export default BeforeAfterSlider;
