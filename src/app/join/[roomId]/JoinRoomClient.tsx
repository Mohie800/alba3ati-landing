"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { GOOGLE_PLAY_URL } from "@/components/home/Site";
import home from "@/components/home/home.module.css";
import d from "@/components/docs/docs.module.css";

const DEEP_LINK_SCHEME = "alba3ati";
const ANDROID_PACKAGE = "com.alba3ati.app";
const ROOM_ID_REGEX = /^[a-z0-9]{7}$/i;

function openApp(roomId: string) {
  const isAndroid = /Android/i.test(navigator.userAgent);
  window.location.href = isAndroid
    ? `intent://join/${roomId}#Intent;scheme=${DEEP_LINK_SCHEME};package=${ANDROID_PACKAGE};end`
    : `${DEEP_LINK_SCHEME}://join/${roomId}`;
}

export default function JoinRoomClient({ roomId }: { roomId: string }) {
  const isValidRoom = ROOM_ID_REGEX.test(roomId);
  const [status, setStatus] = useState<"trying" | "fallback">(isValidRoom ? "trying" : "fallback");
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // navigator is client-only, so platform checks wait for mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsIOS(/iPhone|iPad|iPod/i.test(navigator.userAgent));
    if (!isValidRoom) return;
    openApp(roomId);
    const timer = setTimeout(() => setStatus("fallback"), 1500);
    return () => clearTimeout(timer);
  }, [roomId, isValidRoom]);

  return (
    <main className={home.page} dir="rtl">
      <section className={d.join}>
        <div className={d.joinArt}>
          <Image src="/art/bg-majlis.webp" alt="" fill priority sizes="100vw" />
        </div>
        <div className={d.joinShade} />

        <div className={d.joinCard}>
          <Link href="/" className={home.brand} style={{ justifyContent: "center", marginBottom: 32 }}>
            <Image src="/icon1.png" alt="" width={44} height={44} />
            البعاتي
          </Link>

          {status === "trying" ? (
            <div role="status">
              <div className={d.spinner} />
              <p className={d.joinText}>بنفتح التطبيق...</p>
            </div>
          ) : (
            <>
              <h1 className={d.joinTitle}>صاحبك عازمك على لعبة</h1>
              <p className={d.joinText}>
                {isValidRoom
                  ? "افتح التطبيق وادخل الغرفة بالكود دا."
                  : "الرابط دا ما صاح. اطلب من صاحبك يرسل الرابط تاني."}
              </p>
              {isValidRoom && <p className={d.code}>{roomId}</p>}

              <div className={d.joinActions}>
                {isValidRoom && (
                  <button type="button" className={d.openBtn} onClick={() => openApp(roomId)}>
                    افتح التطبيق
                  </button>
                )}
                {isIOS ? (
                  <p className={d.joinText} style={{ margin: 0 }}>
                    نسخة iPhone قريباً. حالياً اللعبة على Android بس.
                  </p>
                ) : (
                  <a className={d.storeLink} href={GOOGLE_PLAY_URL}>
                    ما عندك التطبيق؟ حمّلو مجاناً من Google Play
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
