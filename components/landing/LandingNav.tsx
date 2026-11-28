"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { GithubMark } from "@/components/ui/GithubMark";
import { useAuthed } from "@/components/landing/useAuthed";

export const GITHUB_URL = "https://github.com/Kofi04/marge";
// L'article de démo a été réattribué à @kofi (scripts/reassign-demo.mjs).
export const DEMO_ARTICLE = "/@kofi/le-bloc-et-pas-la-ligne";

export function Logo({ size = 22 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="grid place-items-center rounded-md bg-ink font-extrabold text-paper"
        style={{ width: size, height: size, fontSize: size * 0.55 }}
      >
        M
      </span>
      <span className="text-[15px] font-bold tracking-tight">Marge</span>
    </span>
  );
}

const anchors = [
  ["#demo", "Démo"],
  ["#bloc", "Le bloc"],
  ["#auteur", "Pour l'auteur"],
  ["#faq", "FAQ"],
] as const;

export function LandingNav() {
  const authed = useAuthed();
  return (
    <nav className="sticky top-0 z-40 border-b border-rule bg-[var(--header-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center gap-6 px-5 sm:px-6">
        <Link href="/" aria-label="Marge, accueil">
          <Logo />
        </Link>
        <div className="hidden items-center gap-5 text-[13.5px] text-ink-soft md:flex">
          {anchors.map(([href, label]) => (
            <a key={href} href={href} className="transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2.5">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Code source sur GitHub"
            className="hidden h-[30px] w-[30px] place-items-center rounded-lg text-ink-soft transition-colors hover:text-ink sm:grid"
          >
            <GithubMark size={16} />
          </a>
          <ThemeToggle compact />
          {!authed && (
            <Link
              href="/login"
              className="hidden px-2 text-[13.5px] font-medium text-ink-soft hover:text-ink sm:inline"
            >
              Connexion
            </Link>
          )}
          <Link
            href={authed ? "/home" : "/login"}
            className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[13px] font-semibold text-paper transition-transform hover:-translate-y-px"
          >
            {authed ? "Mon espace" : "Commencer"} <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </nav>
  );
}

/** Primary CTA, adapted to the session (write vs sign up). */
export function PrimaryCta({ label = "Publier mon premier article" }: { label?: string }) {
  const authed = useAuthed();
  return (
    <Link
      href={authed ? "/write" : "/login"}
      className="group inline-flex items-center gap-2 rounded-[10px] bg-ink px-5 py-3.5 text-[15px] font-semibold text-paper shadow-[0_12px_28px_-14px_rgba(23,25,28,.7)] transition-transform hover:-translate-y-0.5"
    >
      {authed ? "Écrire un article" : label}
      <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function SecondaryCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-[10px] border border-rule bg-paper px-5 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-[var(--rule-strong)]"
    >
      {children}
    </Link>
  );
}
