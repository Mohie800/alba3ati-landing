"use client";

import { useState } from "react";
import Image from "next/image";
import home from "@/components/home/home.module.css";
import h from "./hella.module.css";

const MIN = 5;
const MAX = 12;
// Mirrors ba3atiCountFor / specialsFor in the backend's hella rules.
const ba3atiFor = (n: number) => (n >= 12 ? 3 : n >= 8 ? 2 : 1);
const BA3ATI_SPOTS = [2, 6, 10]; // where they stand in the line

const ba3atiText = ["", "بعاتي واحد", "2 بعاعيت", "3 بعاعيت"];

export default function Headcount() {
  const [n, setN] = useState(8);
  const bad = ba3atiFor(n);
  const roles = [
    { name: "أهل الحلة", on: true, from: "", body: "بيخلّصوا الشغل، ويفتحوا عيونهم." },
    { name: "جنابو", on: n >= 6, from: "من 6 لاعبين", body: "بيشوف أثر رجلين البعاتي بعد ما يجغم." },
    { name: "العمدة", on: n >= 7, from: "من 7 لاعبين", body: "بيحمي زول واحد، مرة واحدة في اللعبة." },
    { name: "البعاتي", on: true, from: "", body: "بيجغم، وبيطفي الفوانيس، وبيعمل نفسو شغّال." },
  ];

  return (
    <section className={h.count} aria-labelledby="count-title">
      <div className={home.wrap}>
        <div className={h.countHead}>
          <h2 id="count-title" className={home.sectionTitle}>
            الليلة إنتو كم؟
          </h2>
          <div className={h.stepper}>
            <button type="button" onClick={() => setN(n - 1)} disabled={n === MIN} aria-label="نقّص لاعب">
              −
            </button>
            <output aria-live="polite">{n} {n > 10 ? "لاعب" : "لاعبين"}</output>
            <button type="button" onClick={() => setN(n + 1)} disabled={n === MAX} aria-label="زيد لاعب">
              +
            </button>
          </div>
        </div>

        <div className={h.folk} aria-hidden="true">
          {Array.from({ length: MAX }, (_, i) => (
            <span key={i} data-off={i >= n || undefined} data-bad={(i < n && BA3ATI_SPOTS.indexOf(i) >= 0 && BA3ATI_SPOTS.indexOf(i) < bad) || undefined}>
              <Image src={`/hella/folk-${i}.webp`} alt="" width={90} height={190} />
            </span>
          ))}
        </div>
        <p className={h.countLine}>
          فيكم <strong>{ba3atiText[bad]}</strong>، والباقين ما عارفين منو.
        </p>

        <ul className={h.roles}>
          {roles.map((r) => (
            <li key={r.name} data-off={!r.on || undefined}>
              <h3>{r.name}</h3>
              <p>{r.on ? r.body : `بيدخل ${r.from}.`}</p>
            </li>
          ))}
        </ul>
        <p className={h.wins}>
          أهل الحلة بيفوزوا لو خلّصوا الشغل كلو أو طلّعوا البعاعيت. والبعاعيت بيفوزوا لو بقوا قدر
          الباقين.
        </p>
      </div>
    </section>
  );
}
