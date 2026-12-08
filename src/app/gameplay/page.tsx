import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader, StoreRow } from "@/components/home/Site";
import { modes } from "@/components/gameplay/content";
import home from "@/components/home/home.module.css";
import p from "@/components/gameplay/gameplay.module.css";

const heroPhones = ["/gameplay/classic-discussion.webp", "/gameplay/hella-walk.webp", "/gameplay/offline-reveal.webp"];

function Phone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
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

export default function GameplayPage() {
  return (
    <main className={home.page} dir="rtl">
      <SiteHeader current="gameplay" />

      <section className={p.hero}>
        <div className={`${home.wrap} ${p.heroInner}`}>
          <div>
            <h1 className={p.title}>اللعبة بالصور</h1>
            <p className={p.lead}>
              جولة كاملة في البعاتي بصور من التطبيق، خطوة خطوة. 3 طرق تلعب بيها:
              اختار الطريقة وشوف بتمشي كيف.
            </p>
            <ul className={p.modeLinks}>
              {modes.map((m) => (
                <li key={m.id}>
                  <a href={`#${m.id}`} className={p.modeLink}>
                    <span className={p.modeLinkName}>
                      {m.name}
                      {m.isNew && <span className={p.newPill}>جديد</span>}
                    </span>
                    <span className={p.modeLinkTag}>{m.tag}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={p.heroPhones} aria-hidden="true">
            {heroPhones.map((src, i) => (
              <div key={src} className={p.heroPhone} data-i={i}>
                <Phone src={src} alt="" priority />
              </div>
            ))}
          </div>
        </div>
      </section>

      {modes.map((m) => (
        <section key={m.id} id={m.id} className={p.mode} aria-labelledby={`${m.id}-title`}>
          <div className={home.wrap}>
            <header className={p.modeHead}>
              <h2 id={`${m.id}-title`} className={p.h2}>
                {m.name}
                {m.isNew && <span className={p.newPill}>جديد</span>}
              </h2>
              <p className={p.modeLead}>{m.lead}</p>
              <ul className={p.facts}>
                {m.facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </header>

            <ol className={p.board}>
              {m.shots.map((s, i) => (
                <li key={s.img} className={p.shot}>
                  <Phone src={s.img} alt={s.title} />
                  <div className={p.shotText}>
                    <h3 className={p.h3}>
                      <span className={p.num}>{i + 1}</span>
                      {s.title}
                    </h3>
                    <p className={p.body}>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            {m.note && <p className={p.note}>{m.note}</p>}
          </div>
        </section>
      ))}

      <section className={p.mode} aria-labelledby="more-title">
        <div className={`${home.wrap} ${p.extra}`}>
          <Phone src="/gameplay/leaderboard.webp" alt="لوحة المتصدرين الأسبوعية" />
          <div>
            <h2 id="more-title" className={p.h2}>
              وبعد اللعب
            </h2>
            <div className={p.modeLead}>
              <p>
                كل فوز بيحسب في <strong>الترتيب الأسبوعي</strong>. الأسبوع بيبدأ يوم
                السبت، وأول 3 لاعبين بياخدوا عملات.
              </p>
              <p>
                بالعملات بتفتح أدوار جديدة، وصور بروفايل وألوان أسماء من المتجر. وكل
                العملات بتكسبها من اللعب.
              </p>
              <p>
                عايز القواعد كلها، وقدرات كل دور، ومنو بيوقف منو بالليل؟{" "}
                <Link href="/how-to-play" className={p.inlineLink}>
                  اقرا شرح اللعبة
                </Link>
                .
              </p>
            </div>
            <div className={p.cta}>
              <p className={p.ctaTitle}>جاهز تلعب؟</p>
              <StoreRow />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
