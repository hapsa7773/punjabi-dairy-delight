
"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const key = "punjabi-dairy-loader-shown";

    const navigation = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming;

    const isRefresh = navigation?.type === "reload";
    const alreadyShown = sessionStorage.getItem(key);

    if (!alreadyShown || isRefresh) {
      setVisible(true);
      sessionStorage.setItem(key, "true");

      const timer = window.setTimeout(() => {
        setVisible(false);
      }, 13000);

      return () => window.clearTimeout(timer);
    }

    setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-white">
      <iframe
        src="/punjabi-loader.html"
        title="Punjab Dairy Delight Loader"
        className="h-full w-full border-0"
      />
    </div>
  );
}
