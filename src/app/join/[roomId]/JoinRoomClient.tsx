"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { GOOGLE_PLAY_URL } from "@/components/home/Site";
import home from "@/components/home/home.module.css";
import d from "@/components/docs/docs.module.css";

const DEEP_LINK_SCHEME = "alba3ati";
const ANDROID_PACKAGE = "com.alba3ati.app";

function openApp(roomId: string) {
  const isAndroid = /Android/i.test(navigator.userAgent);
  window.location.href = isAndroid
    ? `intent://join/${roomId}#Intent;scheme=${DEEP_LINK_SCHEME};package=${ANDROID_PACKAGE};end`
    : `${DEEP_LINK_SCHEME}://join/${roomId}`;
}

export default function JoinRoomClient({ roomId }: { roomId: string }) {
  const [opening, setOpening] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // navigator is client-only, so platform checks wait for mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsIOS(/iPhone|iPad|iPod/i.test(navigator.userAgent));
    openApp(roomId);
    const timer = setTimeout(() => setOpening(false), 1500);
    return () => clearTimeout(timer);
  }, [roomId]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      setCopied(true);
    } catch {
      // The code stays on screen to copy by hand.
    }
  };

  return (
    <main className={home.page} dir="rtl">
      <section className={d.join}>
        <div className={d.joinArt}>
          <Image src="/art/village-night.webp" alt="" fill priority sizes="100vw" />
        </div>
        <div className={d.joinShade} />

        <Link href="/" className={`${home.brand} ${d.joinBrand}`}>
          <Image src="/icon1.png" alt="" width={40} height={40} />
          البعاتي
        </Link>

        <div className={d.joinCard}>
          <h1 className={d.joinTitle}>الغرفة مستنياك</h1>

          <button type="button" className={d.code} onClick={copy} aria-label={`انسخ كود الغرفة ${roomId}`}>
            <span className={d.codeText}>{roomId}</span>
            <span className={d.codeCopy}>{copied ? "اتنسخ" : "انسخ الكود"}</span>
          </button>

          <button type="button" className={d.openBtn} onClick={() => openApp(roomId)}>
            ادخل الغرفة
          </button>
          <p className={d.joinStatus} role="status">
            {opening ? "بنفتح ليك اللعبة..." : ""}
          </p>

          <div className={d.joinNew}>
            {isIOS ? (
              <p>نسخة iPhone قريباً. حالياً اللعبة على Android بس.</p>
            ) : (
              <>
                <p>
                  ما عندك اللعبة؟ <a href={GOOGLE_PLAY_URL}>نزّلها مجاناً من Google Play</a>
                </p>
                <p>وبعدها افتحها، اختار «انضم بكود»، واكتب الكود الفوق.</p>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
