import Link from "next/link";
import Image from "next/image";
import RoleDraw from "@/components/home/RoleDraw";
import TonightStatus from "@/components/home/TonightStatus";
import CastPicker from "@/components/home/CastPicker";
import { GOOGLE_PLAY_URL, SiteFooter, SiteHeader, StoreRow } from "@/components/home/Site";
import s from "@/components/home/home.module.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://alba3ati.mohyeldeen.dev";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "البعاتي",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icons/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "البعاتي",
      description: "البعاتي لعبة أدوار سرية سودانية بالصوت المباشر.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "ar",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "لعبة البعاتي | لعبة أدوار اجتماعية سودانية",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#game` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/opengraph-image.jpg`,
        width: 1200,
        height: 630,
      },
      inLanguage: "ar",
      description:
        "البعاتي لعبة أدوار سرية سودانية. العبها أونلاين بالصوت مع 5 إلى 20 لاعب، أو أوفلاين مع الشلة على تلفون واحد.",
    },
    {
      "@type": ["MobileApplication", "VideoGame"],
      "@id": `${SITE_URL}/#game`,
      name: "البعاتي",
      url: `${SITE_URL}/`,
      description:
        "لعبة أدوار اجتماعية سودانية بـ 9 أدوار سرية، محادثة صوتية مباشرة، ووضع أوفلاين على تلفون واحد. من 5 إلى 20 لاعب.",
      operatingSystem: "Android",
      applicationCategory: "GameApplication",
      applicationSubCategory: "Social Deduction Game",
      genre: ["Social Deduction", "Party Game", "Mafia"],
      gamePlatform: ["Android"],
      playMode: "MultiPlayer",
      numberOfPlayers: {
        "@type": "QuantitativeValue",
        minValue: 5,
        maxValue: 20,
      },
      inLanguage: "ar",
      image: `${SITE_URL}/opengraph-image.jpg`,
      keywords:
        "لعبة البعاتي, لعبة مافيا, لعبة أدوار سرية, لعبة اجتماعية سودانية, محادثة صوتية مباشرة, لعبة أوفلاين جماعية",
      datePublished: "2026-03-17",
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      downloadUrl: GOOGLE_PLAY_URL,
      installUrl: GOOGLE_PLAY_URL,
    },
  ],
};

const roundSteps = [
  {
    title: "الليل",
    art: "/art/bg-night.webp",
    body: "القرية نايمة، وكل زول بيعمل دورو سراً. البعاتي بيختار ضحية، والعمدة بيحمي، والكاشف بيكشف.",
  },
  {
    title: "الصباح",
    art: "/art/bg-dawn.webp",
    body: "القرية بتصحى وبتعرف منو مات الليلة، ومنو نجا.",
  },
  {
    title: "النقاش",
    art: "/art/bg-day.webp",
    body: "تتكلموا بالصوت، وكل زول بيقول دورو. البعاتي بيكذب ويدّعي دور من الأهالي، فراقب منو كلامو ما راكب.",
  },
  {
    title: "التصويت",
    art: "/art/bg-dusk.webp",
    body: "القرية بتصوّت وبتطلّع زول واحد. لو الأصوات اتعادلت ما في زول بيطلع، والليل بيرجع.",
  },
];

