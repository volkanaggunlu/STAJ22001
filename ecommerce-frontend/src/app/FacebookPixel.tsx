"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useState } from "react";
import { pageview } from "@/lib/fpixel";
import { META_PIXEL_ID } from "@/lib/client-constants";

export const usePixel = () => {
  const [loaded, setLoaded] = useState(false);

  return { loaded, setLoaded };
}

const FacebookPixel = () => {
  const { loaded, setLoaded } = usePixel();
  const pathname = usePathname();

  useEffect(() => {
    if (!loaded) return;

    pageview();
  }, [pathname, loaded]);

  return (
    <div>
      <Script
        id="fb-pixel"
        src="/scripts/pixel.js"
        strategy="afterInteractive"
        onLoad={() => setLoaded(true)}
        data-pixel-id={META_PIXEL_ID}
      />
    </div>
  );
};

export default FacebookPixel;