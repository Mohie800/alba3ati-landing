"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import home from "@/components/home/home.module.css";
import h from "./hella.module.css";

export default function Nugara() {
  const sound = useRef<HTMLAudioElement | null>(null);
  const [hits, setHits] = useState(0);

  const hit = () => {
    sound.current ??= new Audio("/hella/nugara.m4a");
    sound.current.currentTime = 0;
    sound.current.play().catch(() => {});
    setHits((n) => n + 1);
  };

  return (
    <section className={h.drum} aria-labelledby="drum-title">
      <div key={hits} className={h.drumArt} data-hit={hits > 0 || undefined}>
        <Image src="/hella/splash-drum.webp" alt="" fill sizes="100vw" />
      </div>
      <div className={h.drumShade} />
      <div className={`${home.wrap} ${h.drumInner}`}>
        <div className={h.drumText}>
          <h2 id="drum-title" className={home.sectionTitle}>
            شاكّي في زول؟ اضرب النقارة
          </h2>
          <p>
            عندك ضربة واحدة في اللعبة، والحلة كلها بتتلم في الديوان. كل زول بيقول كان وين
            وشاف منو، بالصوت المباشر.
          </p>
          <p>وبعد التصويت بتشوفوا منو صوّت لمنو، يعني البعاتي ما عندو محل يندس فيهو.</p>
          <button type="button" className={h.mainBtn} onClick={hit}>
            اضرب النقارة
          </button>
        </div>
      </div>
    </section>
  );
}
