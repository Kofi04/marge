import Link from "next/link";
import { LEGAL_CONTACT, LEGAL_UPDATED } from "@/lib/legal";

/** Building blocks for the long-form legal pages, rendered inside StaticPage. */

export function LegalIntro({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <p className="text-[13px] text-ink-faint">Dernière mise à jour : {LEGAL_UPDATED}</p>
      <div className="mt-3 text-[15.5px] leading-[1.7] text-ink-soft">{children}</div>
    </div>
  );
}

export function Toc({ items }: { items: [id: string, label: string][] }) {
  return (
    <nav aria-label="Sommaire" className="mb-10 rounded-xl border border-rule bg-panel px-5 py-4">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.06em] text-ink-faint">Sommaire</p>
      <ol className="grid gap-1 text-[14px] sm:grid-cols-2">
        {items.map(([id, label], i) => (
          <li key={id}>
            <a href={`#${id}`} className="text-ink-soft transition-colors hover:text-pencil">
              <span className="mr-1.5 tabular-nums text-ink-faint">{i + 1}.</span>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6 border-t border-rule pt-7 pb-2">
      <h2 className="mb-3 font-serif text-[22px] font-medium tracking-[-.01em] text-ink">{title}</h2>
      <div className="space-y-3 text-[15px] leading-[1.7] text-ink-soft [&_a]:text-pencil [&_a]:underline [&_a]:underline-offset-2 [&_b]:font-semibold [&_b]:text-ink [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-rule">
      <table className="w-full border-collapse text-left text-[13.5px] leading-snug">
        <thead className="bg-panel text-[11.5px] uppercase tracking-[.05em] text-ink-faint">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-3.5 py-2.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-rule align-top">
              {r.map((c, j) => (
                <td key={j} className={`px-3.5 py-2.5 ${j === 0 ? "font-medium text-ink" : "text-ink-soft"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ContactLink() {
  return <a href={`mailto:${LEGAL_CONTACT}`}>{LEGAL_CONTACT}</a>;
}

export function SeeAlso({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="mt-10 border-t border-rule pt-6 text-[14px] text-ink-faint">
      Voir aussi :{" "}
      <Link href={href} className="text-pencil underline underline-offset-2">
        {children}
      </Link>
    </p>
  );
}
