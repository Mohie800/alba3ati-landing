"use client";

import { useState } from "react";
import Link from "next/link";
import DocShell from "@/components/docs/DocShell";
import d from "@/components/docs/docs.module.css";

type FormState = "idle" | "sending" | "success" | "error";

const FAIL = "ما قدرنا نرسل الطلب. تأكد من الاتصال وحاول مرة تانية.";

export default function DeleteDataPage() {
  const [username, setUsername] = useState("");
  const [deviceInfo, setDeviceInfo] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const canSubmit = username.trim().length > 0 && confirmed && formState !== "sending";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setFormState("sending");
    setErrorMsg("");
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3009";
      const res = await fetch(`${apiUrl}/api/contact/landing`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: username.trim(),
          email: email.trim() || undefined,
          message: `[طلب حذف بيانات]\n\nاسم المستخدم: ${username.trim()}\nمعلومات الجهاز: ${deviceInfo.trim() || "غير محدد"}\nالسبب: ${reason.trim() || "غير محدد"}`,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || FAIL);
      }
      setFormState("success");
    } catch (err) {
      setFormState("error");
      setErrorMsg(err instanceof Error && err.message !== "Failed to fetch" ? err.message : FAIL);
    }
  };

  return (
    <DocShell
      title="حذف الحساب والبيانات"
      lead="تقدر تحذف حسابك وكل بياناته في أي وقت. الحذف نهائي وما بيتلغى."
    >
      <section className={d.section}>
        <h2 className={d.h2}>أسرع طريقة: من داخل التطبيق</h2>
        <div className={d.callout}>
          <p className={d.calloutTitle}>الإعدادات ← حذف الحساب والبيانات</p>
          <p>بعد التأكيد بيتحذف حسابك فوراً. ما محتاج تملا أي طلب.</p>
        </div>
      </section>

      <section className={d.section}>
        <h2 className={d.h2}>شنو البيتحذف؟</h2>
        <ul className={`${d.bullets} ${d.prose}`}>
          <li><span>حسابك: الاسم، والبريد وصورة Google لو سجلت بيهم، وربط حساب Apple.</span></li>
          <li><span>إحصائياتك، عملاتك، والإطارات والألوان والأدوار الفتحتها.</span></li>
          <li><span>أصدقاءك وطلبات الصداقة.</span></li>
          <li><span>البلاغات والرسائل الأرسلتها لينا.</span></li>
        </ul>
        <p className={d.prose} style={{ marginTop: 16 }}>
          المحادثات الصوتية ورسائل الدردشة داخل المباراة ما بتتحفظ أصلاً. ممكن نحتفظ بسجلات
          محدودة لمنع الاحتيال وإساءة الاستخدام، زي سجل الحظر المرتبط بالجهاز. التفاصيل في{" "}
          <Link className={d.inlineLink} href="/privacy">سياسة الخصوصية</Link>.
        </p>
      </section>

      <section className={d.section}>
        <h2 className={d.h2}>ما قادر تفتح التطبيق؟ أرسل طلب</h2>
        <p className={d.prose} style={{ marginBottom: 20 }}>
          بنراجع الطلب ونحذف الحساب خلال 7 أيام عمل.
        </p>

        {formState === "success" ? (
          <div className={d.done} role="status">
            <p className={d.doneTitle}>وصلنا طلبك</p>
            <p>
              حنحذف الحساب خلال 7 أيام عمل.
              {email.trim() ? " وحنرسل ليك تأكيد على بريدك لما يكتمل الحذف." : ""}
            </p>
          </div>
        ) : (
          <form className={d.form} onSubmit={handleSubmit} noValidate>
            <label className={d.field}>
              <span className={d.label}>اسمك في اللعبة</span>
              <input
                className={d.input}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="الاسم الظاهر في حسابك"
                required
              />
            </label>

            <div className={d.row}>
              <label className={d.field}>
                <span className={d.label}>
                  نوع التلفون <span className={d.optional}>(بيساعدنا نلقى حسابك)</span>
                </span>
                <input
                  className={d.input}
                  value={deviceInfo}
                  onChange={(e) => setDeviceInfo(e.target.value)}
                  placeholder="مثلاً Samsung A54"
                />
              </label>
              <label className={d.field}>
                <span className={d.label}>
                  البريد الإلكتروني <span className={d.optional}>(عشان نأكد ليك)</span>
                </span>
                <input
                  className={d.input}
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  autoComplete="email"
                />
              </label>
            </div>

            <label className={d.field}>
              <span className={d.label}>
                السبب <span className={d.optional}>(اختياري)</span>
              </span>
              <textarea
                className={d.input}
                style={{ minHeight: 96 }}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="لو عايز تقول لينا ليه، بيساعدنا نحسّن اللعبة"
              />
            </label>

            <label className={d.check}>
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
              />
              <span>فاهم إنو الحذف نهائي، وإنو حسابي وعملاتي وإحصائياتي ما بترجع.</span>
            </label>

            {formState === "error" && <p className={d.error} role="alert">{errorMsg}</p>}

            <button type="submit" className={d.submit} disabled={!canSubmit}>
              {formState === "sending" ? "بنرسل الطلب..." : "أرسل طلب الحذف"}
            </button>
          </form>
        )}
      </section>
    </DocShell>
  );
}
