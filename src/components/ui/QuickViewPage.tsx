import Link from "next/link";
import type { Locale } from "@/data/map";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { getAssetUrl } from "@/lib/assetPath";
import { CompactProjectCard, ProjectCaseCard } from "./ProjectCaseCard";
import { ThemeToggle } from "./ThemeToggle";

interface QuickViewPageProps {
  locale: Locale;
}

export function QuickViewPage({ locale }: QuickViewPageProps) {
  const data = PORTFOLIO_DATA[locale];
  const { ui, profile, details } = data;

  const mapHref = locale === "id" ? "/id" : "/";
  const officeProjects = [
    ...(details.hospital.projects ?? []),
    ...(details.office.projects ?? []),
    ...(details.parking.projects ?? []),
  ];
  const personalProjects = details.lab.projects ?? [];
  const otherProjects = details.lab.otherProjects ?? [];
  const experiences = details.journey.experiences ?? [];
  const skillGroups = details.workshop.skillGroups ?? [];
  const contact = details.contact.contactDetails;

  return (
    <div className="min-h-dvh bg-[#E8EDE4] text-[#1F2A37] dark:bg-[#16202B] dark:text-[#E8EDF2]">
      <header className="sticky top-0 z-20 border-b border-[#1F2A37]/10 bg-white/95 backdrop-blur dark:border-[#E8EDF2]/10 dark:bg-[#1F2A37]/95">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href={mapHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#1F2A37]/20 bg-white px-4 py-2 font-display text-sm font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:border-[#E8EDF2]/20 dark:bg-[#1F2A37] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
          >
            ← {ui.backToMap}
          </Link>

          <div className="flex items-center gap-2">
            {contact?.cvUrl && (
              <a
                href={getAssetUrl(contact.cvUrl)}
                download="CV_Salis_Nizar_Qomaruzaman.pdf"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#C2255C] px-4 py-2 font-display text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-[#E0447C]"
              >
                <span aria-hidden="true">↓</span>
                <span>{ui.downloadCv}</span>
              </a>
            )}
            <ThemeToggle />
            <div className="flex items-center gap-1 rounded-xl border border-[#1F2A37]/15 p-1 dark:border-[#E8EDF2]/15">
              <Link
                href="/quick"
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2.5 text-sm font-semibold transition-colors ${
                  locale === "en"
                    ? "bg-[#C2255C] text-white dark:bg-[#E0447C]"
                    : "text-[#1F2A37] hover:bg-[#E8EDE4] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
                }`}
              >
                EN
              </Link>
              <Link
                href="/id/quick"
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2.5 text-sm font-semibold transition-colors ${
                  locale === "id"
                    ? "bg-[#C2255C] text-white dark:bg-[#E0447C]"
                    : "text-[#1F2A37] hover:bg-[#E8EDE4] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
                }`}
              >
                ID
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
        {/* Intro / About */}
        <section className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#C2255C] dark:text-[#E0447C]">
            {ui.quickViewTitle} · {profile.role}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#1F2A37] dark:text-[#E8EDF2] sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#1F2A37]/70 dark:text-[#E8EDF2]/70">
            {profile.location}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#1F2A37]/90 dark:text-[#E8EDF2]/90">
            {profile.summary}
          </p>
          <p className="mt-2 text-sm text-[#1F2A37]/65 dark:text-[#E8EDF2]/65">
            {ui.quickViewSubtitle}
          </p>
        </section>

        {/* Work Experience */}
        <section>
          <h2 className="font-display text-2xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
            {ui.sections.journey}
          </h2>
          <div className="mt-4 space-y-4">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
                    {exp.company}
                  </h3>
                  <span className="rounded-md bg-[#E8EDE4] px-2.5 py-1 text-xs font-semibold text-[#1F2A37] dark:bg-[#3A4756] dark:text-[#E8EDF2]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 font-semibold text-[#C2255C] dark:text-[#E0447C]">
                  {exp.role}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-[#1F2A37]/90 dark:text-[#E8EDF2]/90">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Office Projects */}
        <section>
          <h2 className="font-display text-2xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
            {ui.sections.officeProjects}
          </h2>
          <div className="mt-4 space-y-5">
            {officeProjects.map((project) => (
              <ProjectCaseCard key={project.id} project={project} ui={ui} />
            ))}
          </div>
        </section>

        {/* Personal Projects */}
        <section>
          <h2 className="font-display text-2xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
            {ui.sections.personalProjects}
          </h2>
          <div className="mt-4 space-y-5">
            {personalProjects.map((project) => (
              <ProjectCaseCard key={project.id} project={project} ui={ui} />
            ))}
          </div>
          {otherProjects.length > 0 && (
            <div className="mt-6">
              <h3 className="font-display text-lg font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
                {ui.sections.otherProjects}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {otherProjects.map((project) => (
                  <CompactProjectCard
                    key={project.id}
                    project={project}
                    ui={ui}
                  />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Skills */}
        <section>
          <h2 className="font-display text-2xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
            {ui.sections.skills}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]"
              >
                <h3 className="font-display text-lg font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
                  {group.label}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-[#E8EDE4] px-3 py-1.5 text-sm font-semibold text-[#1F2A37] dark:bg-[#3A4756] dark:text-[#E8EDF2]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        {contact && (
          <section className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]">
            <h2 className="font-display text-2xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
              {ui.sections.contact}
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-base">
              <a
                href={`mailto:${contact.email}`}
                className="font-semibold text-[#C2255C] underline-offset-4 hover:underline dark:text-[#E0447C]"
              >
                {contact.email}
              </a>
              {contact.phone && (
                <>
                  <span className="text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">·</span>
                  <span>{contact.phone}</span>
                </>
              )}
              <span className="text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">·</span>
              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1F2A37] underline-offset-4 hover:underline dark:text-[#E8EDF2]"
              >
                LinkedIn
              </a>
              <span className="text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">·</span>
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1F2A37] underline-offset-4 hover:underline dark:text-[#E8EDF2]"
              >
                GitHub
              </a>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
