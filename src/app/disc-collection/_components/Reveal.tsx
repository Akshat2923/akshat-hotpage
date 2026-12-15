"use client";

//
//  Reveal.tsx
//  Marks a block `is-in` the first time it comes into view, and never again. Things
//  inside with `dc-rv` fade up once; the capture scan plays once. No scroll listener,
//  nothing read from the window, so nothing to jitter while a phone's toolbar moves.
//

import * as React from "react";

export function Reveal({
  children,
  className = "",
  margin = "0px 0px -12% 0px",
  now = false,
}: {
  children: React.ReactNode;
  className?: string;
  margin?: string;
  /** There from the first paint, before any script: the top of the page. */
  now?: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [shown, setShown] = React.useState(now);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: margin, threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);

  return (
    <div ref={ref} data-reveal className={`${className} ${shown ? "is-in" : ""}`}>
      {children}
    </div>
  );
}
