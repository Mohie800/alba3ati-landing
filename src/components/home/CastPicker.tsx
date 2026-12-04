"use client";

import { useState } from "react";
import Image from "next/image";
import { cast, teams, type TeamId } from "./cast";
import s from "./home.module.css";

const ORDER: TeamId[] = ["ahali", "ba3ati", "janzeer"];

export default function CastPicker() {
  const [selected, setSelected] = useState("al3omda");
  const role = cast.find((r) => r.id === selected) ?? cast[0];
  const team = teams[role.team];

  return (
    <div style={{ ["--team" as string]: team.color }}>
      <div className={s.stage}>
        <div className={s.stageInfo}>
          <span className={s.teamTag}>
            <span className={s.teamDot} />
            {role.team === "janzeer" ? "يلعب براهو" : `فريق ${team.name}`}
          </span>
          <h3 className={s.stageName}>{role.name}</h3>
          <p className={s.stageDesc}>{role.description}</p>
          <p className={s.winBox}>
            <strong>متين بيكسب؟ </strong>
            {role.team === "janzeer" ? team.win : `${team.name} ${team.win}`}
          </p>
        </div>
        <div className={s.stageArt}>
          <Image
            key={role.id}
            src={role.image}
            alt={`رسم شخصية ${role.name} في لعبة البعاتي`}
            fill
            sizes="(max-width: 960px) 90vw, 560px"
          />
        </div>
      </div>

      <div className={s.rail} role="group" aria-label="اختار شخصية">
        {ORDER.map((t) => {
          const members = cast.filter((r) => r.team === t);
          return (
            <div key={t} className={s.railGroup} style={{ ["--team" as string]: teams[t].color }}>
              <div className={s.railLabel}>
                <span className={s.teamDot} />
                {teams[t].name}
              </div>
              <div className={s.railThumbs}>
                {members.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`${s.thumb} ${r.id === selected ? s.thumbOn : ""}`}
                    aria-pressed={r.id === selected}
                    aria-label={r.name}
                    title={r.name}
                    onClick={() => setSelected(r.id)}
                  >
                    <Image src={r.thumb} alt="" fill sizes="72px" />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