export default function HomePage() {
  return (
    <main className={s.page} dir="rtl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      <SiteHeader />

      <section className={s.hero}>
        <div className={s.heroArt}>
          <Image
            src="/art/win-ba3ati.webp"
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className={s.heroShade} />
        <div className={`${s.wrap} ${s.heroInner}`}>
          <div>
            <h1 className={s.heroTitle}>في القرية بعاتي</h1>
            <p className={s.heroKicker}>واحد فيكم ما زي ما بيقول. منو؟</p>
            <p className={s.heroText}>
              البعاتي لعبة أدوار سرية سودانية. كل لاعب بياخد دور ما بيعرفو
              غيرو، وبالليل البعاتي بيصطاد. العبها أونلاين بالصوت مع 5 لـ 20
              لاعب، أو مع الشلة على تلفون واحد بدون إنترنت.
            </p>
            <StoreRow />
          </div>
          <RoleDraw />
        </div>
      </section>

      <section className={s.tonight} aria-labelledby="tonight-title">
        <div className={s.wrap}>
          <div className={s.tonightInner}>
            <div className={s.tonightLamp}>
              <Image src="/art/night-safe.webp" alt="" fill sizes="150px" />
            </div>
            <div>
              <h2 id="tonight-title" className={s.tonightTitle}>
                القرية بتتلمّ كل ليلة الساعة 8
              </h2>
              <p className={s.tonightText}>
                أغلب اللعب الأونلاين بيكون من 8 لـ 11 بالليل بتوقيت السودان. التطبيق
                بيرسل ليك إشعار لما لعبة تبدأ تتلمّ. وما لقيت زول؟{" "}
                <a className={s.offlineHint} href="#modes">
                  العب مع الشلة أوفلاين
                </a>
                .
              </p>
            </div>
            <TonightStatus />
          </div>
        </div>
      </section>

      <section className={s.round} aria-labelledby="round-title">
        <div className={s.wrap}>
          <div className={s.roundHead}>
            <h2 id="round-title" className={s.sectionTitle}>
              يوم في القرية
            </h2>
            <p className={s.sectionLead}>
              كل جولة بتمشي كدا، وبتتكرر لحدي ما فريق يكسب.
            </p>
          </div>
          <ol className={s.panels} style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {roundSteps.map((step) => (
              <li key={step.title} className={s.panel}>
                <Image src={step.art} alt="" fill sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 300px" />
                <div className={s.panelText}>
                  <h3 className={s.panelTitle}>{step.title}</h3>
                  <p className={s.panelBody}>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={s.roundFoot}>
            عايز التفاصيل كلها؟ <Link className={s.offlineHint} href="/how-to-play">اقرا شرح اللعبة</Link>،
            أو <Link className={s.offlineHint} href="/gameplay">شوف اللعبة بالصور</Link>.
          </p>
        </div>
      </section>

      <section className={s.castSection} aria-labelledby="cast-title">
        <div className={s.wrap}>
          <div className={s.castHead}>
            <h2 id="cast-title" className={s.sectionTitle}>
              أهل القرية
            </h2>
            <p className={s.sectionLead}>
              9 شخصيات في 3 فرق، وكل شخصية ليها حركة بالليل. صاحب الغرفة بيختار
              الأدوار الداخلة في اللعبة.
            </p>
          </div>
          <CastPicker />
        </div>
      </section>

      <section id="modes" className={s.modes} aria-labelledby="modes-title">
        <div className={s.wrap}>
          <div className={s.modesHead}>
            <h2 id="modes-title" className={s.sectionTitle}>
              العبها بطريقتين
            </h2>
            <p className={s.sectionLead}>
              أونلاين مع ناس من كل مكان، أو قاعدين مع بعض على تلفون واحد.
            </p>
          </div>
          <div className={s.modeGrid}>
            <div className={s.mode}>
              <div className={s.modeArt}>
                <Image src="/art/mascot-mic.webp" alt="" fill sizes="140px" />
              </div>
              <div>
                <h3 className={s.modeTitle}>أونلاين بالصوت</h3>
                <ul className={s.modeList}>
                  <li>ادخل غرفة عامة، أو افتح غرفة خاصة وأرسل الكود لأصحابك</li>
                  <li>من 5 لـ 20 لاعب، والنقاش بالصوت المباشر</li>
                  <li>ضيف أصحابك وشوف منو فيهم بيلعب هسه وادخل معاهو</li>
                  <li>ترتيب أسبوعي بالفوز، وأول 3 بياخدوا عملات</li>
                </ul>
              </div>
            </div>
            <div className={s.mode}>
              <div className={s.modeArt}>
                <Image src="/art/mascot-offline.webp" alt="" fill sizes="140px" />
              </div>
              <div>
                <h3 className={s.modeTitle}>مع الشلة أوفلاين</h3>
                <ul className={s.modeList}>
                  <li>تلفون واحد يكفي، وما محتاج إنترنت</li>
                  <li>التلفون بيلف عليكم بالليل، وكل واحد بيشوف دورو براهو</li>
                  <li>النقاش قدام بعض، والتطبيق بيدير الليل والتصويت والوقت</li>
                  <li>4 أدوار مجانية، والباقي بتفتحو بعملات بتكسبها من اللعب</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={s.final} aria-labelledby="final-title">
        <div className={s.finalArt}>
          <Image src="/art/win-ba3ati.webp" alt="" fill sizes="100vw" />
        </div>
        <div className={s.finalShade} />
        <div className={`${s.wrap} ${s.finalInner}`}>
          <div>
            <h2 id="final-title" className={s.finalTitle}>
              لمّ أصحابك، الليلة الساعة 8
            </h2>
            <p className={s.finalText}>
              ادعُ صاحبك بكود الدعوة، وبعد أول لعبة ليهو بتكسبوا عملات انتو
              الاتنين.
            </p>
            <StoreRow />
          </div>
          <div className={s.finalMascot}>
            <Image src="/art/mascot-friends.webp" alt="" fill sizes="300px" />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
