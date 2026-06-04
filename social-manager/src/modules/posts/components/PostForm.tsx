"use client";
import { useState } from "react";
import { Select }   from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { Button }   from "@/components/ui/Button";
import { useCampaigns }                                  from "@/context/CampaignsContext";
import { validatePostContent, getCharLimit }             from "@/modules/posts/validations/postContentValidation";
import { SOCIAL_NETWORKS }                               from "@/data/mockData";
import type { PostFormData, SocialNetworkCode } from "@/types";

interface PostFormProps {
  brandId: string;
  onSubmit: (data: PostFormData) => void;
  onCancel: () => void;
}

export function PostForm({ brandId, onSubmit, onCancel }: PostFormProps) {
  const { campaigns }                         = useCampaigns();
  const [content,    setContent]    = useState("");
  const [network,    setNetwork]    = useState<SocialNetworkCode | "">("");
  const [campaignId, setCampaignId] = useState("");
  const [contentErr, setContentErr] = useState<string | null>(null);
  const [networkErr, setNetworkErr] = useState<string | null>(null);
  const [loading,    setLoading]    = useState(false);

  const charLimit = network ? getCharLimit(network) : 3000;

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setContentErr(validatePostContent(e.target.value, network || undefined));
  };

  const handleNetworkChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value as SocialNetworkCode;
    setNetwork(val);
    setNetworkErr(!val ? "Selecciona una red social" : null);
    if (content) setContentErr(validatePostContent(content, val));
  };

  // Derived validity
  const isFormValid =
    !!network && !networkErr &&
    !!campaignId &&
    content.trim().length > 0 && !contentErr;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cErr = validatePostContent(content, network || undefined);
    const nErr = !network ? "Selecciona una red social" : null;
    setContentErr(cErr); setNetworkErr(nErr);
    if (cErr || nErr || !campaignId) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    onSubmit({ content, networkCode: network as SocialNetworkCode, campaignId });
  };

  const campaignOptions = campaigns.filter(c => c.brandId === brandId).map(c => ({
    value: c.id, label: c.name,
  }));

  const networkOptions = SOCIAL_NETWORKS.map(n => ({
    value: n.code, label: `${n.name} (engagement base: ${n.engagementRateBase}%)`,
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Select
        label="Red social"
        value={network}
        onChange={handleNetworkChange}
        error={networkErr}
        options={networkOptions}
        placeholder="Selecciona red social"
      />
      <Select
        label="Campaña"
        value={campaignId}
        onChange={e => setCampaignId(e.target.value)}
        options={campaignOptions}
        placeholder="Selecciona campaña"
      />
      <Textarea
        label="Contenido de la publicación"
        value={content}
        onChange={handleContentChange}
        error={contentErr}
        placeholder="Escribe el copy de la publicación aquí..."
        rows={5}
        charCount={content.length}
        charLimit={charLimit}
      />
      <div className="flex gap-2 pt-2">
        <Button type="submit" variant="primary" loading={loading} disabled={!isFormValid} className="flex-1">
          Guardar borrador
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
