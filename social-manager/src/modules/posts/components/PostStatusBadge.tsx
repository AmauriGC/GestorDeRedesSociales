import { Badge } from "@/components/ui/Badge";
import type { PostStatus } from "@/types";

interface PostStatusBadgeProps {
  status: PostStatus;
}

const STATUS_CONFIG: Record<PostStatus, { label: string; variant: "success" | "danger" | "warning" | "info" | "neutral" | "primary" }> = {
  draft:     { label: "Borrador",   variant: "neutral"  },
  review:    { label: "En revisión",variant: "warning"  },
  approved:  { label: "Aprobado",   variant: "success"  },
  rejected:  { label: "Rechazado",  variant: "danger"   },
  scheduled: { label: "Programado", variant: "info"     },
  published: { label: "Publicado",  variant: "primary"  },
};

export function PostStatusBadge({ status }: PostStatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return <Badge label={config.label} variant={config.variant} dot />;
}
