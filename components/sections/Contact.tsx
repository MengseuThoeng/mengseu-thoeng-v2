"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { container, headingClass } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion";
import { track } from "@/lib/track";

const field =
  "mt-1.5 block w-full rounded-xl border border-input bg-background px-4 py-3 text-base font-normal outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring";
const empty = { name: "", email: "", message: "" };

export function Contact() {
  const [formData, setFormData] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch(siteConfig.form_id, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error(`Form returned ${response.status}`);
      track({ type: "message" });
      setFormData(empty);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const bind = (name: keyof typeof empty) => ({
    name,
    required: true,
    value: formData[name],
    className: field,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFormData((data) => ({ ...data, [name]: e.target.value })),
  });

  return (
    <section id="contact" className="mt-36 scroll-mt-16 bg-secondary py-24">
      <div className={`${container} grid gap-12 md:grid-cols-[1fr_minmax(0,480px)] md:gap-20`}>
        <Reveal className="text-lg sm:text-xl">
          <h2 className={headingClass}>Let’s talk</h2>
          <p className="mt-5 text-muted-foreground">Have a project or a role in mind? Send me a message.</p>
          <a href={`mailto:${siteConfig.social.email}`} className="mt-6 inline-block border-b-[1.5px] border-input py-1 font-medium transition-colors hover:border-foreground">
            {siteConfig.social.email}
          </a>
        </Reveal>
        <form onSubmit={handleSubmit} className="space-y-5 text-[15px] font-medium">
          <label className="block">
            Your name
            <input type="text" autoComplete="name" {...bind("name")} />
          </label>
          <label className="block">
            Your email
            <input type="email" autoComplete="email" {...bind("email")} />
          </label>
          <label className="block">
            Message
            <textarea rows={5} {...bind("message")} />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-primary px-6 py-3 text-base text-primary-foreground transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {status === "sending" ? "Sending message" : "Send message"}
          </button>
          <p role="status" className="min-h-6 font-normal">
            {status === "success" && "Message sent. I’ll reply by email."}
            {status === "error" && "The message wasn’t sent. Try again, or email me directly."}
          </p>
        </form>
      </div>
    </section>
  );
}
