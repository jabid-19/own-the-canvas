import React, { Suspense, useEffect, useRef, useState } from "react";

/** Mounts its children only while on screen: many effects don't pause themselves when scrolled away. Size it with CSS. */
export function InView({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ref.current || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      setShown(entries[entries.length - 1].isIntersecting);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return <div ref={ref} className={className}>{shown && <Suspense fallback={null}>{children}</Suspense>}</div>;
}
