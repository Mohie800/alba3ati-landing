"use client";

import { useState } from "react";
import Image from "next/image";
import home from "@/components/home/home.module.css";
import h from "./hella.module.css";

// x/y in map tiles (96x72), from the game's map; tasks are the mini-games' own.
const PLACES = [
  { id: "dunki", name: "الدونكي", x: 75.5, y: 37.5, task: "اسحب يد الطلمبة لحدي ما الجركانة تتملّى." },
  { id: "mill", name: "الطاحونة", x: 14.5, y: 11, task: "ودّي جوال العيش للقادوس، وبعدين لِف العجلة." },
  { id: "souq", name: "السوق", x: 62.5, y: 10.5, task: "رتّب البضاعة في مكانها في الرفوف." },
  { id: "zariba", name: "الزريبة", x: 12.5, y: 34, task: "دخّل الغنم جوّه الزريبة." },
  { id: "khalwa", name: "الخلوة", x: 43.5, y: 58, task: "رتّب الألواح في الحامل." },
  { id: "graves", name: "المقابر", x: 11.5, y: 60.5, task: "ولّع الفانوس بالكبريتة. وبسرعة، الحتة دي مقطوعة." },
  { id: "mashra3", name: "المشرع", x: 87.5, y: 24.5, task: "لِف الحبل على الخشبة مرتين عشان تربط المركب." },
];

export default function VillageMap() {
  const [id, setId] = useState("souq");
  const place = PLACES.find((p) => p.id === id)!;

  return (
    <section className={h.map} aria-labelledby="map-title">
      <div className={home.wrap}>
        <div className={h.mapHead}>
          <h2 id="map-title" className={home.sectionTitle}>
            الحلة كلها قدامك
          </h2>
          <p className={h.mapLead}>
            7 محلات فيها شغل، وكل زول بيطلع ليهو 3 منها وشغلة طويلة. اضغط على المحل وشوف الشغل فيهو شنو.
          </p>
        </div>

        <div className={h.mapGrid}>
          <div className={h.mapPicture}>
            <Image src="/hella/village.webp" alt="خريطة الحلة من فوق: الديوان في النص، والسوق والنيل على اليمين" fill sizes="(max-width: 960px) 100vw, 800px" />
            {PLACES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={h.pin}
                style={{ left: `${(p.x / 96) * 100}%`, top: `${(p.y / 72) * 100}%` }}
                aria-pressed={p.id === id}
                aria-label={p.name}
                onClick={() => setId(p.id)}
              >
                <Image src={`/hella/icon-${p.id}.webp`} alt="" width={64} height={64} />
              </button>
            ))}
          </div>

          <div className={h.placeCard} aria-live="polite">
            <div className={h.placeArt}>
              {PLACES.map((p) => (
                <Image
                  key={p.id}
                  src={`/hella/mg-${p.id}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 960px) 40vw, 340px"
                  data-on={p.id === id || undefined}
                />
              ))}
            </div>
            <div>
              <h3 className={h.placeName}>{place.name}</h3>
              <p className={h.placeTask}>{place.task}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
