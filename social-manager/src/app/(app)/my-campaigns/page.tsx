"use client";
import { useCurrentUser }   from "@/context/UserContext";
import { CampaignCard }     from "@/modules/campaigns/components/CampaignCard";
import { CAMPAIGNS, getBrandById } from "@/data/mockData";

export default function MyCampaignsPage() {
  const currentUser = useCurrentUser();

  const myCampaigns = CAMPAIGNS.filter(c =>
    c.team.some(m => m.userId === currentUser.id)
  );

  const active   = myCampaigns.filter(c => c.status === "active");
  const finished = myCampaigns.filter(c => c.status === "finished" || c.status === "paused");

  return (
    <div className="space-y-6">
      {/* Active */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest">
            Campañas activas — {active.length}
          </p>
        </div>
        {active.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {active.map(c => (
              <div key={c.id}>
                <p className="text-[10px] text-[#A89EB8] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-1.5">
                  {getBrandById(c.brandId)?.name ?? c.brandId}
                </p>
                <CampaignCard campaign={c} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center bg-white border border-[#E0D9F0] rounded-[6px]">
            <p className="text-sm text-[#A89EB8] font-[family-name:var(--font-serif)]">
              Sin campañas activas asignadas
            </p>
          </div>
        )}
      </div>

      {/* Finished / Paused */}
      {finished.length > 0 && (
        <div>
          <p className="text-sm text-[#7B7490] font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest mb-3">
            Pausadas / Finalizadas
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 opacity-70">
            {finished.map(c => <CampaignCard key={c.id} campaign={c} />)}
          </div>
        </div>
      )}
    </div>
  );
}
