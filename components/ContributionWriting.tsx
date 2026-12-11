import Link from "next/link";
import { getPublishedContributionPost } from "../lib/posts";

export default function ContributionWriting({ contributionSlug }: { contributionSlug: string }) {
  const post = getPublishedContributionPost(contributionSlug);
  if (!post) return <span className="text-sm text-gray-300">WIP (blog entry incoming)</span>;

  return (
    <Link href={`/blog/${post.slug}/`} className="text-indigo-200 hover:underline">
      Read blog entry<span className="sr-only"> · {post.title}</span> →
    </Link>
  );
}
