import Link from "next/link";
import { SiteFooter, SiteHeader, StoreRow } from "@/components/home/Site";
import { Board, Phone } from "@/components/gameplay/Board";
import { hellaShots } from "@/components/gameplay/content";
import home from "@/components/home/home.module.css";
import p from "@/components/gameplay/gameplay.module.css";

const heroPhones = ["/gameplay/hella-chore.webp", "/gameplay/hella-walk.webp", "/gameplay/hella-kill.webp"];

export default function GameplayPage() {
  return (
    <main className={home.page} dir="rtl">
      <SiteHeader current="gameplay" />

      <section className={p.hero}>
        <div className={`${home.wrap} ${p.heroInner}`}>
          <div>
            <h1 className={p.title}>الحلة بالصور</h1>
            <p className={p.lead}>
              ليلة كاملة في الحلة بصور من التطبيق، من لمّة الغرفة لحدي التصويت.
            </p>
            <ul className={p.facts}>
              <li>من 5 لـ 12 لاعب</li>
              <li>لف وشغل بالليل</li>
              <li>نقاش بالصوت في الديوان</li>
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

      {/* Shared posts link to /gameplay#hella. */}
      <section id="hella" className={p.mode} aria-labelledby="hella-title">
        <div className={home.wrap}>
          <header className={p.modeHead}>
            <h2 id="hella-title" className={p.h2}>
              الليلة من أولها لآخرها
            </h2>
          </header>
          <Board shots={hellaShots} />
          <p className={p.note}>
            أهل الحلة بيفوزوا لو خلّصوا الشغل كلو أو طلّعوا البعاعيت. البعاعيت بيفوزوا لو بقوا قدر أهل
            الحلة. والميتين بيرجعوا أشباح، وبيقدروا يكمّلوا شغلهم.
          </p>
        </div>
      </section>

      <section className={p.mode} aria-labelledby="more-title">
        <div className={`${home.wrap} ${p.extra}`}>
          <Phone src="/gameplay/leaderboard.webp" alt="لوحة المتصدرين الأسبوعية" />
          <div>
            <h2 id="more-title" className={p.h2}>
              وبعد اللعب
            </h2>
            <div className={p.modeLead}>
              <p>
                كل فوز بيحسب في <strong>الترتيب الأسبوعي</strong>. الأسبوع بيبدأ يوم السبت، وأول 3
                لاعبين بياخدوا عملات.
              </p>
              <p>
                عايز القواعد كلها ونصايح لكل دور؟{" "}
                <Link href="/how-to-play" className={p.inlineLink}>
                  كيف تلعب الحلة
                </Link>
                .
              </p>
            </div>
            <div className={p.cta}>
              <p className={p.ctaTitle}>جاهز تلِف؟</p>
              <StoreRow />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
