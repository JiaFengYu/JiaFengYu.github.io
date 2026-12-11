import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projects, type ContributionGroup } from "../lib/projects";
import ContributionWriting from "./ContributionWriting";

const statusLabels = { merged: "Merged", open: "Open", draft: "Draft" };

export default function ContributionGroupCard({ group }: { group: ContributionGroup }) {
  const contributions = projects.filter(project => project.contributionGroup === group.id);

  return (
    <details className="surface group min-w-0">
      <summary className="list-none cursor-pointer rounded-xl p-6 md:p-8 hover:bg-indigo-300/5 [&::-webkit-details-marker]:hidden">
        <span className="eyebrow block mb-4">{group.category}</span>
        <h3 className="text-2xl font-bold mb-3">{group.title}</h3>
        <span className="block text-gray-200 leading-relaxed mb-6">{group.summary}</span>
        <span className="flex flex-wrap gap-2 mb-6">
          {group.tags.map(tag => <span key={tag} className="topic-tag">{tag}</span>)}
        </span>
        <span className="flex items-center justify-between gap-3 text-indigo-200">
          <span>
            <span className="group-open:hidden">View</span>
            <span className="hidden group-open:inline">Hide</span>
            {` ${contributions.length} contribution${contributions.length === 1 ? "" : "s"}`}
          </span>
          <ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
        </span>
      </summary>
      <ul className="mx-6 md:mx-8 border-t border-indigo-200/20 divide-y divide-indigo-200/20">
        {contributions.map(project => (
          <li key={project.slug} className="py-6">
            <h4 className="text-lg font-semibold mb-2">
              <Link href={`/projects/${project.slug}`} className="hover:text-indigo-200">{project.title}</Link>
            </h4>
            <p className="text-sm text-gray-200 leading-relaxed mb-4">{project.summary}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm">
              {project.pullRequest && <>
                <span className={`rounded-md border px-2 py-1 text-xs ${project.pullRequest.status === "merged" ? "border-emerald-200/30 bg-emerald-300/10 text-emerald-200" : "border-amber-200/30 bg-amber-300/10 text-amber-100"}`}>
                  {statusLabels[project.pullRequest.status]}
                </span>
                {project.links.map(link => (
                  <a key={link.href} href={link.href} className="inline-flex items-center gap-1 text-indigo-200 hover:underline">
                    {link.href === project.pullRequest?.url ? `PR #${project.pullRequest.number}` : link.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ))}
              </>}
              {project.pullRequest?.status === "merged" && <ContributionWriting contributionSlug={project.slug} />}
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}
