import { SiteFooter, SiteHeader } from "@/components/home/Site";
import home from "@/components/home/home.module.css";
import d from "./docs.module.css";

export default function DocShell({
  title,
  updated,
  lead,
  children,
}: {
  title: string;
  updated?: string;
  lead: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <main className={home.page} dir="rtl">
      <SiteHeader />
      <section className={d.hero}>
        <div className={home.wrap}>
          <h1 className={d.title}>{title}</h1>
          {updated && <p className={d.updated}>آخر تحديث: {updated}</p>}
          <p className={d.lead}>{lead}</p>
        </div>
      </section>
      <div className={home.wrap}>
        <div className={d.body}>{children}</div>
      </div>
      <SiteFooter />
    </main>
  );
}
