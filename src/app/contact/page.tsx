"use client";

import { useState } from "react";
import Link from "next/link";
import DocShell from "@/components/docs/DocShell";
import d from "@/components/docs/docs.module.css";

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const hasReply = email.trim().length > 0 || phone.trim().length > 0;
  const canSubmit = message.trim().length > 0 && hasReply && formState !== "sending";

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
          name: name.trim() || undefined,
          email: email.trim() || undefined,
          phone: phone.trim() || undefined,
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "ما قدرنا نرسل الرسالة. تأكد من الاتصال وحاول مرة تانية.");
      }
      setFormState("success");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setFormState("error");
      setErrorMsg(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "ما قدرنا نرسل الرسالة. تأكد من الاتصال وحاول مرة تانية.",
      );
    }
  };

  return (
    <DocShell
      title="تواصل معنا"
      lead="سؤال، اقتراح، مشكلة في اللعبة، أو بلاغ؟ أرسل لنا رسالة ونرد عليك بالبريد أو الهاتف."
    >
      <section className={d.section}>
        {formState === "success" ? (
          <div className={d.done} role="status">
            <p className={d.doneTitle}>وصلتنا رسالتك</p>
            <p>شكراً ليك. حنرد عليك في أقرب وقت على البريد أو الرقم الكتبتو.</p>
            <button type="button" className={d.ghostBtn} onClick={() => setFormState("idle")}>
              أرسل رسالة تانية
            </button>
          </div>
        ) : (
          <form className={d.form} onSubmit={handleSubmit} noValidate>
            <label className={d.field}>
              <span className={d.label}>
                الاسم <span className={d.optional}>(اختياري)</span>
              </span>
              <input
                className={d.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="اسمك في اللعبة أو اسمك الحقيقي"
                autoComplete="name"
              />
            </label>

            <div className={d.row}>
              <label className={d.field}>
                <span className={d.label}>البريد الإلكتروني</span>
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
              <label className={d.field}>
                <span className={d.label}>رقم الهاتف</span>
                <input
                  className={d.input}
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+249 ..."
                  autoComplete="tel"
                />
              </label>
            </div>
            <p className={d.hint}>اكتب البريد أو الرقم عشان نقدر نرد عليك.</p>

            <label className={d.field}>
              <span className={d.label}>الرسالة</span>
              <textarea
                className={d.input}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="اكتب رسالتك هنا. لو في مشكلة، قول لينا حصلت متين وعلى أي جهاز."
                required
              />
            </label>

            {formState === "error" && <p className={d.error} role="alert">{errorMsg}</p>}

            <button type="submit" className={d.submit} disabled={!canSubmit}>
              {formState === "sending" ? "بنرسل..." : "أرسل الرسالة"}
            </button>
          </form>
        )}
      </section>

      <section className={d.section}>
        <h2 className={d.h2}>قبل ما تكتب</h2>
        <ul className={`${d.bullets} ${d.prose}`}>
          <li>
            <span>
              عايز تحذف حسابك؟ احذفو فوراً من التطبيق: الإعدادات ← حذف الحساب والبيانات، أو من{" "}
              <Link className={d.inlineLink} href="/delete-data">صفحة حذف البيانات</Link>.
            </span>
          </li>
          <li>
            <span>
              لاعب أساء ليك؟ بلّغ عنو من داخل اللعبة، وشوف{" "}
              <Link className={d.inlineLink} href="/community">إرشادات المجتمع</Link>.
            </span>
          </li>
          <li>
            <span>
              عندك سؤال عن القواعد؟ الإجابة غالباً في{" "}
              <Link className={d.inlineLink} href="/how-to-play">كيف تلعب</Link>.
            </span>
          </li>
        </ul>
      </section>
    </DocShell>
  );
}
