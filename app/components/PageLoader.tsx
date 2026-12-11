"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function PageLoader() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(!isAdmin);

  useEffect(() => {
    if (isAdmin) {
      setVisible(false);
      return;
    }
    let minTimer = 0;
    let hideTimer = 0;

    minTimer = window.setTimeout(() => {
      setFading(true);
      hideTimer = window.setTimeout(() => {
        setVisible(false);
      }, 300);
    }, 450);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(hideTimer);
    };
  }, [isAdmin]);

  if (isAdmin || !visible) return null;

  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-300 ease-out ${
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
