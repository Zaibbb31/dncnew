"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function PageLoader() {
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let minTimer = 0;
    let hideTimer = 0;
    let minElapsed = false;
    let pageLoaded = document.readyState === "complete";

    const tryDismiss = () => {
      if (!minElapsed || !pageLoaded) return;
      setFading(true);
      hideTimer = window.setTimeout(() => {
        setVisible(false);
      }, 450);
    };

    minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryDismiss();
    }, 1400);

    const onLoad = () => {
      pageLoaded = true;
      tryDismiss();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-500 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <Image
        src="/Loading.gif"
        alt="Loading DesignnCode Studio"
        width={200}
        height={200}
        unoptimized
        loading="eager"
        className="h-40 w-40 object-contain sm:h-[200px] sm:w-[200px]"
      />
    </div>
  );
}
