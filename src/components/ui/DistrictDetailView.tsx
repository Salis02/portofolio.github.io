import Link from "next/link";
import type { Locale } from "@/data/map";
import { PORTFOLIO_DATA, type DistrictSlugId } from "@/data/portfolio";
import { getAssetUrl } from "@/lib/assetPath";
import { CompactProjectCard, ProjectCaseCard } from "./ProjectCaseCard";
import { ThemeToggle } from "./ThemeToggle";

interface DistrictDetailViewProps {
  locale: Locale;
  districtId: DistrictSlugId;
}

export function DistrictDetailView({
  locale,
  districtId,
}: DistrictDetailViewProps) {
  const data = PORTFOLIO_DATA[locale];
  const detail = data.details[districtId];
  const { ui } = data;

  const mapHref =
    locale === "id"
      ? `/id?from=${detail.mapDistrictId}`
      : `/?from=${detail.mapDistrictId}`;
  const quickViewHref = locale === "id" ? "/id/quick" : "/quick";
  const enHref = `/${districtId}`;
  const idHref = `/id/${districtId}`;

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
            <Link
              href={quickViewHref}
              className="inline-flex min-h-11 items-center rounded-xl bg-[#1F2A37] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-[#E8EDF2] dark:text-[#16202B]"
            >
              {ui.quickView}
            </Link>
            <ThemeToggle />
            <div className="flex items-center gap-1 rounded-xl border border-[#1F2A37]/15 p-1 dark:border-[#E8EDF2]/15">
              <Link
                href={enHref}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2.5 text-sm font-semibold transition-colors ${
                  locale === "en"
                    ? "bg-[#C2255C] text-white dark:bg-[#E0447C]"
                    : "text-[#1F2A37] hover:bg-[#E8EDE4] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
                }`}
              >
                EN
              </Link>
              <Link
                href={idHref}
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

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#C2255C] dark:text-[#E0447C]">
            {detail.subtitle}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#1F2A37] dark:text-[#E8EDF2] sm:text-4xl">
            {detail.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#1F2A37]/85 dark:text-[#E8EDF2]/85">
            {detail.intro}
          </p>
        </div>

        {/* About Details */}
        {detail.aboutDetails && (
          <section className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]">
              <h2 className="font-display text-xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
                {detail.aboutDetails.educationTitle}
              </h2>
              <ul className="mt-3 space-y-2 text-base leading-relaxed text-[#1F2A37]/90 dark:text-[#E8EDF2]/90">
                {detail.aboutDetails.educationItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]">
              <h2 className="font-display text-xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
                {detail.aboutDetails.focusTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#1F2A37]/90 dark:text-[#E8EDF2]/90">
                {detail.aboutDetails.focusText}
              </p>
            </div>
          </section>
        )}

        {/* Projects */}
        {detail.projects && detail.projects.length > 0 && (
          <section className="mt-6 space-y-5">
            {detail.projects.map((project) => (
              <ProjectCaseCard key={project.id} project={project} ui={ui} />
            ))}
          </section>
        )}

        {/* Other Projects (smaller list) */}
        {detail.otherProjects && detail.otherProjects.length > 0 && (
          <section className="mt-8">
            <h2 className="font-display text-lg font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
              {ui.sections.otherProjects}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {detail.otherProjects.map((project) => (
                <CompactProjectCard key={project.id} project={project} ui={ui} />
              ))}
            </div>
          </section>
        )}

        {/* Work Experience (Bus Route) */}
        {detail.experiences && detail.experiences.length > 0 && (
          <section className="mt-6 space-y-4">
            {detail.experiences.map((exp) => (
              <article
                key={exp.id}
                id={exp.id}
                className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
                    {exp.company}
                  </h2>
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
          </section>
        )}

        {/* Skills (Workshop) */}
        {detail.skillGroups && detail.skillGroups.length > 0 && (
          <section className="mt-6 grid gap-4 sm:grid-cols-2">
            {detail.skillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]"
              >
                <h2 className="font-display text-xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
                  {group.label}
                </h2>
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
          </section>
        )}

        {/* Contact (Post Office) */}
        {detail.contactDetails && (
          <section className="mt-6 rounded-2xl border border-[#1F2A37]/15 bg-white p-6 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]">
            <dl className="space-y-4 text-base">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${detail.contactDetails.email}`}
                    className="font-semibold text-[#C2255C] underline-offset-4 hover:underline dark:text-[#E0447C]"
                  >
                    {detail.contactDetails.email}
                  </a>
                </dd>
              </div>
              {detail.contactDetails.phone && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
                    Phone / WhatsApp
                  </dt>
                  <dd className="mt-1 font-semibold">
                    {detail.contactDetails.phone}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
                  Location
                </dt>
                <dd className="mt-1">{detail.contactDetails.location}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={detail.contactDetails.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-xl border border-[#1F2A37]/20 px-4 py-2 font-display text-sm font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:border-[#E8EDF2]/20 dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
              >
                LinkedIn
              </a>
              <a
                href={detail.contactDetails.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-xl border border-[#1F2A37]/20 px-4 py-2 font-display text-sm font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:border-[#E8EDF2]/20 dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
              >
                GitHub
              </a>
              {detail.contactDetails.cvUrl && (
                <a
                  href={getAssetUrl(detail.contactDetails.cvUrl)}
                  download="CV_Salis_Nizar_Qomaruzaman.pdf"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[#C2255C] px-4 py-2 font-display text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-[#E0447C]"
                >
                  <span aria-hidden="true">↓</span>
                  <span>{ui.downloadCv} (PDF)</span>
                </a>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
