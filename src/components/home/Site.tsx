import Link from "next/link";
import Image from "next/image";
import CommunityLinks from "./CommunityLinks";
import DownloadLink from "./DownloadLink";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "./storeLinks";
import s from "./home.module.css";

function PlayIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.6 2.2 13.5 12l-9.9 9.8c-.4-.2-.6-.6-.6-1.1V3.3c0-.5.2-.9.6-1.1Z" fill="currentColor" opacity=".85" />
      <path d="m16.8 8.7-3.3 3.3-9.9-9.8c.2-.1.5-.1.8 0l12.4 6.5Z" fill="currentColor" opacity=".65" />
      <path d="m16.8 15.3-12.4 6.5c-.3.1-.6.1-.8 0l9.9-9.8 3.3 3.3Z" fill="currentColor" />
      <path d="m20.4 13.2-3.6 2.1-3.3-3.3 3.3-3.3 3.6 2.1c.9.5.9 1.9 0 2.4Z" fill="currentColor" opacity=".75" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

export function StoreRow() {
  return (
    <div className={s.storeRow}>
      <a
        className={s.playBtn}
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <PlayIcon />
        <span className={s.playBtnText}>
          <span className={s.playBtnSmall}>مجانية على</span>
          <span className={s.playBtnBig}>Google Play</span>
        </span>
      </a>
      <a
        className={s.playBtn}
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <AppleIcon />
        <span className={s.playBtnText}>
          <span className={s.playBtnSmall}>مجانية على</span>
          <span className={s.playBtnBig}>App Store</span>
        </span>
      </a>
    </div>
  );
}

export function SiteHeader({ current }: { current?: "how-to-play" | "gameplay" }) {
  return (
    <header className={s.header}>
      <div className={`${s.wrap} ${s.headerInner}`}>
        <Link href="/" className={s.brand}>
          <Image src="/icon1.png" alt="" width={40} height={40} priority />
          البعاتي
        </Link>
        <nav className={s.nav} aria-label="الرئيسية">
          <Link
            className={s.navLink}
            href="/gameplay"
            aria-current={current === "gameplay" ? "page" : undefined}
          >
            الحلة بالصور
          </Link>
          <Link
            className={s.navLink}
            href="/how-to-play"
            aria-current={current === "how-to-play" ? "page" : undefined}
          >
            كيف تلعب
          </Link>
          <DownloadLink className={s.navCta}>حمّل اللعبة</DownloadLink>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        <div className={s.footerTop}>
          <Link href="/" className={s.brand}>
            <Image src="/icon1.png" alt="" width={36} height={36} />
            البعاتي
          </Link>
          <nav className={s.footerLinks} aria-label="روابط">
            <Link href="/how-to-play">كيف تلعب</Link>
            <Link href="/gameplay">الحلة بالصور</Link>
            <Link href="/classic">الكلاسيك والأوفلاين</Link>
            <Link href="/community">إرشادات المجتمع</Link>
            <Link href="/privacy">سياسة الخصوصية</Link>
            <Link href="/delete-data">حذف البيانات</Link>
            <Link href="/contact">تواصل معنا</Link>
          </nav>
        </div>
        <div className={s.footerBottom}>
          <span>© {new Date().getFullYear()} البعاتي</span>
          <CommunityLinks />
        </div>
      </div>
    </footer>
  );
}
