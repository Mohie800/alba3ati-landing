"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GOOGLE_PLAY_URL, StoreRow } from "@/components/home/Site";
import { VICTIM, createVillage, type DemoState, type Suspect, type Village } from "./engine";
import h from "./hella.module.css";

const IDLE: DemoState = { phase: "idle", done: 0, place: "", suspect: null, killer: "" };
const MOVE_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD"];

function task(s: DemoState) {
  switch (s.phase) {
    case "chore":
      return `عندك شغل في ${s.place}. اضغط على الأرض وامشي مع السهم.`;
    case "working":
      return `شغّال في ${s.place}...`;
    case "search":
      return `خلّصتو. شغلك الجاي في ${s.place}، وخلي بالك في الدرب.`;
    case "trail":
      return s.suspect
        ? `الأثر وقف عند ${s.suspect}. اضغط بلّغ!`
        : `لقيت جثة ${VICTIM}! تابع الأثر الأحمر واعرف وقف عند منو.`;
    default:
      return "";
  }
}

export default function VillageHero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const village = useRef<Village | null>(null);
  const wanted = useRef(false);
  const [ready, setReady] = useState(false);
  const [suspects, setSuspects] = useState<Suspect[]>([]);
  const [state, setState] = useState<DemoState>(IDLE);
  const playing = state.phase !== "idle";
  const walking = ["chore", "working", "search", "trail"].includes(state.phase);

  useEffect(() => {
    let gone = false;
    let io: IntersectionObserver | null = null;
    const el = canvas.current!;
    createVillage(el, {
      still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      font: getComputedStyle(el).fontFamily,
      onState: setState,
    })
      .then((v) => {
        if (gone) return v.destroy();
        village.current = v;
        setSuspects(v.suspects);
        setReady(true);
        io = new IntersectionObserver(([e]) => v.run(e.isIntersecting));
        io.observe(el);
        if (wanted.current) v.play();
      })
      .catch(() => {}); // the still picture stays
    return () => {
      gone = true;
      io?.disconnect();
      village.current?.destroy();
      village.current = null;
    };
  }, []);

  useEffect(() => {
    if (!walking) return;
    const on = (e: KeyboardEvent) => {
      if (!MOVE_KEYS.includes(e.code) || e.ctrlKey || e.metaKey || e.altKey) return;
      const r = root.current!.getBoundingClientRect();
      if (e.type === "keydown" && r.bottom < window.innerHeight * 0.5) return;
      if (e.type === "keydown") e.preventDefault();
      village.current?.key(e.code, e.type === "keydown");
    };
    const v = village.current;
    const release = () => MOVE_KEYS.forEach((k) => v?.key(k, false));
    window.addEventListener("keydown", on);
    window.addEventListener("keyup", on);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("keydown", on);
      window.removeEventListener("keyup", on);
      window.removeEventListener("blur", release);
      release();
    };
  }, [walking]);

  const play = () => {
    wanted.current = true;
    root.current?.scrollIntoView({ block: "start" });
    village.current?.play();
  };

  return (
    <section ref={root} className={h.hero} data-playing={playing || undefined}>
      <Image className={h.poster} src="/hella/poster.webp" alt="" fill priority sizes="100vw" />
      <canvas
        ref={canvas}
        className={h.canvas}
        data-ready={ready || undefined}
        aria-hidden="true"
        onClick={(e) => (playing ? village.current?.walkTo(e.clientX, e.clientY) : play())}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" && e.buttons === 1) village.current?.walkTo(e.clientX, e.clientY, false);
        }}
      />
      <div className={h.heroShade} />

      <div className={h.heroCopy} inert={playing}>
        <h1 className={h.heroTitle}>البعاتي ماشي جنبك</h1>
        <p className={h.heroText}>
          دي الحلة، الطور الجديد في لعبة البعاتي. لِف فيها بالليل مع أصحابك، خلّص
          شغلك، واكشف البعاتي قبل ما يلقاك براك.
        </p>
        <StoreRow />
        <button type="button" className={h.tryBtn} onClick={play}>
          جرّب تلِف في الحلة هنا
        </button>
      </div>

      {playing && (
        <div className={h.hud}>
          <div className={h.hudTop}>
            <button type="button" className={h.quit} onClick={() => village.current?.stop()}>
              خروج
            </button>
            {walking && (
              <p className={h.task} role="status">
                {task(state)}
              </p>
            )}
          </div>

          {walking && (
            <button
              type="button"
              className={h.report}
              disabled={state.phase !== "trail"}
              onClick={() => village.current?.report()}
            >
              <Image src="/hella/btn-report.webp" alt="" width={64} height={64} />
              بلّغ
            </button>
          )}

          {state.phase === "role" && (
            <div className={h.scene} role="status">
              <div className={h.roleArt}>
                <Image src="/roles/RoleJenabu.png" alt="" fill sizes="260px" />
              </div>
              <p className={h.sceneSmall}>إنت</p>
              <p className={h.sceneTitle}>جنابو</p>
              <p className={h.sceneText}>مع أهل الحلة، وبتشوف أثر رجلين البعاتي بعد ما يجغم.</p>
            </div>
          )}

          {state.phase === "meeting" && (
            <div className={h.scene} role="status">
              <div className={h.sceneArt}>
                <Image src="/hella/splash-report.webp" alt="" fill sizes="(max-width: 700px) 100vw, 700px" />
              </div>
              <p className={h.sceneTitle}>
                جثة {VICTIM} في {state.place}
              </p>
              <p className={h.sceneText}>الكل للديوان، النقاش بيبدأ هسه.</p>
            </div>
          )}

          {state.phase === "vote" && (
            <div className={h.scene}>
              <h2 className={h.sceneTitle}>منو البعاتي؟</h2>
              <p className={h.sceneText}>صوّت لزول واحد.</p>
              <div className={h.suspects}>
                {suspects.map((x) => (
                  <button key={x.name} type="button" className={h.suspect} onClick={() => village.current?.vote(x.name)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={x.portrait} alt="" />
                    {x.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(state.phase === "won" || state.phase === "lost") && (
            <div className={h.scene} role="status">
              <div className={h.sceneArt}>
                <Image
                  src={state.phase === "won" ? "/art/win-villagers.webp" : "/hella/splash-killed.webp"}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 100vw, 700px"
                />
              </div>
              <p className={h.sceneTitle}>
                {state.phase === "won" ? `صاح، ${state.killer} طلع البعاتي` : `غلط، البعاتي كان ${state.killer}`}
              </p>
              <p className={h.sceneText}>
                {state.phase === "won"
                  ? "في اللعبة الحقيقية المتهم بيرد عليك بالصوت، وبيكذب كمان."
                  : "طلّعتوا بريء، والبعاتي لسه ماشي في الحلة. تابع الأثر لآخرو."}
              </p>
              <div className={h.sceneActions}>
                <a className={h.mainBtn} href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
                  العبها مع أصحابك
                </a>
                <button type="button" className={h.ghostBtn} onClick={play}>
                  العب تاني
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
