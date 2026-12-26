import type { ProjectCase, UiLabels } from "@/data/portfolio";
import { getAssetUrl } from "@/lib/assetPath";

interface ProjectCaseCardProps {
  project: ProjectCase;
  ui: UiLabels;
}

export function ProjectCaseCard({ project, ui }: ProjectCaseCardProps) {
  const hasStack = Boolean(project.stack && project.stack.length > 0);
  const hasMedia =
    Boolean(project.demoUrl) ||
    Boolean(project.repoUrl) ||
    Boolean(project.extraRepos && project.extraRepos.length > 0) ||
    Boolean(project.images && project.images.length > 0);

  return (
    <article className="rounded-2xl border border-[#1F2A37]/15 bg-white p-5 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37] sm:p-6">
      <h3 className="font-display text-xl font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
        {project.title}
      </h3>

      <dl className="mt-4 space-y-3 text-base leading-relaxed">
        {project.problem && (
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
              {ui.problemLabel}
            </dt>
            <dd className="mt-0.5 text-[#1F2A37] dark:text-[#E8EDF2]">
              {project.problem}
            </dd>
          </div>
        )}

        {project.role && (
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
              {ui.roleLabel}
            </dt>
            <dd className="mt-0.5 text-[#1F2A37] dark:text-[#E8EDF2]">
              {project.role}
            </dd>
          </div>
        )}

        <div>
          <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
            {ui.solutionLabel}
          </dt>
          <dd className="mt-0.5 text-[#1F2A37] dark:text-[#E8EDF2]">
            {project.solution}
          </dd>
        </div>

        {hasStack && (
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
              {ui.stackLabel}
            </dt>
            <dd className="mt-1.5 flex flex-wrap gap-1.5">
              {project.stack!.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-[#E8EDE4] px-2.5 py-1 text-xs font-semibold text-[#1F2A37] dark:bg-[#3A4756] dark:text-[#E8EDF2]"
                >
                  {tech}
                </span>
              ))}
            </dd>
          </div>
        )}

        {project.result && (
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
              {ui.resultLabel}
            </dt>
            <dd className="mt-0.5 font-semibold text-[#C2255C] dark:text-[#E0447C]">
              {project.result}
            </dd>
          </div>
        )}
      </dl>

      {hasMedia && (
        <div className="mt-5 border-t border-[#1F2A37]/10 pt-4 dark:border-[#E8EDF2]/10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1F2A37]/60 dark:text-[#E8EDF2]/60">
            {ui.mediaLabel}
          </p>

          {project.images && project.images.length > 0 && (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {project.images.map((imgSrc, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={imgSrc}
                  src={getAssetUrl(imgSrc)}
                  alt={`${project.title} screenshot ${index + 1}`}
                  className="w-full rounded-xl border border-[#1F2A37]/10 object-cover dark:border-[#E8EDF2]/10"
                />
              ))}
            </div>
          )}

          {(project.demoUrl ||
            project.repoUrl ||
            (project.extraRepos && project.extraRepos.length > 0)) && (
            <div className="mt-3 flex flex-wrap gap-2">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-xl bg-[#C2255C] px-4 py-2 font-display text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-[#E0447C]"
                >
                  {ui.liveDemo}
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-xl border border-[#1F2A37]/20 px-4 py-2 font-display text-sm font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:border-[#E8EDF2]/20 dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
                >
                  {ui.viewRepo}
                </a>
              )}
              {project.extraRepos?.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-xl border border-[#1F2A37]/20 px-4 py-2 font-display text-sm font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:border-[#E8EDF2]/20 dark:text-[#E8EDF2] dark:hover:bg-[#3A4756]"
                >
                  {repo.label}
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function CompactProjectCard({ project, ui }: ProjectCaseCardProps) {
  return (
    <article className="rounded-xl border border-[#1F2A37]/15 bg-white/90 p-4 shadow-sm dark:border-[#E8EDF2]/15 dark:bg-[#1F2A37]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-base font-bold text-[#1F2A37] dark:text-[#E8EDF2]">
          {project.title}
        </h3>
        {project.role && (
          <span className="text-xs font-semibold text-[#1F2A37]/65 dark:text-[#E8EDF2]/65">
            {project.role}
          </span>
        )}
      </div>

      <p className="mt-1.5 text-sm leading-relaxed text-[#1F2A37]/85 dark:text-[#E8EDF2]/85">
        {project.solution}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        {project.stack && project.stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded bg-[#E8EDE4] px-2 py-0.5 text-xs font-semibold text-[#1F2A37] dark:bg-[#3A4756] dark:text-[#E8EDF2]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#C2255C] underline-offset-4 hover:underline dark:text-[#E0447C]"
          >
            {ui.viewRepo} →
          </a>
        )}
      </div>
    </article>
  );
}
