import type { PostStatusEntry } from "@/types";
import { PostStatusBadge } from "@/modules/posts/components/PostStatusBadge";

interface StatusHistoryProps {
  history: PostStatusEntry[];
}

export function StatusHistory({ history }: StatusHistoryProps) {
  return (
    <div className="space-y-3">
      {history.map((entry, i) => (
        <div key={i} className="flex items-start gap-3">
          {/* Timeline dot */}
          <div className="flex flex-col items-center">
            <div className="w-2 h-2 rounded-full bg-[#C4B8E6] mt-1 shrink-0" />
            {i < history.length - 1 && (
              <div className="w-px h-6 bg-[#E0D9F0] mt-1" />
            )}
          </div>
          {/* Content */}
          <div className="flex-1 min-w-0 pb-2">
            <div className="flex items-center gap-2 flex-wrap">
              <PostStatusBadge status={entry.status} />
              <span className="text-sm text-[#A89EB8] font-[family-name:var(--font-ibm-mono)]">
                por {entry.actorName}
              </span>
              <span className="text-sm text-[#C4B8E6] font-[family-name:var(--font-ibm-mono)]">
                {entry.date.slice(0, 10)}
              </span>
            </div>
            {entry.notes && (
              <p className="text-sm text-[#7B7490] mt-1 italic">&ldquo;{entry.notes}&rdquo;</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
