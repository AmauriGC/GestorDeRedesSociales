import type { Post } from "@/types";
import { PostStatusBadge } from "@/modules/posts/components/PostStatusBadge";

interface RecentActivityProps {
  posts: Post[];
}

export function RecentActivity({ posts }: RecentActivityProps) {
  const recent = posts.slice(0, 5);

  return (
    <div className="bg-white border border-[#E0D9F0] rounded-[6px] shadow-[0_1px_4px_rgba(139,126,200,0.10)]">
      <div className="px-5 py-4 border-b border-[#E0D9F0]">
        <h3 className="text-sm font-semibold text-[#2D2635] font-[family-name:var(--font-serif)]">
          Actividad reciente
        </h3>
      </div>
      <ul className="divide-y divide-[#F0EBF8]">
        {recent.map((post) => (
          <li key={post.id} className="px-5 py-3 flex items-start justify-between gap-3 hover:bg-[#F7F4EF] transition-colors">
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#2D2635] truncate">{post.content.slice(0, 70)}…</p>
              <p className="text-sm text-[#A89EB8] mt-0.5 font-[family-name:var(--font-ibm-mono)]">
                {post.networkCode.toUpperCase()} · {post.createdAt.slice(0, 10)}
              </p>
            </div>
            <PostStatusBadge status={post.status} />
          </li>
        ))}
      </ul>
    </div>
  );
}
