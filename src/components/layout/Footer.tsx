"use client";

import Link from "next/link";
import Image from "next/image";
import { useScrollReveal, useStaggerReveal } from "@/lib/scroll";
import { siteConfig } from "@/lib/config";
import { TAPPINO_LOGO_OPT } from "@/data/socialMedia";

const footerLinks = [
  { href: "#home",    label: "Home" },
  { href: "#menu",    label: "Menu" },
  { href: "#about",   label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#find-us", label: "Find Us" },
];

export function Footer() {
  // Large wordmark reveal
  const { ref: wordRef, isVisible: wordVisible } = useScrollReveal<HTMLDivElement>(0.1, "0px");
  // Tagline reveal
  const { ref: tagRef, isVisible: tagVisible } = useScrollReveal<HTMLDivElement>(0.2, "0px");
  // Links stagger
  const { ref: linksRef, visibleCount } = useStaggerReveal<HTMLUListElement>(footerLinks.length, 60, 0.1);

  return (
    <footer className="overflow-hidden bg-ink text-cream" role="contentinfo">

      {/* ── Large editorial wordmark ── */}
      <div
        ref={wordRef}
        className="border-b border-cream/10 px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
        style={{
          clipPath: wordVisible ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
          transition: "clip-path 1.2s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <h2
          className="font-display text-[clamp(4rem,16vw,11rem)] leading-[0.85] tracking-[0.04em] text-cream uppercase"
          aria-label="Tappino"
          style={{
            transform: wordVisible ? "translateY(0)" : "translateY(60px)",
            transition: "transform 1.2s cubic-bezier(0.16,1,0.3,1) 0.05s",
          }}
        >
          Tappino
        </h2>

        {/* Tagline — stacked editorial */}
        <div
          ref={tagRef}
          className="mt-6 flex flex-wrap gap-x-8 gap-y-2"
          style={{
            opacity: tagVisible ? 1 : 0,
            transform: tagVisible ? "none" : "translateY(16px)",
            transition: "opacity 0.8s ease 0.3s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s",
          }}
        >
          {["SIP.", "CHILL.", "REPEAT."].map((word, i) => (
            <span
              key={word}
              className="font-sans text-sm tracking-[0.4em] uppercase"
              style={{
                color: i === 2 ? "var(--burgundy)" : "rgba(201,184,164,0.5)",
                transitionDelay: `${0.35 + i * 0.08}s`,
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>

      {/* ── Links + info ── */}
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand statement */}
          <div className="lg:col-span-2">
            {/* Logo + brand statement */}
            <div className="flex items-center gap-4 mb-5">
              <Image
                src={TAPPINO_LOGO_OPT}
                alt="Tappino logo"
                width={52}
                height={52}
                className="rounded-full object-contain ring-1 ring-cream/10 shrink-0"
                style={{ background: "rgba(245,240,232,0.04)" }}
              />
              <span className="font-display text-xl text-cream tracking-[0.08em] uppercase">
                Tappino
              </span>
            </div>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-beige/55">
              Premium coffee culture for the chill generation. Slow sips, bold flavors, zero pretension.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs tracking-[0.2em] text-beige/50 uppercase transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                Instagram
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs tracking-[0.2em] text-beige/50 uppercase transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans text-[10px] tracking-[0.35em] text-beige/35 uppercase">
              Navigate
            </h3>
            <ul ref={linksRef} className="mt-4 space-y-3">
              {footerLinks.map((link, i) => (
                <li
                  key={link.href}
                  style={{
                    opacity: visibleCount > i ? 1 : 0,
                    transform: visibleCount > i ? "none" : "translateX(-10px)",
                    transition: `opacity 0.4s ease ${i * 50}ms, transform 0.4s ease ${i * 50}ms`,
                  }}
                >
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-beige/70 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-sans text-[10px] tracking-[0.35em] text-beige/35 uppercase">
              Hours
            </h3>
            <dl className="mt-4 space-y-2">
              {siteConfig.hours.map((slot) => (
                <div key={slot.days} className="flex flex-col font-sans text-sm text-beige/60">
                  <dt className="text-beige/40 text-xs">{slot.days}</dt>
                  <dd>{slot.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-cream/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-xs text-beige/30">
            © {new Date().getFullYear()} Tappino. All rights reserved.
          </p>
          <p className="font-sans text-[10px] tracking-[0.4em] text-beige/20 uppercase">
            Premium Coffee Culture
          </p>
        </div>
      </div>
    </footer>
  );
}
