import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader, StoreRow } from "@/components/home/Site";
import { cast, teams, type TeamId } from "@/components/home/cast";
import { faq, generalTips, nightTable, roomSettings, steps } from "@/components/guide/classic";
import { Board } from "@/components/gameplay/Board";
import { classicShots, offlineShots } from "@/components/gameplay/content";
import home from "@/components/home/home.module.css";
import g from "@/components/guide/guide.module.css";

const TEAM_ORDER: TeamId[] = ["ahali", "ba3ati", "janzeer"];

const toc = [
  { id: "idea", label: "الفكرة" },
  { id: "teams", label: "الفرق التلاتة" },
  { id: "round", label: "الجولة خطوة بخطوة" },
  { id: "roles", label: "الأدوار" },
  { id: "night", label: "منو بيوقف منو" },
  { id: "room", label: "إعدادات الغرفة" },
  { id: "offline", label: "اللعب أوفلاين" },
  { id: "tips", label: "نصايح" },
  { id: "faq", label: "أسئلة متكررة" },
  { id: "shots", label: "بالصور" },
];

const teamStyle = (t: TeamId) => ({ ["--team" as string]: teams[t].color });

export default function ClassicPage() {
  return (
    <main className={home.page} dir="rtl">
      <SiteHeader />

      <section className={g.hero}>
        <div className={g.heroArt}>
          <Image src="/art/win-villagers.webp" alt="" fill priority sizes="100vw" />
        </div>
        <div className={g.heroShade} />
        <div className={home.wrap}>
          <h1 className={g.title}>البعاتي الكلاسيك</h1>
          <p className={g.lead}>
            الطريقة الأصلية: ليل ونهار وتصويت بالصوت، أو أوفلاين على تلفون واحد. هنا كل قواعدها
            وأدوارها التسعة. بتفتش على الطور الجديد؟{" "}
            <Link href="/how-to-play" className={g.link}>
              كيف تلعب الحلة
            </Link>
            .
          </p>
          <ul className={g.facts}>
            <li>
              <span className={g.factValue}>5 لـ 20</span>
              <span className={g.factLabel}>لاعب في الغرفة</span>
            </li>
            <li>
              <span className={g.factValue}>9 أدوار</span>
              <span className={g.factLabel}>في 3 فرق</span>
            </li>
            <li>
              <span className={g.factValue}>4 مراحل</span>
              <span className={g.factLabel}>في كل جولة</span>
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
                في القرية في بعاتي متخفّي وسط الناس. كل لاعب بياخد دور سري: أغلبكم
                من <strong>الأهالي</strong>، وكم واحد <strong>بعاعيت</strong> بيعرفوا
                بعض، وممكن يكون في <strong>ابو جنزير</strong> بيلعب براهو ضد الكل.
              </p>
              <p>
                بالليل كل زول بيعمل حركتو سراً، وبالنهار القرية بتتناقش بالصوت وكل
                زول بيقول دورو. الأهالي بيقولوا الحقيقة، والبعاتي بيكذب ويدّعي دور من
                الأهالي. القرية لازم تكشف الكذاب من الكلام والتصويت والمعلومات البتجيبها
                الأدوار، وبعدها تصوّت عشان تطلّعو.
              </p>
            </div>
          </section>

          <section id="teams" className={g.section}>
            <h2 className={g.h2}>الفرق التلاتة</h2>
            <div className={g.teams}>
              {TEAM_ORDER.map((t) => (
                <div key={t} className={g.team} style={teamStyle(t)}>
                  <div className={g.teamName}>
                    <span className={g.dot} />
                    {teams[t].name}
                  </div>
                  <div>
                    <p className={g.teamWin}>
                      {t === "janzeer" ? teams[t].win : `${teams[t].name} ${teams[t].win}`}
                    </p>
                    <p className={g.teamMembers}>
                      {cast
                        .filter((r) => r.team === t)
                        .map((r) => r.name)
                        .join("، ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="round" className={g.section}>
            <h2 className={g.h2}>الجولة خطوة بخطوة</h2>
            <ol className={g.steps}>
              {steps.map((st) => (
                <li key={st.id} className={g.step}>
                  <div className={g.stepArt}>
                    <Image src={st.art} alt="" fill sizes="112px" />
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
              بعد التصويت الليل بيرجع، والجولة بتتكرر لحدي ما فريق يكسب.
            </p>
          </section>

          <section id="roles" className={g.section}>
            <h2 className={g.h2}>الأدوار التسعة</h2>
            <div className={g.prose}>
              <p>
                كل دور ليهو حركة بالليل. القواعد تحت هي نفس القواعد البتشتغل بيها
                اللعبة، أونلاين وأوفلاين.
              </p>
            </div>
            {TEAM_ORDER.map((t) => (
              <div key={t} className={g.roleGroup} style={teamStyle(t)}>
                <p className={g.groupHead}>
                  <span className={g.dot} />
                  <strong>{t === "janzeer" ? "براهو" : `فريق ${teams[t].name}`}</strong>
                </p>
                {cast
                  .filter((r) => r.team === t)
                  .map((r) => (
                    <article key={r.id} id={`role-${r.id}`} className={g.role}>
                      <div className={g.roleArt}>
                        <Image src={r.thumb} alt={`شخصية ${r.name}`} fill sizes="120px" />
                      </div>
                      <div>
                        <h3 className={g.roleName}>{r.name}</h3>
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
              </div>
            ))}
          </section>

          <section id="night" className={g.section}>
            <h2 className={g.h2}>منو بيوقف منو بالليل</h2>
            <div className={g.prose}>
              <p>
                في نوعين حماية: <strong>العمدة</strong> بيحمي زول واحد كل ليلة،
                و<strong>شيخ الدمازين</strong> بيحمي القرية كلها ليلة واحدة في
                اللعبة. الاتنين بيوقفوا البعاتي بس، وباقي الضربات بتمشي.
              </p>
            </div>
            <div className={g.tableWrap}>
              <table className={g.table}>
                <thead>
                  <tr>
                    <th scope="col">الحركة</th>
                    <th scope="col">حماية العمدة</th>
                    <th scope="col">حماية الدمازين</th>
                  </tr>
                </thead>
                <tbody>
                  {nightTable.map((row) => (
                    <tr key={row.action}>
                      <th scope="row" style={{ fontWeight: 400 }}>{row.action}</th>
                      <td className={row.omda ? g.yes : g.no}>{row.omda ? "بتوقفها" : "ما بتوقفها"}</td>
                      <td className={row.damazeen ? g.yes : g.no}>
                        {row.damazeen ? "بتوقفها" : "ما بتوقفها"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="room" className={g.section}>
            <h2 className={g.h2}>إعدادات الغرفة</h2>
            <dl className={g.defs}>
              {roomSettings.map((x) => (
                <div key={x.title}>
                  <dt>{x.title}</dt>
                  <dd>{x.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="offline" className={g.section}>
            <div className={g.offline}>
              <div>
                <h2 className={g.h2}>اللعب أوفلاين مع الشلة</h2>
                <div className={g.prose}>
                  <p>
                    لو قاعدين مع بعض، ما محتاجين إنترنت. من الشاشة الرئيسية اختار{" "}
                    <strong>العب مع الشلة</strong>، واكتب أسماء اللاعبين واختار
                    الأدوار.
                  </p>
                  <p>
                    بالليل التلفون بيلف عليكم: كل واحد بيشيلو براهو، بيشوف دورو
                    وبيعمل حركتو وبيسلّمو للجاي. الصباح التطبيق بيعلن النتيجة،
                    والنقاش بيكون قدام بعض بمؤقت، والتصويت سري على نفس التلفون.
                  </p>
                  <p>
                    البعاتي والعمدة وشيخ الدمازين والكاشف مجانيين. الأدوار التانية
                    بتفتحها بعملات بتكسبها من اللعب.
                  </p>
                </div>
              </div>
              <div className={g.offlineArt}>
                <Image src="/art/mascot-offline.webp" alt="" fill sizes="180px" />
              </div>
            </div>
          </section>

          <section id="tips" className={g.section}>
            <h2 className={g.h2}>نصايح عامة</h2>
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

      <div id="shots" className={home.wrap}>
        <section className={g.section}>
          <h2 className={g.h2}>الكلاسيك بالصور</h2>
          <Board shots={classicShots} />
        </section>
        <section className={g.section}>
          <h2 className={g.h2}>الأوفلاين بالصور</h2>
          <Board shots={offlineShots} />
        </section>
        <div className={`${g.cta} ${g.ctaEnd}`}>
          <p className={g.ctaTitle}>جاهز تلعب؟</p>
          <StoreRow />
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
