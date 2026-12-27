import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader, StoreRow } from "@/components/home/Site";
import { faq, generalTips, longChores, roles, steps } from "@/components/guide/hella";
import VillageMap from "@/components/hella/VillageMap";
import home from "@/components/home/home.module.css";
import g from "@/components/guide/guide.module.css";

const toc = [
  { id: "idea", label: "الفكرة" },
  { id: "round", label: "الليلة خطوة بخطوة" },
  { id: "roles", label: "الأدوار" },
  { id: "long", label: "الشغل الطويل" },
  { id: "tips", label: "نصايح" },
  { id: "faq", label: "أسئلة متكررة" },
];

export default function HowToPlayPage() {
  return (
    <main className={home.page} dir="rtl">
      <SiteHeader current="how-to-play" />

      <section className={g.hero}>
        <div className={g.heroArt}>
          <Image src="/art/village-night.webp" alt="" fill priority sizes="100vw" />
        </div>
        <div className={g.heroShade} />
        <div className={home.wrap}>
          <h1 className={g.title}>كيف تلعب الحلة</h1>
          <p className={g.lead}>
            لِف، خلّص شغلك، واكشف البعاتي. دي كل القواعد. عايز تجرّب قبل ما تنزّل اللعبة؟{" "}
            <Link href="/" className={g.link}>
              لِف في الحلة من هنا
            </Link>
            .
          </p>
          <ul className={g.facts}>
            <li>
              <span className={g.factValue}>5 لـ 12</span>
              <span className={g.factLabel}>لاعب في الغرفة</span>
            </li>
            <li>
              <span className={g.factValue}>6 دقائق</span>
              <span className={g.factLabel}>أطول لفة بالليل</span>
            </li>
            <li>
              <span className={g.factValue}>7 محلات</span>
              <span className={g.factLabel}>فيها شغل</span>
            </li>
          </ul>
        </div>
      </section>

      <div className={`${home.wrap} ${g.layout}`}>
        <nav className={g.toc} aria-label="محتوى الصفحة">
          <p className={g.tocTitle}>في الصفحة دي</p>
          <ul className={g.tocList}>
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={g.content}>
          <section id="idea" className={g.section}>
            <h2 className={g.h2}>الفكرة باختصار</h2>
            <div className={g.prose}>
              <p>
                الليل نزل على الحلة، وكل زول عندو شغل لازم يخلّصو. لكن واحد فيكم أو أكتر{" "}
                <strong>بعاتي</strong>: ماشي زيكم، وعامل نفسو شغّال، وبيجغم أي زول يلقاهو براهو.
              </p>
              <p>
                <strong>أهل الحلة</strong> بيفوزوا لو خلّصوا الشغل كلو، أو طلّعوا كل البعاعيت بالتصويت.{" "}
                <strong>البعاعيت</strong> بيفوزوا لو بقوا قدر أهل الحلة الباقين.
              </p>
            </div>
          </section>

          <section id="round" className={g.section}>
            <h2 className={g.h2}>الليلة خطوة بخطوة</h2>
            <ol className={g.steps}>
              {steps.map((st) => (
                <li key={st.id} className={g.step}>
                  <div className={g.stepArt}>
                    <Image src={st.art} alt="" fill sizes="112px" style={{ objectPosition: "50% 35%" }} />
                  </div>
                  <div>
                    <div className={g.stepHead}>
                      <h3 className={g.h3}>{st.title}</h3>
                      <span className={g.stepTime}>{st.time}</span>
                    </div>
                    <p className={g.stepBody}>{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={g.loopNote}>
              وبتتكرر لحدي ما فريق يفوز.{" "}
              <Link href="/gameplay" className={g.link}>
                شوفها بالصور
              </Link>
              .
            </p>
          </section>

          <section id="roles" className={g.section}>
            <h2 className={g.h2}>الأدوار</h2>
            {roles.map((r) => (
              <article key={r.name} className={g.role} style={{ ["--team" as string]: r.evil ? "#86A6F5" : "#8FD3B6" }}>
                <div className={g.roleArt}>
                  <Image src={r.art} alt={`شخصية ${r.name}`} fill sizes="120px" />
                </div>
                <div>
                  <div className={g.stepHead}>
                    <h3 className={g.roleName}>{r.name}</h3>
                    <span className={g.stepTime}>{r.when}</span>
                  </div>
                  <p className={g.roleDesc}>{r.description}</p>
                  <div className={g.roleCols}>
                    <div>
                      <p className={g.listLabel}>القواعد</p>
                      <ul className={g.bullets}>
                        {r.rules.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className={g.listLabel}>نصايح</p>
                      <ul className={`${g.bullets} ${g.tipsList}`}>
                        {r.tips.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section id="long" className={g.section}>
            <h2 className={g.h2}>الشغل الطويل</h2>
            <div className={g.prose}>
              <p>
                غير الشغلات القصيرة، كل زول عندو شغلة طويلة بتلفّفو الحلة. امشي مع السهم البنفسجي. دي
                أمثلة منها:
              </p>
            </div>
            <ul className={g.chores}>
              {longChores.map((c) => (
                <li key={c.icon}>
                  <Image src={`/hella/icon-long-${c.icon}.webp`} alt="" width={72} height={72} />
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="tips" className={g.section}>
            <h2 className={g.h2}>نصايح</h2>
            <dl className={g.defs}>
              {generalTips.map((x) => (
                <div key={x.title}>
                  <dt>{x.title}</dt>
                  <dd>{x.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="faq" className={g.section}>
            <h2 className={g.h2}>أسئلة متكررة</h2>
            <dl className={g.faq}>
              {faq.map((x) => (
                <div key={x.q}>
                  <dt>{x.q}</dt>
                  <dd>{x.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      <VillageMap />

      <div className={home.wrap}>
        <div className={`${g.cta} ${g.ctaEnd}`}>
          <p className={g.ctaTitle}>جاهز تلِف؟</p>
          <StoreRow />
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
