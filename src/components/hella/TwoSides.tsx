"use client";

import { useState } from "react";
import Image from "next/image";
import home from "@/components/home/home.module.css";
import h from "./hella.module.css";

const SIDES = {
  village: {
    tab: "أهل الحلة",
    shots: [
      { img: "hella-walk", title: "لِف وما تفضل براك", body: "الليل مضلم، وبتشوف بس القريب من ضوءك أو من الفوانيس." },
      { img: "hella-chore", title: "خلّص شغلك", body: "كل شغلة لعبة صغيرة بإيدك. لو شغل الحلة كلو خلص، فزتو." },
      { img: "hella-body", title: "لقيت جثة؟ بلّغ", body: "الكل بيتلم في الديوان، وتتناقشوا بالصوت: منو كان وين؟" },
    ],
  },
  ba3ati: {
    tab: "البعاتي",
    shots: [
      { img: "hella-ba3ati", title: "اعرف منو معاك", body: "البعاعيت بيعرفوا بعض، وأهل الحلة ما عارفين فيكم زول." },
      { img: "hella-kill", title: "اجغم واهرب", body: "استنى زول يفضل براهو. وبعدها ابعد سريع، رجلينك بتسيب أثر." },
      { img: "hella-discussion", title: "اكذب في الديوان", body: "ادّعي دور من أهل الحلة، وخليهم يشكّوا في زول تاني." },
    ],
  },
} as const;
type Side = keyof typeof SIDES;
const KEYS = Object.keys(SIDES) as Side[];

export default function TwoSides() {
  const [side, setSide] = useState<Side>("village");

  return (
    <section className={h.sides} data-side={side} aria-labelledby="sides-title">
      <div className={home.wrap}>
        <div className={h.sidesHead}>
          <h2 id="sides-title" className={home.sectionTitle}>
            نفس الليلة، من الجهتين
          </h2>
          <div className={h.switch} role="group" aria-label="شوف الليلة بعين منو">
            {KEYS.map((k) => (
              <button key={k} type="button" aria-pressed={side === k} onClick={() => setSide(k)}>
                {SIDES[k].tab}
              </button>
            ))}
          </div>
        </div>

        <div className={h.sideStack}>
          {KEYS.map((k) => (
            <ul key={k} className={h.shots} data-on={side === k || undefined} inert={side !== k}>
              {SIDES[k].shots.map((x) => (
                <li key={x.img} className={h.shot}>
                  <div className={h.phone}>
                    <Image
                      src={`/gameplay/${x.img}.webp`}
                      alt={`صورة من اللعبة: ${x.title}`}
                      width={540}
                      height={1200}
                      sizes="(max-width: 700px) 62vw, 300px"
                    />
                  </div>
                  <h3 className={h.shotTitle}>{x.title}</h3>
                  <p className={h.shotBody}>{x.body}</p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
