"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/lib/data";
import { SectionLabel } from "@/components/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { WordsIn } from "@/components/motion/MaskReveal";

type Status = "idle" | "sending" | "ok" | "error";

const field =
  "w-full border border-line bg-chrome px-3.5 py-3 font-mono text-[13px] text-fg placeholder:text-gutter transition-colors duration-200 focus:border-butter/50 focus:outline-none";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("ok");
      setMessage(json.message || "Thanks! Your message has been sent.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Failed to send.");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-[140px]">
      <SectionLabel>Contact me</SectionLabel>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.85fr_1.15fr]">
        <div>
          <h2 data-build="text" className="font-display text-4xl font-bold leading-[1.15] tracking-tight md:text-[44px]">
            <WordsIn text="Let's Work Together" wordClassName="text-fg" />
          </h2>
          <Reveal direction="up" delay={0.15}>
            <p data-build="text" className="mt-6 max-w-xs font-mono text-[13px] font-medium leading-[1.7] text-muted">
              Have a project in mind or just want to say hi? Drop a message
              and I&apos;ll get back within a day.
            </p>
            <a
              data-build="text"
              href={`mailto:${profile.email}`}
              className="mt-5 inline-block font-mono text-[13px] text-butter underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>
          </Reveal>
        </div>

        <Reveal direction="up" delay={0.1}>
          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            {/* Honeypot — hidden from users, catches bots */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label data-build="text" className="flex flex-col gap-2">
                <span className="font-mono text-[12px] text-muted">First name*</span>
                <input name="firstName" required placeholder="John" className={field} />
              </label>
              <label data-build="text" className="flex flex-col gap-2">
                <span className="font-mono text-[12px] text-muted">Last name</span>
                <input name="lastName" placeholder="Doe" className={field} />
              </label>
            </div>

            <label data-build="text" className="flex flex-col gap-2">
              <span className="font-mono text-[12px] text-muted">Email address*</span>
              <input
                name="email"
                type="email"
                required
                placeholder="example@gmail.com"
                className={field}
              />
            </label>

            <label data-build="text" className="flex flex-col gap-2">
              <span className="font-mono text-[12px] text-muted">Subject*</span>
              <input
                name="subject"
                required
                placeholder="Tell us the purpose"
                className={field}
              />
            </label>

            <label data-build="text" className="flex flex-col gap-2">
              <span className="font-mono text-[12px] text-muted">Message*</span>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Write your message here"
                className={`${field} resize-y`}
              />
            </label>

            <div className="flex items-center gap-4">
              <button
                data-build="text"
                type="submit"
                disabled={status === "sending"}
                className="group relative shrink-0 overflow-hidden whitespace-nowrap bg-fg px-5 py-3 font-mono text-[12.5px] font-medium text-chrome transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="relative z-10">
                  {status === "sending" ? "Sending…" : "Send message"}
                </span>
                <span className="absolute inset-0 -translate-x-full bg-butter transition-transform duration-300 ease-out group-hover:translate-x-0" />
              </button>

              <AnimatePresence mode="wait">
                {message && (
                  <motion.p
                    key={message}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`font-mono text-[12.5px] ${
                      status === "error" ? "text-red-400" : "text-mint"
                    }`}
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
