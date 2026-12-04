"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cast, teams } from "./cast";
import s from "./home.module.css";

const FLIP_MS = 700;

export default function RoleDraw() {
  const [index, setIndex] = useState<number | null>(null);
  const [flipped, setFlipped] = useState(false);
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const pick = (prev: number | null) => {
    let next = Math.floor(Math.random() * cast.length);
    if (next === prev) next = (next + 1) % cast.length;
    return next;
  };

  const draw = () => {
    if (busy.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!flipped) {
      setIndex(pick(index));
      setFlipped(true);
      return;
    }
    if (reduce) {
      setIndex(pick(index));
      return;
    }
    // Turn face-down first, swap the role while hidden, then reveal.
    busy.current = true;
    setFlipped(false);
    timer.current = setTimeout(() => {
      setIndex((i) => pick(i));
      setFlipped(true);
      busy.current = false;
    }, FLIP_MS);
  };

  const role = index === null ? null : cast[index];
  const team = role ? teams[role.team] : null;

  return (
    <div className={s.drawCol}>
      <div className={s.cardStage}>
        <button
          type="button"
          className={`${s.card} ${flipped ? s.cardFlipped : ""}`}
          onClick={draw}
          aria-label={flipped ? "اسحب كرت تاني" : "اسحب كرتك واعرف دورك"}
          style={{ ["--team" as string]: team?.color ?? "#f0b347" }}
        >
          <span className={`${s.cardFace} ${s.cardBack}`}>
            <Image
              src="/art/card-back.webp"
              alt=""
              fill
              sizes="(max-width: 960px) 240px, 310px"
              priority
            />
          </span>
          <span className={`${s.cardFace} ${s.cardFront}`} aria-hidden={!flipped}>
            <span className={s.cardGlow} />
            {cast.map((r, i) => (
              <span
                key={r.id}
                className={`${s.cardArt} ${i === index ? s.cardArtOn : ""}`}
              >
                <Image src={r.image} alt="" fill sizes="310px" />
              </span>
            ))}
            <span className={s.cardText}>
              <span className={s.cardYou}>دورك</span>
              <span className={s.cardName}>{role?.name ?? ""}</span>
              <span className={s.cardLine}>{role?.line ?? ""}</span>
            </span>
          </span>
        </button>
      </div>

      <button type="button" className={s.drawBtn} onClick={draw}>
        {flipped ? "اسحب كرت تاني" : "اسحب كرتك"}
      </button>

      <p className={s.srOnly} aria-live="polite">
        {flipped && role ? `دورك: ${role.name}. ${role.line}` : ""}
      </p>
    </div>
  );
}
