// Inspired by Cnippet Scroll Progress on 21st.dev; uses a frame-coalesced native tracker.
import { useEffect, useRef } from "react";

export default function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = available > 0 ? Math.max(0, Math.min(1, window.scrollY / available)) : 0;
      if (bar.current) bar.current.style.transform = "scaleX(" + fraction + ")";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={bar} className="reading-progress" aria-hidden="true" style={{ transform: "scaleX(0)" }} />;
}
