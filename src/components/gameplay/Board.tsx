import Image from "next/image";
import type { Shot } from "./content";
import p from "./gameplay.module.css";

export function Phone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className={p.phone}>
      <Image
        src={src}
        alt={alt}
        width={540}
        height={1200}
        priority={priority}
        sizes="(max-width: 700px) 132px, (max-width: 1100px) 30vw, 260px"
      />
    </div>
  );
}

export function Board({ shots }: { shots: Shot[] }) {
  return (
    <ol className={p.board}>
      {shots.map((s, i) => (
        <li key={s.img} className={p.shot}>
          <Phone src={s.img} alt={s.title} />
          <div>
            <h3 className={p.h3}>
              <span className={p.num}>{i + 1}</span>
              {s.title}
            </h3>
            <p className={p.body}>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
