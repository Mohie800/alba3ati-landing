"use client";

import type { ReactNode } from "react";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "./storeLinks";

/** One download button: Google Play by default, the App Store on iPhone. */
export default function DownloadLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href={GOOGLE_PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) e.currentTarget.href = APP_STORE_URL;
      }}
    >
      {children}
    </a>
  );
}
