import { redirect } from "next/navigation";

export default async function BrandScorePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/brands/${id}/metrics`);
}
