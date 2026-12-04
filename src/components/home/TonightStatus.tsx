"use client";

import { useEffect, useState } from "react";
import s from "./home.module.css";

// Peak online hours in Khartoum (UTC+2, no DST); same window as the app's PeakHoursHint.
const START_H = 20;
const END_H = 23;
const KHARTOUM_OFFSET_MIN = 120;

type Status = { live: boolean; main: string; sub: string };

const count = (n: number, one: string, two: string, few: string, many: string) =>
  n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`;
const hoursWord = (n: number) => count(n, "ساعة", "ساعتين", "ساعات", "ساعة");
const minutesWord = (n: number) => count(n, "دقيقة", "دقيقتين", "دقايق", "دقيقة");

function clock(hour24: number, minute: number) {
  const h = hour24 % 12 || 12;
  const m = minute ? `:${String(minute).padStart(2, "0")}` : "";
  return `${h}${m} ${hour24 < 12 ? "صباحاً" : "مساءً"}`;
}

function compute(now: Date): Status {
  const kMin = (now.getUTCHours() * 60 + now.getUTCMinutes() + KHARTOUM_OFFSET_MIN) % 1440;
  const start = START_H * 60;
  const end = END_H * 60;

  // Where 8pm Khartoum lands on the visitor's clock, if they're elsewhere.
  const localOffset = -now.getTimezoneOffset();
  let localNote = "";
  if (localOffset !== KHARTOUM_OFFSET_MIN) {
    const localStart = (((start - KHARTOUM_OFFSET_MIN + localOffset) % 1440) + 1440) % 1440;
    localNote = `يعني ${clock(Math.floor(localStart / 60), localStart % 60)} بتوقيتك`;
  }

  if (kMin >= start && kMin < end) {
    const left = end - kMin;
    const h = Math.floor(left / 60);
    const m = left % 60;
    const rest = h ? `${hoursWord(h)}${m ? ` و${minutesWord(m)}` : ""}` : minutesWord(m);
    return { live: true, main: "هسه وقت اللعب", sub: `فاضل ${rest} على نهاية السهرة` };
  }

  const until = (start - kMin + 1440) % 1440;
  const h = Math.floor(until / 60);
  const m = until % 60;
  const main = h
    ? `السهرة الجاية بعد ${hoursWord(h)}${m ? ` و${minutesWord(m)}` : ""}`
    : `السهرة بتبدأ بعد ${minutesWord(m)}`;
  return { live: false, main, sub: localNote || "الساعة 8 مساءً بتوقيت السودان" };
}

export default function TonightStatus() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const tick = () => setStatus(compute(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={s.tonightStatus}>
      {status && (
        <>
          <span className={s.statusMain}>
            {status.live && <span className={s.liveDot} />}
            {status.main}
          </span>
          <span className={s.statusSub}>{status.sub}</span>
        </>
      )}
    </div>
  );
}
