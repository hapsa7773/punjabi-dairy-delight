
"use client";

import { useEffect, useRef, useState } from "react";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    let poll: ReturnType<typeof setInterval> | undefined;

    const finishLoader = () => {
      setVisible(false);
    };

    const checkLoader = () => {
      try {
        const loader =
          iframeRef.current?.contentDocument?.getElementById("loader");

        if (loader?.classList.contains("done")) {
          if (poll) clearInterval(poll);
          finishLoader();
        }
      } catch {
        // Fallback handles loading errors.
      }
    };

    const startChecking = () => {
      if (poll) clearInterval(poll);
      checkLoader();
      poll = setInterval(checkLoader, 150);
    };

    const fallback = setTimeout(finishLoader, 13000);

    const iframe = iframeRef.current;
    iframe?.addEventListener("load", startChecking);

    return () => {
      if (poll) clearInterval(poll);
      clearTimeout(fallback);
      iframe?.removeEventListener("load", startChecking);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[99999] h-screen w-screen bg-[#EAF3FF]">
      <iframe
        ref={iframeRef}
        src="/punjabi-loader.html"
        title="Punjab Dairy Delight Loading Animation"
        className="h-full w-full border-0"
      />
    </div>
  );
}
