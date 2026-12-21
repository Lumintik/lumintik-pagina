"use client";

import Image from "next/image";
import { PageShell } from "@/components/sections/PageShell";
import { useT } from "@/components/providers/LocaleProvider";

type Person = {
  name: string;
  role: "ceo" | "coo";
  initials: string;
  photo?: string;
  links?: { label: string; href: string }[];
};

/** Names, roles and public profiles as the team supplied them; the bios live in messages. */
const PEOPLE: Person[] = [
  {
    name: "David Espejo",
    role: "ceo",
    initials: "DE",
    photo: "/equipo/david-espejo.jpg",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/david-alejandro-espejo-garcia-298808216/" }],
  },
  {
    name: "Andrey Plazas",
    role: "coo",
    initials: "AP",
    photo: "/equipo/andrey-plazas-linkedin.jpg",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/andrey-steven-plazas-torres-4b8279192/" },
      { label: "GitHub", href: "https://github.com/ANDREYPLAZAST" },
    ],
  },
];

export function TeamPage() {
  const t = useT();
  return (
    <PageShell eyebrow={t.nav.team} title={t.pages.team.title} titleAccent={t.pages.team.titleAccent} intro={t.pages.team.intro}>
      <div className="mx-auto max-w-[1600px] w-full px-5 md:px-12 pt-16 md:pt-24">
        <ul className="mx-auto grid max-w-[900px] grid-cols-1 sm:grid-cols-2 gap-10 md:gap-14">
          {PEOPLE.map((p) => (
            <li key={p.name} className="flex flex-col items-center text-center">
              <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-full border border-slate-900/15 bg-slate-100 flex items-center justify-center">
                {p.photo ? (
                  <Image src={p.photo} alt={p.name} fill sizes="320px" className="object-cover object-center scale-[1.12]" />
                ) : (
                  <span className="text-slate-900 text-5xl font-semibold tracking-tight" aria-hidden>
                    {p.initials}
                  </span>
                )}
              </div>
              <h2 className="mt-5 text-slate-900 text-2xl font-semibold">{p.name}</h2>
              <p className="mt-1 text-slate-900 text-lg">{t.pages.team.roles[p.role]}</p>
              <p className="mt-4 text-slate-900 text-base leading-relaxed max-w-[42ch]">{t.pages.team.bios[p.role]}</p>
              {p.links?.length ? (
                <ul className="mt-4 flex flex-wrap justify-center gap-2">
                  {p.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/15 px-3.5 py-1.5 text-sm text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-900"
                      >
                        {link.label}
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="7 7 17 7 17 17" />
                        </svg>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>

        <section className="mt-16 md:mt-24 border-t border-slate-900/15 pt-10 md:pt-14">
          <h2 className="text-slate-900 text-2xl md:text-3xl font-semibold">{t.pages.team.crew.title}</h2>
          <p className="mt-2 text-slate-900 text-base md:text-lg">{t.pages.team.crew.note}</p>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
            {t.pages.team.crew.items.map((item) => (
              <li key={item.label} className="rounded-2xl bg-slate-950 p-6 md:p-8 text-white">
                <span className="block text-4xl md:text-5xl font-semibold leading-none">{item.value}</span>
                <span className="mt-3 block text-base md:text-lg text-white/85">{item.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
